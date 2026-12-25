# YouTube Customizer release workflow

These project instructions apply to all maintainers and coding assistants working on YouTube Customizer.

## Required release synchronization

- For every extension change intended for public release, including small fixes, prepare the corresponding GitHub source, checksum inventory, README, security and third-party documentation updates, and website updates in the same task. Do not leave the source behind.
- This public repository is source-available for inspection, not open-source licensed. Preserve the copyright notice. Never publish secret keys, tokens, credentials, personal information, customer data, browser backups, signing material, or private development/test builds. Do not include unreleased Pro/payment functionality.
- Keep the public main branch aligned with the actual public Chrome Web Store release; stage unreleased changes separately and clearly label them, keeping private changes private. Do not imply an update has been published while store review is pending.
- Follow the owner-approved version scheme and the Chrome Web Store requirements; do not increment versions arbitrarily. Verify the final manifest, permissions, free/Pro availability, all 25 languages, and changed features through the actual extension entry points.
- When a release goes live, compare the public store package to the exact upload files, allowing only verified store-added metadata. Refresh RELEASE-SHA256.txt, README.md and SECURITY-REVIEW.md with the matching version and actual verification results. Keep repository-only documentation out of extension packages.
- Update https://youtube-customizer.pages.dev/ alongside each public release. Keep version, feature claims, install link, GitHub source link, translations, privacy/terms and support information accurate. Preserve the approved website design and use a preview before deploying production. Website-only edits do not change the extension version.
- Verify the published GitHub files, public storefront version, and live website after each release. Report any approval, review, access or deployment blocker rather than claiming synchronization is complete.

Official repository: https://github.com/youtubecustomizer/youtube-customizer
Official store: https://chromewebstore.google.com/detail/youtube-customizer/fghkifiicjmdcmencefbbhlmcchmojpe
Official website: https://youtube-customizer.pages.dev/
