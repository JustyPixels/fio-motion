# Fio Motion 1.0 RC 3

This candidate fixes PSD layer ordering and sidebar hierarchy, and includes reliability, export and build-tooling improvements. Existing supported `.puppet` projects remain readable.

## PSD and layer improvements

- Preserve Photoshop stacking, nested folders and collapsed folder state on import.
- Keep sidebar trees organized and move complete groups without separating their children.
- Drop layers into folders, prevent circular moves and keep searches aligned with the hierarchy.
- Preserve distinct artwork when replacing PSD layers that share assets. Remove obsolete masks and map duplicate names correctly, using PSD source IDs when available.

## Reliability improvements

- Confirm before opening a recent project with unsaved changes.
- Use absolute volume automation consistently in preview and MP4 export.
- Allow repeated imports of the same motion clip with fresh internal identifiers.
- Report renderer initialization failures instead of leaving exports stuck in the queue.
- Reject broken project references, duplicate keyframes and invalid sequence data before editing or saving.

## Build updates

The WebAssembly engine now builds with the MSVC Rust toolchain. Electron, Vite, electron-builder and transitive dependencies are updated. The release dependency audit reports zero known npm vulnerabilities.

**Downloads:** use the installer for a normal setup, or choose the portable version to run without installing. The support archive has example characters, offline guides, compatibility notes and current smoke-check results. SHA256 checksums are included.

These builds are **unsigned**, so Windows may show a trust or SmartScreen warning. RC 3 is still a test version; clean Windows 11 qualification, reference-hardware performance, independent artist testing and language review remain pending.

[Website and demo](https://justypixels.github.io/fio-motion/) · [Getting started](https://justypixels.github.io/fio-motion/guide/) · [Report a problem](https://github.com/JustyPixels/fio-motion/issues)

## Testing status

RC 3 passed TypeScript and strict unused-code checks, three Rust tests, Clippy, formatting, WebAssembly compilation, website and Windows installer/portable builds. A native nested-PSD test verified sidebar order, collapsed groups, group dragging, reparenting, cycle rejection and exported pixel stacking. Native MP4 and PNG smoke exports each produced one verified 960×540 frame. Duplicate-name PSD replacement and other focused regression probes also passed.

Earlier acceptance measurements remain historical evidence, not new RC 3 benchmarks. Full release-qualification suites are not included in this source publication; the support archive records the checks run for this candidate.
