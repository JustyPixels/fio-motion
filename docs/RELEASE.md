# Fio Motion 1.0 release qualification

The current release is 1.0.0, a unified-studio, onboarding and reliability update chosen for stable publication by the owner. Unsigned publication is owner-authorized. Publish it as an unsigned public stable release. Historical RC measurements remain historical evidence; do not present them as newly measured 1.0 results or claim that the remaining external qualification gates below have passed.

Distribution destination: `JustyPixels/fio-motion`. The repository contains application source, guides and issue reports; packaged downloads are published through Releases. The owner supplied the GitHub name. Unsigned downloads can produce Windows trust or SmartScreen warnings; no certificate publisher identity is claimed.

## Required external inputs

- GitHub authentication for JustyPixels and access to the distribution repository.
- Windows 11 clean-machine testing and the i5-12400 / 16 GB / GTX 1650 reference machine.
- At least three beginners and two animators, real character artwork, and review of critical copy in all seven languages.
- Review of potential naming conflicts for Fio Motion before public branding is finalized.

## Verification

Run TypeScript/unit, editor browser and Rust checks. Confirm beta schemas migrate to 3, original files stay intact until an explicit save, shared rigs have independent instance animation, and arbitrary seeking matches exported frames. Exercise whole/segmented limbs, IK, finite geometry, fixed/movement pin precedence and extreme bends. Verify clipboard, snapping, collisions, all aspect ratios and DPI settings.

Native checks must include close Save/Discard/Cancel, cancelled saves, interrupted writes, process termination and recovery, missing assets and export cancellation. Run animated 30-minute / 60-shot / 100,000-key production and 60-second 4K exports when recertifying those historical measurements; publish actual frame counts, timing and hardware.

For the 1.0 interface, exercise all three workspaces, welcome/open/save, dialogs, export states, every Humanoid step, first-run What’s new, Studio tour persistence, keyboard navigation, reduced motion and all seven locales. Check the exact Ko-fi bridge and responsive website tabs at desktop and mobile sizes.

## Stable publication

Build and smoke-test the MSVC WebAssembly engine, installer and portable executable. Prepare SHA256SUMS, sample projects, offline guides, compatibility notes, third-party notices and the support archive. Record signatures before generating hashes; unsigned packages are permitted by the owner, but invalid signatures must block distribution.

Publish the tested 1.0.0 assets as a stable GitHub release with `prerelease: false`, clearly labeled unsigned and with known limitations. Keep prior beta and RC downloads available, but do not describe their historical evidence as fresh stable-release certification. Update `website/release.json` from the exact uploaded asset metadata, then deploy and verify the website and stable-update manifest.

Updates are opt-in, once per day at most; the main process requests a bounded GitHub response with a ten-second timeout. Checking manually also works. Downloads open in the user's browser. There is no automatic installation or telemetry.
