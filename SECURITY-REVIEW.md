# Reviewing the release

Version 3.2.5 (tip variant)

The public Chrome Web Store CRX for extension ID fghkifiicjmdcmencefbbhlmcchmojpe, v3.2.5, was retrieved on December 24, 2026 and compared to the upload archive. All 43 non-manifest files match byte-for-byte. The manifest adds only Google’s update_url field; Google-generated _metadata is excluded. This file describes that comparison and a limited static review of the release archive; it is not a security guarantee or independent audit.

## Where to look

- [manifest.json](manifest.json): Chrome permissions, content script match patterns and optional host permission.
- [site.js](site.js): YouTube page interactions.
- [worker.js](worker.js): downloads, reminders, alarms, and the optional dislike API fetch. The fetch uses `credentials: "omit"` and has no request-body upload.
- [license.js](license.js): Pro access returns false; no live billing API or checkout.
- [settings.js](settings.js), [engine.js](engine.js), [popup.js](popup.js), [studio.js](studio.js): settings, feature controls and saved records.
- [launch-copy.js](launch-copy.js): launch messaging. Optional Tip buttons open Ko-fi in a separate tab; they do not unlock features.
- [legal/privacy.md](legal/privacy.md): data handling and user choices.

## Permissions

- **storage / unlimitedStorage:** local settings, bookmarks and saved records.
- **downloads:** thumbnail downloads initiated by the user.
- **notifications / alarms:** reminders and pause timers.
- **www.youtube.com:** the content script runs on desktop YouTube pages to provide the customization features.
- **returnyoutubedislikeapi.com:** optional permission for estimated dislike counts, off by default.

The extension does not request the cookies permission. A static search found no `document.cookie`, `chrome.cookies`, or `browser.cookies` references in its JavaScript; no common embedded private-key or live-secret-token patterns were found. A static search alone cannot rule out every vulnerability or prove any installed extension's behavior. To compare source with an installed copy, inspect the actual files and compare their hashes with [RELEASE-SHA256.txt](RELEASE-SHA256.txt).
