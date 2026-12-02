# Fio Motion 1.0

Fio Motion 1.0 is the stable unified-studio release. Rig, Animate and Assemble now share a clearer navigation model, consistent panels, labeled controls and accessible dialogs. Existing supported `.puppet` projects remain readable.

## A unified studio

- Use the same global project header, mode navigation, resource panel, canvas, Inspector and Timeline across every task.
- Work with a redesigned welcome screen, export summary, project settings, preferences, command search and layer controls.
- Follow clearer hierarchy, selection and empty states without losing existing shortcuts or editing features.
- Use the three-step Humanoid assistant with shared dialogs, validation and a safe test-before-apply workflow.

## First-run guidance

- **What’s new in 1.0** appears once after installation or upgrade and links to the full changelog and studio tour.
- **Studio tour** highlights the new navigation, resource panel, canvas, Inspector, Timeline, Help and export.
- Reopen the tour and changelog anytime from Help. The beginner guide and offline guides are updated in all seven languages.

## PSD and reliability improvements

- Preserve Photoshop stacking, nested folders, collapsed states and duplicate artwork during import and replacement.
- Move complete groups in the sidebar, reparent layers and prevent circular moves.
- Protect unsaved projects, correct volume automation, allow repeated motion imports and recover cleanly from export initialization failures.
- Validate broken references, duplicate keyframes and invalid sequence data before editing or saving.

## Build updates

The WebAssembly engine builds with the MSVC Rust toolchain. Electron, Vite, electron-builder and transitive dependencies are updated. The release dependency audit reports zero known npm vulnerabilities.

## Support the creator

Fio Motion remains free and fully unlocked. A small **Support** link in the app and website footers opens [JustyPixels on Ko-fi](https://ko-fi.com/justypixels). No tracking or analytics were added.

**Downloads:** use the installer for a normal setup, or choose the portable version to run without installing. The support archive has example characters, offline guides, compatibility notes and current smoke-check results. SHA256 checksums are included.

These builds are **unsigned**, so Windows may show a trust or SmartScreen warning. Clean Windows 11 qualification, reference-hardware performance, independent artist testing and native-language review remain documented limitations rather than completed certification.

[Website and demo](https://justypixels.github.io/fio-motion/) · [Getting started](https://justypixels.github.io/fio-motion/guide/) · [Report a problem](https://github.com/JustyPixels/fio-motion/issues)

## Testing status

Version 1.0 includes TypeScript and strict unused-code checks, three Rust tests, Clippy, formatting, WebAssembly compilation, website and Windows installer/portable builds. Native checks cover PSD hierarchy and exported pixel stacking, onboarding, dialogs, the Humanoid wizard and MP4/PNG smoke exports. Earlier acceptance measurements remain historical evidence, not new 1.0 benchmarks.
