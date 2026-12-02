import {appendFileSync, readFileSync} from 'node:fs';
import {setTimeout as sleep} from 'node:timers/promises';
import {remark} from 'remark';
import remarkGfm from 'remark-gfm';
import {visit} from 'unist-util-visit';

const markdown = remark().use(remarkGfm);
const links = new Map();
for (const file of ['README.md', 'README.zh-CN.md']) {
	const tree = markdown.parse(readFileSync(file, 'utf8'));
	visit(tree, ['link', 'image', 'definition'], node => {
		if (!/^https?:\/\//i.test(node.url)) {
			return;
		}

		const url = new URL(node.url);
		url.hash = '';
		const locations = links.get(url.href) ?? new Set();
		locations.add(`${file}:${node.position.start.line}`);
		links.set(url.href, locations);
	});
}

if (links.size === 0) {
	throw new Error('No external README links were found.');
}

function retryAfterMilliseconds(header) {
	if (!header) {
		return 0;
	}

	const seconds = Number(header);
	const delay = Number.isFinite(seconds) ? seconds * 1000 : Date.parse(header) - Date.now();
	return Number.isFinite(delay) ? Math.max(0, delay) : 0;
}

async function checkLink(url) {
	const observations = [];
	let previousMissing = false;
	for (let attempt = 1; attempt <= 3; attempt++) {
		let status;
		let retryAfter = 0;
		try {
			const response = await fetch(url, {signal: AbortSignal.timeout(12_000)});
			status = response.status;
			retryAfter = retryAfterMilliseconds(response.headers.get('retry-after'));
			const challenge = response.headers.get('cf-mitigated') === 'challenge';
			await response.body?.cancel().catch(() => {});
			observations.push(`HTTP ${status}`);
			if (challenge) {
				observations.push('site verification');
				break;
			}
			if (response.ok) {
				return {result: 'reachable', observations};
			}
		} catch (error) {
			observations.push(error.cause?.code ?? error.name);
		}

		const missing = status === 404 || status === 410;
		if (missing && previousMissing) {
			return {result: 'missing', observations};
		}
		const retryable = missing || status === undefined || [408, 425, 429].includes(status)
			|| (status >= 500 && status < 600);
		if (!retryable || attempt === 3) {
			break;
		}
		if (retryAfter > 30_000) {
			observations.push('retry deferred per Retry-After');
			break;
		}
		previousMissing = missing;
		await sleep(Math.max(attempt * 2500, retryAfter));
	}
	return {result: 'review', observations};
}

const byHost = new Map();
for (const url of links.keys()) {
	const host = new URL(url).hostname;
	const group = byHost.get(host) ?? [];
	group.push(url);
	byHost.set(host, group);
}

const pending = [...byHost.values()];
const checked = new Map();
async function checkHosts() {
	while (pending.length > 0) {
		for (const url of pending.pop()) {
			checked.set(url, await checkLink(url));
		}
	}
}
await Promise.all(Array.from({length: Math.min(pending.length, 6)}, checkHosts));

const missing = [];
const review = [];
for (const [url, locations] of links) {
	const {result, observations} = checked.get(url);
	if (result === 'reachable') {
		continue;
	}
	const entry = `- ${url} (${[...locations].join(', ')}) — ${observations.join(' → ')}`;
	(result === 'missing' ? missing : review).push(entry);
}

const summary = [
	'## README link check',
	'',
	`HTTP reachable ${links.size - missing.length - review.length} · Needs review ${review.length} · Repeated HTTP 404/410 ${missing.length}`,
];
if (review.length) {
	summary.push('', '### Needs review', '', ...review);
}
if (missing.length) {
	summary.push('', '### Repeated HTTP 404/410', '', ...missing);
	process.exitCode = 1;
}
const report = summary.join('\n') + '\n';
console.log(report);
if (process.env.GITHUB_STEP_SUMMARY) {
	appendFileSync(process.env.GITHUB_STEP_SUMMARY, report);
}
