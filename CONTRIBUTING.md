# Contributing

Suggestions, link reports, and corrections are welcome in English or 简体中文. Before proposing a resource, search both editions and existing issues for the name, URL, or same material under another name. [English list](README.md) · [简体中文](README.zh-CN.md)

## Suggest a resource

Use the **Suggest a resource** issue form. Include the official name, a stable link to the material, the best-fitting section and subcategory, a short description, and the access level. Tell us what a reader can do there and why it adds something useful to the list. Disclose your connection to the resource if you have one.

### Review criteria

- **Scope.** The resource must directly help people listen to classical music, learn about composers and works, find scores or archives, or develop skills as performers. Tools for activities such as sight-reading and ear training fit when they have a clear use in classical music. General-purpose audio production and developer tools are outside the scope.
- **Quality and provenance.** Prefer first-party pages from creators, publishers, ensembles, libraries, or other reliable organisations. Use the most useful stable page and strip referral or tracking parameters. A well-documented historical archive can also be useful.
- **Access.** Try the landing page and a representative item in a signed-out browser where practical. State whether playback, full text, downloads, or enrolment require an account, payment, institutional access, or a supported region. Use evidence from the resource for claims about language, availability, or public-domain status.
- **Distinct value.** Explain how the resource complements existing entries. A translation, alternate storefront, or new URL for an existing entry is often best handled as a correction to that entry.

Use the access label that matches the main material recommended in the entry.

| Label | Meaning |
| --- | --- |
| **Free** | The core material is free to use. Mention free registration or other limits where they matter. |
| **Freemium** | Some material or features are free, and fuller access or additional features are paid. Say what the free portion includes. |
| **Paid** | The core material requires a subscription, purchase, or institutional access. Mention any public previews if they help the reader. |

### Choose a category

Choose the section and existing subcategory by what readers use the resource for.

| Section | Subcategories |
| --- | --- |
| Getting Started | Beginner's Guides, Listening Guides, Essential Works |
| Listening & Recordings | Streaming Services, Online Radio, Concert Videos, Playlists, Essential Recordings, Discography |
| Composers & Knowledge | Composers, Music History, Music Theory, Musical Works & Catalogues, Music Encyclopedias, Books |
| Sheet Music & Archives | Free Sheet Music, Music Publishers, Urtext Editions, Historical Manuscripts, Digital Archives |
| Learning & Performance | Online Courses, Masterclasses, Piano & Instruments, Practice Resources, Music Examinations, Competitions |

## Report a link problem

Use the **Report a link problem** issue form. Include the listed URL, what happened, and when you checked. Specify whether you saw a missing page, a redirect, a verification screen, a rate limit, a login or payment prompt, a regional restriction, or a network error. If you found a replacement, provide an official URL for the same material.

## Open a pull request

1. Link the related issue when there is one. Explain the proposed change and give sources for factual claims or access notes.
2. For a resource change, update both READMEs in the same PR, in the corresponding subcategory and position. Use the same official name, primary URL, and access label in both versions. If you can supply text in only one language, say so and a reviewer can help.
3. Keep descriptions short and factual. Use the list format below and add access notes when they affect use.

   ```markdown
   - [Official name](https://example.org/resource) *(Free)* — Describe what the resource offers in one or two sentences.
   ```

4. Check links, headings, and table-of-contents anchors affected by the change. Include the public documentation and any relevant workflow files in the PR. Keep research notes and other working files local.

The Awesome lint workflow checks the English list. The scheduled link check covers both editions and shares its results in the Actions job summary. Site verification, access limits, and temporary errors appear under **Needs review**. Two consecutive HTTP 404 or 410 responses make the check fail so a maintainer can confirm the URL.

Maintainers review placement, evidence, and bilingual consistency before merging. Contribute original descriptions and other material you have the right to share under the project's terms. [CC0 1.0 Universal](LICENSE)

Follow the [Code of Conduct](CODE_OF_CONDUCT.md) in project discussions and reviews.
