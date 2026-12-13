[简体中文](README.md) · **English**

# HyperFrames

> **Animate HTML elements with GSAP and turn the result into a video.**

Start with a HyperFrames template in DeepSeek Harness. Arrange images, text and audio on the timeline, check the timing in Studio and render an MP4 locally. Keep the editable project for the next revision. Requires DSH `>=0.2.2-rc.1`.

[![npm](https://img.shields.io/npm/v/dsh-hyperframes)](https://www.npmjs.com/package/dsh-hyperframes) [![downloads](https://raw.githubusercontent.com/STARDUSTLC666/dsh-suite/npm-downloads/assets/dsh-hyperframes-downloads.svg)](https://www.npmjs.com/package/dsh-hyperframes) [![total downloads](https://raw.githubusercontent.com/STARDUSTLC666/dsh-suite/npm-downloads/assets/dsh-hyperframes-total-downloads.svg)](https://www.npmjs.com/package/dsh-hyperframes)

**[Features](#features) · [Install](#install) · [Workflow](#start-using-it) · [Full guide](https://github.com/STARDUSTLC666/dsh-hyperframes/blob/master/docs/REFERENCE.en.md)**

<picture>
  <source media="(prefers-color-scheme: dark) and (max-width: 640px)" srcset="https://raw.githubusercontent.com/STARDUSTLC666/dsh-hyperframes/master/docs/assets/intro/workflow-en-mobile-dark.svg">
  <source media="(max-width: 640px)" srcset="https://raw.githubusercontent.com/STARDUSTLC666/dsh-hyperframes/master/docs/assets/intro/workflow-en-mobile-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/STARDUSTLC666/dsh-hyperframes/master/docs/assets/intro/workflow-en-dark.svg">
  <img src="https://raw.githubusercontent.com/STARDUSTLC666/dsh-hyperframes/master/docs/assets/intro/workflow-en-light.svg" alt="Create and export HTML-based videos from DSH. · workflow illustration" width="100%">
</picture>

## Features

| Pillar | Capabilities |
| :--- | :--- |
| **OP-DSH Director Console** | Recessed Live Stage Monitor (`16:9`/`9:16`/`1:1`, `TC` timecode & 24-LED matrix), tactile parameter strip & scrubbable Video/Caption/Pace timeline; 1-click toggle to classic **Form** |
| **Official Skills & Templates** | Bundled HyperFrames skills (pinned `0.9.77`, including reverse-video & style sampling) with title, product, and slideshow templates |
| **Studio Preview & Export** | Managed renderer setup, official Studio preview, local HD MP4 rendering & editable project backups |
| **Unified Themes & Fonts** | Adapted for DSH `>=0.2.2-rc.1` with 13 bright studio themes and 8 dual-layer font pairings (default: style-matched font) synced across plugins |

<details>
<summary>See a workbench example</summary>

![HyperFrames workbench](https://raw.githubusercontent.com/STARDUSTLC666/dsh-hyperframes/master/docs/assets/intro/screen-en.webp)

Captured in a local DeepSeek Harness environment with synthetic sample data.

</details>

## Install

Open **Plugins** in the DSH desktop app and install `dsh-hyperframes`, or use the CLI:

```bash
dsh plugin --profile desktop add dsh-hyperframes
```

For the web profile, replace `desktop` with `web` and restart DSH. Requires DSH `>=0.2.2-rc.1`. See the [rc1 compatibility notes](docs/RC1-COMPATIBILITY.md) for validation scope, renderer environment options, and rollback.

## Start using it

1. Start with **Title card**, **Product card** or **Slideshow**. If you already have projects, choose **New video** or open a project to continue editing.
2. Set the title, aspect ratio and duration (3–30 seconds). Edit the script in Director or switch to Form for numeric entry. The monitor previews the layout.
3. Choose **Save and add media**. Allow two seconds per slide. Reordering images saves immediately. Captions stay on their original pages, so check each pairing. Your source files stay untouched.
4. Prepare the renderer in **Environment** on first use. Save and open Studio to check animation, sound and background video. If the slides need more time, apply the suggested duration and save again.
5. Stop Studio preview and review the export summary. The rendered MP4 opens in the player. Check the revision when editing later and download earlier files from **Exports**. The library supports search, sorting and archive recovery.

### Example prompt

> Create an HTML product video. Confirm the script and structure before previewing and exporting MP4.

## Before you start

- Prepare the managed rendering environment in **Environment** on first use; export again after editing a project.
- **Skills & runtime**: Bundled skills and renderer are pinned to `0.9.77` (9 canonical skills + 14 compatibility names, including reverse-video and style-sampling workflows); plugin updates never overwrite user projects or lockfiles.
- If Desktop cannot detect installed Node/npm, check its launch `PATH` (e.g., `/opt/homebrew/bin` or `/usr/local/bin`) and restart DSH. See [usage guide](docs/USAGE.en.md) and [skill sync](docs/SKILL-SYNC.md).

## Plugin updates

Check updates at the bottom of the workbench or native plugin details. Automatic checks are on by default; **automatic installation is off**. Suite-managed components update with their bundle.

## Documentation & feedback

- [Full usage, configuration and limits](https://github.com/STARDUSTLC666/dsh-hyperframes/blob/master/docs/REFERENCE.en.md) · [Release notes](https://github.com/STARDUSTLC666/dsh-hyperframes/blob/master/CHANGELOG.md) · [Validation history](https://github.com/STARDUSTLC666/dsh-hyperframes/blob/master/docs/VALIDATION.md)
- Stars, [Issues](https://github.com/STARDUSTLC666/dsh-hyperframes/issues), and [PRs](https://github.com/STARDUSTLC666/dsh-hyperframes/pulls) are welcome (strip credentials first).

## License

[MIT](https://github.com/STARDUSTLC666/dsh-hyperframes/blob/master/LICENSE)

<a id="what-it-does"></a>
<a id="requirements-and-configuration"></a>
<a id="skills-and-runtime-versions"></a>
