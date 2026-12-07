# Synthux Residency 2026 — Simple Touch Firmwares ("State of the Union" Snapshot)

> [!IMPORTANT]
> **"State of the Union" Snapshot (November 2026):**
> This repository collects the firmware binaries (`.bin`), manuals (`.pdf` / `.md`), and early faceplate designs from the **Synthux Academy Residency 2026** cohort for the **Synthux Simple Touch 2** at the time of the community showcase.
>
> **Looking for the latest version?** Because these instruments are under active development by their creators, the archived files in this repository may be superseded by newer updates. Whenever a creator maintains an upstream GitHub repository or website (linked in the table below), please check their repository's **Releases** page first for the most up-to-date firmware and documentation.

---

## Live Page & Documents in This Repository

- **[Live GitHub Pages Showcase](https://synthux-academy.github.io/residency-2026/)** (`index.html`) — Dynamically renders `article.md` (with embedded YouTube videos) directly from this repository.
- **[`article.md`](./article.md)** — Clean, readability-focused article ready for the website, GitHub Pages, or Notion import.
- **[`master-overview.md`](./master-overview.md)** — Extended master document containing audit tables (article readiness, GitHub/README/license checks, manual & faceplate status), inline manuals, and per-folder file inventories.

---

## Cohort Projects & Upstream Repositories

| Instrument | Creator | Upstream GitHub / Website (Latest Versions) | Archived Snapshot Folder | License |
| :--- | :--- | :--- | :--- | :---: |
| **Clessidra** | Francesco Di Maggio | [GitHub](https://github.com/francesco-di-maggio/clessidra) · [Latest Releases](https://github.com/francesco-di-maggio/clessidra/releases) · [Website & Live Playable Demo](https://francescodimaggio.nl/clessidra/) | [`clessidra/`](./clessidra/) | MIT |
| **TouchBends** | Vincent Maurer | [GitHub](https://github.com/vincentltm/TouchBends/) · [Latest Releases](https://github.com/vincentltm/TouchBends/releases) | [`touchbends/`](./touchbends/) | MIT |
| **Lapses** | Ben Hoang | [GitHub](https://github.com/Oran2009/lapses) · [Latest Releases](https://github.com/Oran2009/lapses/releases) | [`lapses/`](./lapses/) | MIT |
| **Nuut** | Daniela Bevilacqua (Elaviolet) | [GitHub](https://github.com/elaviolet/nuut) · [Latest Releases](https://github.com/elaviolet/nuut/releases) · [Website & Live Playable Demo](https://ametistawaves.com/nuut) | [`nuut/`](./nuut/) | MIT *(+LGPL DaisySP)* |
| **Glór na Sí: Voice of the Mound** | Joe Holland (SquareWave Studio) | [GitHub](https://github.com/squarewave-studio/glor-na-si) · [Latest Releases](https://github.com/squarewave-studio/glor-na-si/releases) · [Browser Demo & Guided Tour](https://squarewave-studio.github.io/glor-na-si/) | [`glor-na-si/`](./glor-na-si/) | MIT |
| **TouchTape** | Mykyta Loginov | [GitHub](https://github.com/NikitaLoginov/touch_tape) · [Latest Releases](https://github.com/NikitaLoginov/touch_tape/releases) | [`touchtape/`](./touchtape/) | MIT |
| **Ceres** | Chris Ades (Volt Arcana) | [GitHub](https://github.com/chrisades/Ceres) · [Latest Releases](https://github.com/chrisades/Ceres/releases) | [`ceres/`](./ceres/) | GPL-3.0 |
| **Touch PING** | Hudson Kwantes | [GitHub](https://github.com/hudsonkwantes/TouchPing) · [Latest Releases](https://github.com/hudsonkwantes/TouchPing/releases) | [`touch-ping/`](./touch-ping/) | MIT |

---

## Flashing Firmwares to Simple Touch 2 (Daisy Seed)

1. Download the `.bin` file for the instrument you want to try.
2. Open the [Electro-Smith Daisy Web Programmer](https://flash.daisy.audio/) in Chrome or Edge.
3. Connect your Simple Touch's Daisy Seed via USB, put it into DFU bootloader mode (hold **BOOT**, press and release **RESET**, then release **BOOT**), click **Connect**, select the `.bin` file, and click **Program**.
   - *Note for **Nuut**:* Because `nuut.bin` exceeds the 128 KB internal flash, it runs from external QSPI flash using the standard Electro-Smith Daisy bootloader. See [`nuut/README.md`](./nuut/README.md) or page 3 of [`nuut/Nuut-Manual-v0.2.pdf`](./nuut/Nuut-Manual-v0.2.pdf) for one-time bootloader instructions.
