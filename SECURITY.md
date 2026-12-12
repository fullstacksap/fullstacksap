# Security

Full Stack SAP is a static site. There are no user accounts yet (the Sign in
page is a placeholder) and no database, so the attack surface is small. Things
worth reporting:

- Cross-site scripting or HTML injection, for example through lesson MDX
- A dependency with a known vulnerability that affects the built site
- Secrets or credentials committed to the repository
- A link in a lesson that now leads to malware or phishing

## How to report

Please don't open a public issue. Use one of these:

- GitHub's **[Report a vulnerability](https://github.com/fullstacksap/fullstacksap/security/advisories/new)** form (private)
- Email **ariffazman485@gmail.com** with "Security" in the subject

Include what you found, how to reproduce it and what an attacker could do with it.
You'll get a reply within 7 days. Once it's fixed, you'll be credited in the
fix unless you'd rather not be.

## Supported versions

Only the live site, built from `main`, is supported.
