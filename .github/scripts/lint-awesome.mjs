import {readFileSync} from 'node:fs';
import {basename} from 'node:path';
import awesomeLint from 'awesome-lint/index.js';
import config from 'awesome-lint/config.js';

const readme = 'README.md';
const lines = readFileSync(readme, 'utf8').split(/\r?\n/);
const cc0 = 'https://creativecommons.org/publicdomain/zero/1.0/';
const resourceItem = /^- \[.+\]\(\S+\) \*\((Free|Freemium|Paid)\)\* — \S/;

// Repository settings and GitHub license detection are checked at release time.
const contentRules = config.filter(plugin => plugin[0]?.name !== 'remark-lint:awesome-github');

function isApprovedFormat(message, line) {
	switch (message.ruleId) {
		case 'awesome-badge':
			return message.reason === 'Missing Awesome badge next to the main heading'
				&& lines.includes('[![Awesome](https://awesome.re/badge.svg)](https://awesome.re)');
		case 'double-link':
			return message.reason === 'Duplicate link: ' + cc0
				&& (line.startsWith('[![License: CC0-1.0]') || line.startsWith('To the extent possible under law,'));
		case 'awesome-toc':
			return line === '- [Contributing](#contributing)'
				&& message.reason === 'ToC should not contain section "Contributing"';
		case 'awesome-list-item': {
			const section = lines.slice(0, message.line - 1).findLast(text => text.startsWith('## '));
			return (message.reason === 'List item link and description must be separated with a dash' && resourceItem.test(line))
				|| (message.reason === 'Invalid list item link' && section === '## Contributing' && line.startsWith('- **'));
		}
		default:
			return false;
	}
}

const approvedNotes = new Map();
for (const file of await awesomeLint({filename: readme, config: contentRules})) {
	for (const message of file.messages) {
		const filename = basename(file.path);
		const line = lines[message.line - 1] ?? '';
		if (filename === readme && isApprovedFormat(message, line)) {
			const key = message.reason;
			approvedNotes.set(key, (approvedNotes.get(key) ?? 0) + 1);
			continue;
		}

		const warning = message.fatal === false;
		const prefix = warning ? 'Warning' : 'Error';
		console.error(`${prefix}: ${filename}:${message.line ?? 1} ${message.reason} (${message.ruleId})`);
		if (!warning) {
			process.exitCode = 1;
		}
	}
}

for (const [note, count] of approvedNotes) {
	console.log(`Approved README format (${count}): ${note}`);
}

if (!process.exitCode) {
	console.log('Awesome lint passed for README.md.');
}
