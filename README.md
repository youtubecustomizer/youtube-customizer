# YouTube Customizer

A free Chrome extension for customizing desktop YouTube. This repository makes the v3.2.5 release source available for public inspection.

[Install from the Chrome Web Store](https://chromewebstore.google.com/detail/youtube-customizer/fghkifiicjmdcmencefbbhlmcchmojpe) · [Official website](https://youtube-customizer.pages.dev/) · [Privacy policy](https://youtube-customizer.pages.dev/privacy) · [All policies in 25 languages](https://youtube-customizer.pages.dev/support)

## Features

- Hide Shorts, watched videos and unwanted recommendations.
- Bookmark video timestamps and manage playback with pause timers.
- Save thumbnails, customize the three-dot menu and enable optional estimated dislike counts.
- Pro features are coming soon; no Pro checkout is active in this version.

## Quick guides

- [Hide YouTube Shorts on desktop Chrome](https://youtube-customizer.pages.dev/guides/hide-youtube-shorts/)
- [Hide videos you’ve already watched](https://youtube-customizer.pages.dev/guides/hide-watched-youtube-videos/)
- [Save and revisit video timestamps](https://youtube-customizer.pages.dev/guides/bookmark-youtube-timestamps/)
- [Set a YouTube pause timer](https://youtube-customizer.pages.dev/guides/youtube-pause-timer/)

On a phone? The official website explains how to use Chrome’s **Add to Desktop** option when available, then finish installation on your computer.

## Privacy and security

Use the language selector on the [official policy pages](https://youtube-customizer.pages.dev/support) to read a translation or return to the English original. Translations are automatic and provided for reference. The [privacy policy bundled with v3.2.5](legal/privacy.md) is preserved here with the release source.

You can read the actual extension scripts here without installing anything. The manifest does not request the browser cookies permission. The release scripts do not contain calls to the browser cookies API or reads of document.cookie. The extension does interact with desktop YouTube page content for its features; settings and saved data are stored locally. Optional estimated dislike counts request access to the independent Return YouTube Dislike API. Its request sends the video ID, with credentials omitted, and the service receives normal connection information such as IP address. Thumbnail requests and user-clicked external links may also contact their respective destinations. Optional Tip buttons open Ko-fi in a separate tab; they do not unlock features.

See [SECURITY-REVIEW.md](SECURITY-REVIEW.md) for a short guide to reviewing permissions and relevant source files. This is a self-published source snapshot, not an independent security certification.

## Release source

The 44 files distributed in the v3.2.5 tip-variant upload archive are included unchanged. The README, copyright notice and review guide are repository documentation only. The public Chrome Web Store CRX was checked on December 24, 2026: 43 of 44 upload files match byte-for-byte; its manifest differs only by Google’s added update_url field. Google also supplies its own _metadata directory. This repository contains the original upload source, not the store-generated signing metadata. The original upload archive SHA-256 is:

`abadcea628e6cc46836db905c0a9c1d8211f41e0b3e099afc95e95989545a957`

[File checksums](RELEASE-SHA256.txt)

## Copyright and third-party materials

The project is source-available for transparency, not open-source licensed. See [COPYRIGHT.md](COPYRIGHT.md) and [third-party notices](legal/notices.md). GitHub's own terms permit viewing and forking within its service; no additional license for redistribution or commercial reuse is granted.

Independently developed. Not affiliated with or endorsed by Google, YouTube, Return YouTube Dislike or Ko-fi.

## Contact

Report bugs or privacy concerns to youtubecustomizer.support@gmail.com. Please do not share personal data, credentials, payment details, or browser backups in public issues.
