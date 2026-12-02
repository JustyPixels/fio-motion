# Fio Motion 1.0 — Bring your artwork to life

Fio Motion is a free, offline 2D animation editor for Windows by JustyPixels. Rig layered artwork, animate with smooth keyframes and assemble finished stories in one unified studio.

- [Website and genuine editor demonstrations](https://justypixels.github.io/fio-motion/)
- [Getting started](https://justypixels.github.io/fio-motion/guide/index.md)
- [Source repository](https://github.com/JustyPixels/fio-motion)
- [Support on Ko-fi](https://ko-fi.com/justypixels)

## Current release

Version: **__VERSION__** — __RELEASE_STATUS__.

__RELEASE_QUALIFICATION__ __SIGNING_STATUS__ Read the [release notes](__RELEASE_URL__) before installing. Existing historical release-candidate binaries and checksums are unchanged by the stable website publication.

__MARKDOWN_DOWNLOADS__

The [download manifest](https://justypixels.github.io/fio-motion/downloads.json) includes each asset's SHA256 checksum. Compare downloads against the supplied checksums. The installer installs the app; the portable executable can be run without installation. The support archive contains examples and documentation. All features are unlocked in Fio Motion 1.0.

## New in 1.0

The unified studio gives Rig, Animate and Assemble the same project header, persistent mode navigation, resource panel, central canvas, Inspector and Timeline. Labeled controls, consistent dialogs, a redesigned welcome screen and a clearer export queue make the next action easier to find.

A version-specific **What’s new in 1.0** dialog appears once after installation or upgrade. **Help → Studio tour** opens seven interactive steps around the new navigation and workspaces. The five-step beginner guide remains separate. The Humanoid assistant now clearly separates Assign parts, Place joints and Test movement.

PSD imports preserve front-to-back stacking, nested folders and collapsed folder states. The sidebar keeps hierarchy intact when groups are moved, and duplicate-name artwork replacement uses stable PSD source IDs when available. Reliability improvements include unsaved-work protection, consistent volume automation, repeatable motion imports, stronger validation and export failure recovery.

## Rig, Animate and Assemble

**Rig:** Import artwork as separate layers. Connect pieces to layers, pins or bones, or use the humanoid assistant. Shared skeletons support whole and segmented limbs. Connections stay separate from drawing order.

**Animate:** Place puppet controls, create poses and keyframes, and edit Bézier timing curves. New movement keys use smooth easing by default. Timing curves change speed; spatial paths change the route. Auto-key is clearly indicated, and rig edits do not create animation keyframes.

**Assemble:** Arrange shots, add WAV or MP3 audio and camera moves, and export MP4 or transparent PNG sequences. Preview and export use the same animation evaluation pipeline.

The viewer preserves project proportions, including 16:9, 4:3, square, portrait and custom dimensions. The app supports English, Brazilian Portuguese, Spanish, French, German, Japanese and simplified Chinese.

## Requirements and compatibility

Distributed builds target Windows 11 x64. The editor needs a WebGL2-capable GPU. Editing and export work offline; update checks are optional. Clean Windows 11 qualification, reference-hardware performance, independent artist testing and native-language review remain documented limitations. Historical measurements are not new 1.0 certification results; consult the release notes.

Artwork import supports PNG, JPEG, WebP and supported 8-bit RGB PSD documents. Supported PSD layers, names, groups and offsets are preserved. Unsupported Photoshop features are reported; full Photoshop compatibility is not promised. See the [compatibility notes](https://github.com/JustyPixels/fio-motion/blob/main/docs/COMPATIBILITY.md).

Projects use .puppet files with managed artwork/audio folders. Supported earlier beta projects migrate without automatically converting connected rigs to the shared skeleton. Keep assets beside the project, or use Collect project for a portable archive.

## Commercial use, support and privacy

You own your artwork and animation. Fio Motion's original code is MIT-licensed, permitting personal and commercial use, modification and distribution under the license's notice requirements. Third-party dependencies keep their own licenses. See the [MIT license](https://github.com/JustyPixels/fio-motion/blob/main/LICENSE) and [third-party notices](https://github.com/JustyPixels/fio-motion/blob/main/THIRD-PARTY-NOTICES.txt).

Report reproducible problems in the [issue tracker](https://github.com/JustyPixels/fio-motion/issues), including the app version, Windows version and steps to reproduce. Do not publish private artwork in bug reports. If Fio Motion helps your work, optional [Ko-fi support](https://ko-fi.com/justypixels) is available; no features are locked.

The website adds no analytics or external fonts. It is hosted on GitHub Pages, subject to [GitHub's privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).
