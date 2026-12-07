# Synthux Residency 2026 — Master Working Doc & Archive

> **Document Overview:**
> - **Tables 1–3** below track article readiness, GitHub repository/README/license compliance, and manual/faceplate completeness.
> - For the clean, publication-ready article (rendered by `index.html` and ready for website & Notion import), see [`article.md`](./article.md).
> - For the repository overview, see [`README.md`](./README.md).

---

### 1. Article Status / To-Do Table
*Preferred description length: at least 2 sentences, max ~65–71 words (matching the longest current descriptions). All local files are archived in clean URL-slug project subfolders.*

| Project | Creator | Description (Words / Sentences) | Firmware (`.bin`) | GitHub Repo | Manual / Faceplate / Website | Video | Discord Post | Article To-Do / Missing for Publication |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **Clessidra** | Francesco Di Maggio | ✅ 65w / 4s | ✅ Public (GitHub Release) | ✅ | ✅ Public (PDF, PNG/SVG faceplate, Live Demo, Feedback) | ✅ | ✅ | **Ready** |
| **TouchBends** | Vincent Maurer | ✅ 71w / 4s *(+18w beta note)* | ✅ Public (GitHub Release) | ✅ | ✅ Public (GitHub README manual, SVG faceplate, JPG layout) | ✅ | ✅ | **Ready** |
| **Lapses** | Ben Hoang | ⚠️ 16w / 1s *(too short)* | ✅ Public (GitHub Release) | ✅ | ✅ Public (`manual.png` in creator repo + `lapses/lapses-manual.pdf` in this repo) | ✅ | ✅ | Expand description (≥2 sentences) |
| **Nuut** | Daniela Bevilacqua (Elaviolet) | ✅ 40w / 2s | ✅ Public (GitHub Release) | ✅ | ✅ Public ([PDF Manual](https://ametistawaves.com/nuut/Nuut-Manual-v0.2.pdf), [Website & Live Playable Demo](https://ametistawaves.com/nuut)) | ✅ | ✅ | **Ready** |
| **Glór na Sí** | Joe Holland (SquareWave Studio) | ✅ 66w / 4s | ✅ Public (GitHub Release) | ✅ | ✅ Public ([Quick Manual PDF](https://squarewave-studio.github.io/glor-na-si/Glor-na-Si-Quick-Manual.pdf), [Browser Demo & Guided Tour](https://squarewave-studio.github.io/glor-na-si/)) | ✅ | ✅ | **Ready** |
| **TouchTape** | Mykyta Loginov | ✅ 65w / 4s | ✅ Public (GitHub Release) | ✅ | ✅ Public (GitHub README with controls tables) | ✅ | ✅ | **Ready** |
| **Ceres** | Chris Ades (Volt Arcana) | ✅ 51w / 2s | ✅ Public (GitHub Release) | ✅ | ⚠️ GitHub README only (Faceplate coming soon) | ✅ | ✅ | **Ready** |
| **Touch PING** | Hudson Kwantes | ✅ 31w / 2s | ✅ Public (GitHub Release) | ✅ | ✅ Public (GitHub README controls tables) + [`touch-ping/TOUCH_PING_MANUAL.pdf`](./touch-ping/TOUCH_PING_MANUAL.pdf) (faceplate + manual, this repo only) | ✅ | ✅ | **Ready** |

---

### 2. GitHub Repository, License & README Audit Table
*Reference standards: [Simple Touch Labels — README Minimum](https://jonwaterschoot.github.io/simple-touch-labels/guide.html#readme-minimum) and [`Synthux-Academy/community-instruments`](https://github.com/Synthux-Academy/community-instruments) directory requirements.*

| Project | GitHub Repo | License | GitHub Release (`.bin`) | Source Code | README: Description | README: Controls Table | README: Image | README: Video Link | README: Custom Manual / Website | [`community-instruments`](https://github.com/Synthux-Academy/community-instruments) To-Do | GitHub Action Needed |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **Clessidra** | [Repo](https://github.com/francesco-di-maggio/clessidra) | ✅ **MIT** | ✅ (`v0.3.3`) | ✅ | ✅ | ✅ (Markdown table w/ `S`/`P` IDs) | ✅ (`faceplate/clessidra-faceplate.png`) | ✅ | ✅ (Website, PDF, Feedback) | ⏳ **Ready to add** (`projects/clessidra.json`) | Complete |
| **TouchBends** | [Repo](https://github.com/vincentltm/TouchBends/) | ✅ **MIT** | ✅ (`v0.9.1`) | ✅ | ✅ | ✅ (Bullet lists w/ `S`/`P` IDs + pad table) | ✅ (`touchbends_layout.jpg`) | ✅ | ✅ (Full manual in README + tech ref) | ⏳ **Ready to add** (`projects/touchbends.json`) | Complete |
| **Lapses** | [Repo](https://github.com/Oran2009/lapses) | ✅ **MIT** | ✅ (`v0.1`) | ✅ (`firmware/`) | ⚠️ (1-line subtitle only) | ❌ (Only embedded `manual.png` image) | ✅ (`manual.png`) | ✅ | ⚠️ (`manual.png` in repo; `lapses-manual.pdf` in this repo) | ⏳ **Ready to add** (`projects/lapses.json`) | Add text description & controls table to README |
| **Nuut** | [Repo](https://github.com/elaviolet/nuut) | ✅ **MIT** *(+LGPL DaisySP note)* | ✅ (`v.0.3` — QSPI bootloader) | ✅ | ✅ | ⚠️ (Lists w/ `S`/`P` IDs + tables for 2nd layer/events/MIDI) | ✅ (`touch_nuut.png`) | ✅ | ✅ ([PDF Manual](https://ametistawaves.com/nuut/Nuut-Manual-v0.2.pdf) + [Web App](https://ametistawaves.com/nuut/)) | ⏳ **Ready to add** (`projects/nuut.json`) | Optional: convert main controls list to markdown table |
| **Glór na Sí** | [Repo](https://github.com/squarewave-studio/glor-na-si) | ✅ **MIT** | ✅ (`v0.8.0` pre-release; `v0.6` latest) | ✅ | ✅ | ⚠️ (In `docs/MANUAL.md` w/ `S`/`P` tables, not in README) | ❌ (`touch.jpeg` in repo, not in README) | ✅ | ✅ ([Quick Manual PDF](https://squarewave-studio.github.io/glor-na-si/Glor-na-Si-Quick-Manual.pdf) + [Browser Demo](https://squarewave-studio.github.io/glor-na-si/)) | ⏳ **Ready to add** (`projects/glor-na-si.json`) | Optional: embed `touch.jpeg` and summary controls table in README |
| **TouchTape** | [Repo](https://github.com/NikitaLoginov/touch_tape) | ✅ **MIT** | ✅ (`v0.9.4`) | ✅ | ✅ | ✅ (Markdown tables w/ `S`/`P` IDs) | ✅ (`touch.jpeg`) | ✅ | ✅ (Full manual in README, Discord link) | ⏳ **Ready to add** (`projects/touchtape.json`) | Complete |
| **Ceres** | [Repo](https://github.com/chrisades/Ceres) | ✅ **GPL-3.0** | ✅ (`v0.4`) | ✅ | ✅ | ⚠️ (Bullet lists w/ `S`/`P` IDs, not a table) | ✅ (`touch.jpeg`) | ✅ | ❌ (`## MANUAL` section is commented out in HTML) | ⏳ **Ready to add** (`projects/ceres.json`) | Uncomment/finish manual in README; optionally format controls list as a table |
| **Touch PING** | [Repo](https://github.com/hudsonkwantes/TouchPing) | ✅ **MIT** | ✅ (`v1.0`) | ✅ (`touchping/`) | ✅ | ✅ (Markdown tables w/ `S`/`P` IDs) | ❌ (`assets/touch.jpeg` in repo, not in README) | ❌ | ⚠️ (`TOUCH_PING_MANUAL.pdf` only in this repo) | ⏳ **Ready to add** (`projects/touch-ping.json`) | Optional: add the video link, `assets/touch.jpeg` and the PDF manual to the repo |

---

### 3. Manual, Controls Table & Faceplate Audit (From All Archived Files)

| Project | Custom Manual File | Manual Depth & Format | Controls Table / `S` & `P` Mapping | Faceplate Design File | Faceplate / Visual Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Clessidra** | [`clessidra/clessidra-manual.pdf`](./clessidra/clessidra-manual.pdf) (2 pp.) | ✅ Full 2-page PDF: annotated board diagram + Faders/Knobs, Pads/Switches, "To Play" recipes, LED table | ✅ Complete `S`/`P` mapping in both PDF and README markdown table | `clessidra-faceplate.png` / `.pdf` / `-print.pdf` / `.svg` | ✅ Print-ready vector faceplate (black & gold hourglass design) |
| **TouchBends** | [`touchbends/README.md`](./touchbends/README.md) + [`technical_reference.md`](./touchbends/technical_reference.md) | ✅ Extensive playing guide ("Exploring the Bends" 1–6, power rail, controls) + technical DSP reference | ✅ Functional names (`AMP`, `FLT`, `MIX`, `CLK`, `DLY`, `FBK`, `OSC`, `VCC`) with `S30–S37` / `P00–P11` numbers and a pad table | [`touchbends/touchbends_faceplate.svg`](./touchbends/touchbends_faceplate.svg) + [`touchbends_layout.jpg`](./touchbends/touchbends_layout.jpg) | ✅ Vector SVG faceplate + hand-drawn circuit flow layout diagram |
| **Lapses** | [`lapses/lapses-manual.pdf`](./lapses/lapses-manual.pdf) (1 p.) & [`manual.png`](./lapses/manual.png) | ⚠️ 1-page visual panel diagram only (identical in PDF and PNG); no explanatory text for how controls/modes work | ⚠️ Visual placement on panel drawing only (no `S`/`P` IDs or text explanations) | Illustrated on `lapses-manual.pdf` / `manual.png` | ⚠️ Panel drawing with boxed labels (`Shimmer`, `Feedback`, `Delay`, `Distortion`, `Filter`, `Mod`, `Link`, `Voice 1–7`) |
| **Nuut** | [`nuut/Nuut-Manual-v0.2.pdf`](./nuut/Nuut-Manual-v0.2.pdf) (3 pp.) | ✅ Full 3-page illustrated PDF: Sound, Crystals, 2nd Layer, Planets/Pads pitch table (432 Hz), Sky & Evolution, Aspects/Chords, Bootloader flashing | ✅ Complete `S`/`P` mapping across PDF, README, and interactive Web UI | Shown on p. 1 of `Nuut-Manual-v0.2.pdf` + `touch_nuut.png` + Web UI (`nuut-web1.png`, `nuut-web2.png`) | ✅ Illustrated dark celestial panel in PDF & interactive web UI screenshots (with live `S`/`P` control tooltips & zodiac wheel) |
| **Glór na Sí** | [Quick Manual PDF](https://squarewave-studio.github.io/glor-na-si/Glor-na-Si-Quick-Manual.pdf) (1 p.) + [Hardware Manual](https://squarewave-studio.github.io/glor-na-si/manual.html#hardware) | ✅ 1-page quick manual + full online hardware manual + interactive [Browser Demo & Guided Tour](https://squarewave-studio.github.io/glor-na-si/) | ✅ Full `S30–S37`, `S07–S10`, `P00–P11` tables in `docs/MANUAL.md`, clickable board diagram & quick manual | [`glor-na-si-concept-dark.jpg`](./glor-na-si/glor-na-si-concept-dark.jpg), [`glor-na-si-concept-light.jpg`](./glor-na-si/glor-na-si-concept-light.jpg) | ⚠️ Live interactive web UI & concept designs (Dark & Light themes with Newgrange section/plan & K1 Entrance Stone carvings); no physical faceplate cut file yet |
| **TouchTape** | [GitHub README](https://github.com/NikitaLoginov/touch_tape#readme) (copy: [`touchtape/README.md`](./touchtape/README.md)); original [`touchtape_notion.md`](./touchtape/touchtape_notion.md) | ✅ Markdown manual with Knobs, Faders, Switches, Pads, 2nd layer (`P01 + S35`), LED, and "How to play it" tip | ✅ Full markdown tables for Knobs (`S30–S35`), Faders (`S36–S37`), Switches (`S07–S10`), Pads (`P01–P11`) | None yet ([`touchtape/touch.jpeg`](./touchtape/touch.jpeg) and [`image.png`](./touchtape/image.png) are the standard Simple Touch board photo) | ❌ No custom faceplate artwork yet |
| **Ceres** | [`ceres/README.md`](./ceres/README.md) (partial; `## MANUAL` commented out) | ⚠️ Only basic control list visible in README; detailed sections (*Trill Voice*, *Morphing*, *Modulation*, *Fractalize*, *Ascend*) are commented out in HTML | ✅ Bullet list maps `S07–S10`, `S30–S37`, `P00–P11` (uses `touch.jpeg` reference image) | None yet (*"Faceplate coming soon..."*) | ❌ No custom faceplate artwork yet |
| **Touch PING** | [`touch-ping/TOUCH_PING_MANUAL.pdf`](./touch-ping/TOUCH_PING_MANUAL.pdf) (1 p.) + [GitHub README](https://github.com/hudsonkwantes/TouchPing#readme) | ✅ Full 1-page PDF manual: custom panel layout on left + complete control descriptions (*Sound Parameters*, *Sequencing & Rhythm*, *Performance*) on right | ✅ Complete `S30–S37`, `S07–S10`, `P00–P11` mapping in PDF and README tables (`P02` Shift marked TBD) | Embedded on left half of `TOUCH_PING_MANUAL.pdf` | ⚠️ Clean pink/black vector faceplate artwork embedded in PDF manual (no standalone SVG/PDF cut file) |

---

### 4. Integration Plan & To-Do for [`Synthux-Academy/community-instruments`](https://github.com/Synthux-Academy/community-instruments)

Currently, [`Synthux-Academy/residency-2026`](https://github.com/Synthux-Academy/residency-2026) serves as the dedicated hub for the Residency 2026 cohort. To unify all available firmwares under [`Synthux-Academy/community-instruments`](https://github.com/Synthux-Academy/community-instruments) in the future, here are the technical constraints of `community-instruments` (`schema/project.schema.json`) and how we can accommodate Residency projects:

#### A. Schema & Validator Constraints in `community-instruments`
1. **Strict Root Repository URL (`repo`):**
   - `project.schema.json` requires `repo` to match `^https://(github\.com|codeberg\.org)/[A-Za-z0-9._-]+/[A-Za-z0-9._-]+$` (no subpaths like `/tree/main/glor-na-si`) and enforces **unique `(repo, platform)` pairs** across `projects/*.json`.
   - **Impact:**
     - **All 8 projects are ready:** each has its own public GitHub repository with releases. **TouchTape** ([`NikitaLoginov/touch_tape`](https://github.com/NikitaLoginov/touch_tape)) and **Touch PING** ([`hudsonkwantes/TouchPing`](https://github.com/hudsonkwantes/TouchPing)) moved out of this repository's folders in December 2026.
2. **One-Line Description (`<= 200` chars, no newlines):**
   - Each `projects/<id>.json` requires a concise single-line summary up to 200 characters.

#### B. How to Distinguish "Residency" vs. "Community" Projects in `community-instruments`
Residency instruments are a category of their own: they are developed in a mentored cohort with peer testing and receive official physical faceplates on the Synthux store, whereas standard `community-instruments` entries carry a *"Listing is not endorsement"* disclaimer. Two clean ways to accommodate this in `community-instruments`:

1. **Option 1 — Maintainer-Controlled Overlay File (Zero Schema Change, Recommended):**
   - `community-instruments/README.md` already notes under *Future extensions*: *"Maintainer-controlled data such as a `verified` tier or firmware hashes is intentionally not in contributor-edited files. When introduced, it will live separately (e.g. a `verified.json` owned via CODEOWNERS)."*
   - We can add a maintainer-owned `programs.json` (or `residency.json`) in `community-instruments` that maps project IDs (`"clessidra"`, `"touchbends"`, `"lapses"`, `"nuut"`, `"glor-na-si"`, `"ceres"`, etc.) to `{ "program": "Residency 2026", "cohort": 2, "showcase_url": "https://synthux-academy.github.io/residency-2026/" }`.
   - `scripts/build-site.mjs` can then render a **"Residency 2026"** badge and a filter toggle on the directory site without altering `project.schema.json`.
2. **Option 2 — Optional Schema Property (`program` or `tags`):**
   - Add an optional `"program": "residency-2026"` field to `schema/project.schema.json` so entries stay backward-compatible while allowing the site builder and `dist/projects.json` consumers to filter by residency cohort.

<details>
<summary>Pre-Drafted <code>projects/&lt;id&gt;.json</code> Entries for the 6 Ready GitHub Projects (Schema v1 Valid)</summary>

**`projects/clessidra.json`**
```json
{
  "schema_version": 1,
  "id": "clessidra",
  "name": "Clessidra",
  "description": "A real-time granular touch sampler inspired by the hourglass for stretching, freezing, and slicing time.",
  "author": {
    "name": "Francesco Di Maggio",
    "url": "https://francescodimaggio.nl/clessidra/"
  },
  "repo": "https://github.com/francesco-di-maggio/clessidra",
  "platform": "touch"
}
```

**`projects/touchbends.json`**
```json
{
  "schema_version": 1,
  "id": "touchbends",
  "name": "TouchBends",
  "description": "A virtual circuit bending laboratory and lo-fi delay that can be shorted, starved, and corrupted with your fingers.",
  "author": {
    "name": "Vincent Maurer",
    "url": "https://github.com/vincentltm"
  },
  "repo": "https://github.com/vincentltm/TouchBends",
  "platform": "touch"
}
```

**`projects/lapses.json`**
```json
{
  "schema_version": 1,
  "id": "lapses",
  "name": "Lapses",
  "description": "A (weird) polyphonic drone synthesizer with a set of constraints that are meant to be broken.",
  "author": {
    "name": "Ben Hoang",
    "url": "https://github.com/Oran2009"
  },
  "repo": "https://github.com/Oran2009/lapses",
  "platform": "touch"
}
```

**`projects/nuut.json`**
```json
{
  "schema_version": 1,
  "id": "nuut",
  "name": "Nuut",
  "description": "Experimental polyphonic generative synthesizer inspired by celestial harmony, planetary motion, and astrological aspects.",
  "author": {
    "name": "Daniela Bevilacqua (Elaviolet)",
    "url": "https://ametistawaves.com/nuut"
  },
  "repo": "https://github.com/elaviolet/nuut",
  "platform": "touch"
}
```

**`projects/glor-na-si.json`**
```json
{
  "schema_version": 1,
  "id": "glor-na-si",
  "name": "Glór na Sí",
  "description": "A Simple Touch spatial voice, drum, and material looper inspired by the passage and chamber acoustics of Newgrange.",
  "author": {
    "name": "Joe Holland (SquareWave Studio)",
    "url": "https://squarewave-studio.github.io/glor-na-si/"
  },
  "repo": "https://github.com/squarewave-studio/glor-na-si",
  "platform": "touch"
}
```

**`projects/ceres.json`**
```json
{
  "schema_version": 1,
  "id": "ceres",
  "name": "Ceres",
  "description": "A polytrillic synthesizer where alternating tones morph into chaotic, exploratory, and extraterrestrial soundscapes.",
  "author": {
    "name": "Chris Ades (Volt Arcana)",
    "url": "https://github.com/chrisades"
  },
  "repo": "https://github.com/chrisades/Ceres",
  "platform": "touch"
}
```

</details>

---

# Synthux Residency Firmwares (Full Extended Reference)

![Synthux Residency 2026 instruments](./header-collage.jpg)

Simple Touch 2 has eight new firmwares, from a granular sampler to tape loops, pinging filters and virtual circuit bending. Cohort #02 of the Synthux Residency is ready for you to try them. All are free and open source. Learn more below.

This edition of the Synthux Residency moved from last year's underlying Spotykach hardware to Simple Touch to broaden access and try a new timeline. For Simple Touch owners, that means eight new **free firmwares** to explore, each with its own approach to sound creation.

The goal of the residencies is to deepen instrument-making skills and think closely about how UI and UX connect to an instrument's story. With code and hardware getting more accessible, storytelling gets to become the lead character.

Over the past few months, the cohort has been working within Simple Touch's fixed hardware layout. The only tools left to convey an idea are the sound, how you reach parameters, and how you teach someone to play. Along the way, they meet online for masterclasses with Roey and gather in small groups to test each other's firmwares, share feedback, and solve questions together.

Today they are opening their projects up to the community with current firmware versions, videos, manuals, and early faceplate designs. Making the physical faceplates is their next big step, and a small batch will be available on the Synthux website early next year.

Please try the firmwares and share your thoughts. Praise, critique, and suggestions on the faceplates are all welcome and a big part of designing out in the open. Find the dedicated threads on our Discord or leave a comment on their YouTube channels, and have fun submerging yourself in these wonderful stories.

- [**Clessidra** · Francesco Di Maggio](#clessidra---francesco-di-maggio)<br>Granular synth inspired by the hourglass
- [**TouchBends** · Vincent Maurer](#touchbends---vincent-maurer)<br>Virtual circuit bending laboratory
- [**Lapses** · Ben Hoang](#lapses---ben-hoang)<br>Polyphonic drone synth with breakable constraints
- [**Nuut** · Daniela Bevilacqua (Elaviolet)](#nuut---daniela-bevilacqua-elaviolet)<br>Generative synth driven by planetary motion
- [**Glór na Sí: Voice of the Mound** · Joe Holland (SquareWave Studio)](#glór-na-sí-voice-of-the-mound---joe-holland-squarewave-studio)<br>Spatial voice and drum looper inspired by Newgrange
- [**TouchTape** · Mykyta Loginov](#touchtape---mykyta-loginov)<br>Vintage tape looper with aging and noise
- [**Ceres** · Chris Ades (Volt Arcana)](#ceres---chris-ades---volt-arcana)<br>Polytrillic synth for alien soundscapes
- [**Touch PING** · Hudson Kwantes](#touch-ping---hudson-kwantes)<br>Pinged filter bank for polymetric percussion

---

## Clessidra - Francesco Di Maggio

### Description

A real-time granular touch sampler for stretching, freezing and slicing time.

Inspired by the hourglass, it moves between the slow emptying of the glass and the fast trickle of single grains. Record any sound and pour it out as grains, from single drops to a dense cloud. Broken grains, like sand, are gathered and pieced back together, never quite the same and never fully still.

### Firmware

- [Direct Download (`clessidra.bin`)](https://github.com/francesco-di-maggio/clessidra/releases/latest/download/clessidra.bin)
- [All Releases](https://github.com/francesco-di-maggio/clessidra/releases)
- [GitHub Repository](https://github.com/francesco-di-maggio/clessidra) *(License: MIT)*

### Manual / Faceplate / Website

- [Manual (PDF)](https://francescodimaggio.nl/clessidra/clessidra-manual.pdf)
- [Faceplate (PNG)](https://github.com/francesco-di-maggio/clessidra/blob/main/faceplate/clessidra-faceplate.png)
- [Website & Live Playable Demo](https://francescodimaggio.nl/clessidra/)
- [Feedback Form](https://francescodimaggio.nl/clessidra/feedback/)

### Video

- https://youtu.be/RqA2F2Bw7CE
- [YouTube Playlist](https://www.youtube.com/playlist?list=PLet_6OMIyPXI)

### Discord post

- [Discord Thread](https://discord.com/channels/802197755442626590/1572267883789033653)

### Archived Files in [`clessidra/`](./clessidra/)

- [`clessidra.bin`](./clessidra/clessidra.bin)
- [`README.md`](./clessidra/README.md)
- [`clessidra-manual.pdf`](./clessidra/clessidra-manual.pdf)
- [`clessidra-faceplate.png`](./clessidra/clessidra-faceplate.png)
- [`clessidra-faceplate.pdf`](./clessidra/clessidra-faceplate.pdf)
- [`clessidra-faceplate-print.pdf`](./clessidra/clessidra-faceplate-print.pdf)
- [`clessidra-faceplate.svg`](./clessidra/clessidra-faceplate.svg)
- [`touch.jpeg`](./clessidra/touch.jpeg)

---

## TouchBends - Vincent Maurer

### Description

TouchBends is a virtual circuit bending laboratory for the Synthux Touch 2 platform, running on the Electro-Smith Daisy Seed.

It is a lo-fi delay that can be bent with your fingers from chorus to glitchy looper and nasty distortion, everything is possible. Bridge the touch contacts with your fingers to short, starve, and corrupt the audio circuit. It can be played on its own or with audio feeding the delay line.

*This is a beta and I’m looking forward to your feedback and hearing what you do with it!*

### Firmware

- [Direct Download (`touchbends.bin`)](https://github.com/vincentltm/TouchBends/releases/latest/download/touchbends.bin)
- [All Releases](https://github.com/vincentltm/TouchBends/releases)
- [GitHub Repository](https://github.com/vincentltm/TouchBends/) *(License: MIT)*

### Manual / Faceplate / Website

- [GitHub (Manual & Latest Releases)](https://github.com/vincentltm/TouchBends/)
- [Faceplate (SVG)](https://github.com/vincentltm/TouchBends/blob/beta/manual/touchbends_faceplate.svg)
- [Layout Diagram (JPG)](https://github.com/vincentltm/TouchBends/blob/beta/manual/touchbends_layout.jpg)
- [Technical Reference](https://github.com/vincentltm/TouchBends/blob/beta/manual/technical_reference.md)
- [TouchBends Beta (Notion)](https://app.notion.com/p/TouchBends-Beta-424bbbef225a8060bba0deeb7d7f6d80?pvs=21)

<details>
<summary>Inline Manual & Controls (from Notion / README)</summary>

#### Controls
**Knobs**
- **AMP:** Input volume and drive
- **FLT:** Low pass / high pass filter cutoff
- **MIX:** Dry / wet balance
- **CLK:** Delay sample rate / speed
- **DLY:** Delay line length
- **FBK:** Feedback (center = off, CCW = mono, CW = ping-pong)

**Faders**
- **OSC:** Probe oscillator pitch (from LFO to audio rate)
- **VCC:** Circuit voltage. Slide down to starve the virtual battery

**Switches**
- **Waveform (Left):** Down = Stepped Random / Center = Saw / Up = Sine
- **Hold (Right):** Up = Freeze (lock delay buffer) / Center = Live (release latch or freeze) / Down = Latch

#### How to Bend
Bridge two or more pads with your fingers or conductive objects like coins. The firmer you press, the lower the contact resistance and the stronger the connection.

Every pad corresponds to an exposed part of the circuit. All connections will do something: you can modulate the filter or delay speed with the bending oscillator, feed the output back into the amp, or crash the circuit by grounding the voltage.

- **Top Logo Pads (IN & OUT):** Expose the audio input and output nodes. The IN pad also doubles as an acoustic contact mic (tap, rub, or scrape it with your fingernails!). Bridging IN + OUT creates direct no-input feedback loops.
- **RST (Reset Pad):** Exposes the memory reset bus. Bridging RST + GND instantly flushes the delay memory.

#### The Power Rail & Oscillator
- **VCC (Right Fader):** Circuit voltage. Slide it down to starve the virtual battery. The preamp will saturate faster, repeats will get crunchy and start skipping, and at the bottom the circuit browns out. All bends pull from this same power rail: the more pads you touch, the more the voltage sags!
- **OSC (Left Fader & Switch A):** A bending oscillator that sweeps from slow pulses up to audio rate. Switch A picks Sine (up), Saw (center), or Stepped Random (down). It is silent until you bend it into the circuit.

#### Exploring the Bends
Try these in order to get a feel for the instrument:

1. **The Bending Oscillator**
   - Bridge **OSC + AMP** to hear the oscillator through the preamp.
   - Move the **OSC** fader to sweep pitch from slow clicks to high tones.
   - Flip **Switch A** to compare Sine, Saw, and Stepped Random.
   - Turn up **AMP** to overdrive it into warm saturation or harsh distortion.
2. **Shaping with the Filter**
   - **OSC + FLT:** Modulates the filter cutoff with the oscillator for vocal, buzzing tones.
   - **OSC + AMP + FLT (Switch A Down):** Put the oscillator in Stepped Random and turn the OSC fader down low. This pings the resonant filter in generative melodic sequences like a modular sample and hold.
3. **Modulating Delay**
   - **OSC + CLK:** Modulates delay clock for pitch vibrato, chorus, and FM sidebands.
   - **OSC + DLY:** Modulates delay time based on the oscillator waveform:
     - *Saw:* Granular scrubbing (buffer scrub at low speeds, grain clouds at high speeds).
     - *Sine:* Smooth back-and-forth delay time sweep.
     - *Stepped Random:* Rhythmic stutter and random tap jumps.
4. **Bending External Audio & Delay**
   Plug in a synth or drum machine (or tap the IN pad), set MIX to taste, and turn up DLY and FBK:
   - **CLK + GND:** Pulls the clock to ground. Decelerates delay repeats into crunchy lo-fi grit; release to snap back to tempo.
   - **CLK + DLY:** Chops the delay line with the clock into rhythmic stutters.
   - **DLY + VCC:** Connects the delay to high voltage for an octave-up shimmer. Press firmly to scatter memory repeats.
   - **DLY + FBK:** Glitches the buffer into runaway feedback and micro-loops.
   - **DLY + GND:** Corrupts delay memory into bitcrush and address skips.
   - **IN + OUT:** Direct no-input feedback loop. Sculpt the squeal with AMP and FLT.
5. **Acoustic String Resonator**
   - Turn **DLY** down short (counter-clockwise) and turn up **FBK**. Tap the **IN** pad or send in drums to turn the delay into a plucked acoustic string. Modulate the pitch with **OSC + CLK**!
6. **Reverse & Reset**
   - **CLK + RST:** Reverses delay playback backward through memory while writes are frozen.
   - **RST + GND:** Instantly flushes the delay buffer clean.

You can bend as many pads together as your hands can reach, circuit bending is all about exploration. Try unexpected combinations, play with the knobs, oscillator waveforms, and feedback (just watch out, it might get a little loud!).

</details>

### Video

- https://www.youtube.com/watch?v=HYf-jqImdlk

### Discord post

- [Discord Thread](https://discord.com/channels/802197755442626590/1578088497040982116)

### Archived Files in [`touchbends/`](./touchbends/)

- [`touchbends.bin`](./touchbends/touchbends.bin)
- [`touchbends.hex`](./touchbends/touchbends.hex)
- [`README.md`](./touchbends/README.md)
- [`technical_reference.md`](./touchbends/technical_reference.md)
- [`touchbends_layout.jpg`](./touchbends/touchbends_layout.jpg)
- [`touchbends_faceplate.svg`](./touchbends/touchbends_faceplate.svg)

---

## Lapses - Ben Hoang

### Description

A (weird) polyphonic drone synthesizer with a set of constraints that are meant to be broken.

### Firmware

- [Direct Download (`lapses.bin`)](https://github.com/Oran2009/lapses/releases/latest/download/lapses.bin)
- [All Releases](https://github.com/Oran2009/lapses/releases)
- [GitHub Repository](https://github.com/Oran2009/lapses) *(License: MIT)*

### Manual / Faceplate / Website

- [Manual / Panel Layout (`manual.png` on GitHub)](https://github.com/Oran2009/lapses/blob/main/manual.png)
- [`lapses-manual.pdf` (Archived in Repo)](./lapses/lapses-manual.pdf)

### Video

- https://www.youtube.com/watch?v=dmhZW_1tfH4

### Discord post

- [Discord Thread](https://discord.com/channels/802197755442626590/1578493417737031791)

### Archived Files in [`lapses/`](./lapses/)

- [`lapses.bin`](./lapses/lapses.bin)
- [`README.md`](./lapses/README.md)
- [`manual.png`](./lapses/manual.png)
- [`lapses-manual.pdf`](./lapses/lapses-manual.pdf)

---

## Nuut - Daniela Bevilacqua (Elaviolet)

### Description

Experimental polyphonic generative synthesizer inspired by celestial harmony, planetary motion and astrological aspects. It also features a visual web extension—connected via MIDI or playable directly in the browser—to watch planetary motions and astrological aspects unfold in real time while playing.

### Firmware

- [Direct Download (`nuut.bin`)](https://github.com/elaviolet/nuut/releases/latest/download/nuut.bin) *(Note: requires Daisy QSPI bootloader — see manual/README)*
- [All Releases](https://github.com/elaviolet/nuut/releases)
- [GitHub Repository](https://github.com/elaviolet/nuut) *(License: MIT)*

### Manual / Faceplate / Website

- [Manual (PDF)](https://ametistawaves.com/nuut/Nuut-Manual-v0.2.pdf)
- [Website & Live Playable Demo](https://ametistawaves.com/nuut)

### Video

- https://www.youtube.com/watch?v=MZNOIBfPbqk

### Discord post

- [Discord Thread](https://discord.com/channels/802197755442626590/1576351002469072906)

### Archived Files in [`nuut/`](./nuut/)

- [`nuut.bin`](./nuut/nuut.bin)
- [`README.md`](./nuut/README.md)
- [`Nuut-Manual-v0.2.pdf`](./nuut/Nuut-Manual-v0.2.pdf)
- [`touch_nuut.png`](./nuut/touch_nuut.png)
- [`nuut-web1.png`](./nuut/nuut-web1.png)
- [`nuut-web2.png`](./nuut/nuut-web2.png)

---

## Glór na Sí: Voice of the Mound - Joe Holland (SquareWave Studio)

### Description

Glór na Sí is a Simple Touch instrument inspired by the passage and chamber at Newgrange. I wanted to hear what an imagined ceremony might sound like from outside the mound, then walk towards it. You can layer voices, frame drum and sounds like stone taps and claps in separate loops. One fader places each sound; the other moves you through the space as you listen.

### Firmware

- [Direct Download (`GlorNaSi-v08-percussion-motion-build33.bin`)](https://github.com/squarewave-studio/glor-na-si/releases/download/v0.8.0/GlorNaSi-v08-percussion-motion-build33.bin)
- [All Releases](https://github.com/squarewave-studio/glor-na-si/releases)
- [GitHub Repository](https://github.com/squarewave-studio/glor-na-si) *(License: MIT)*

### Manual / Faceplate / Website

- [Quick Manual (PDF)](https://squarewave-studio.github.io/glor-na-si/Glor-na-Si-Quick-Manual.pdf)
- [Browser Demo & Guided Tour](https://squarewave-studio.github.io/glor-na-si/)
- Early concept UI designs: [`glor-na-si-concept-dark.jpg`](./glor-na-si/glor-na-si-concept-dark.jpg) (Dark theme, Newgrange Section view) & [`glor-na-si-concept-light.jpg`](./glor-na-si/glor-na-si-concept-light.jpg) (Light theme, Newgrange Plan view)

### Video

- https://youtu.be/-YOGiZ0BaS8

### Discord post

- [Discord Thread](https://discord.com/channels/802197755442626590/1571976251239964712)

### Archived Files in [`glor-na-si/`](./glor-na-si/)

- [`GlorNaSi-v08-percussion-motion-build33.bin`](./glor-na-si/GlorNaSi-v08-percussion-motion-build33.bin)
- [`README.md`](./glor-na-si/README.md)
- [`MANUAL.md`](./glor-na-si/MANUAL.md)
- [`Glor-na-Si-Quick-Manual.pdf`](./glor-na-si/Glor-na-Si-Quick-Manual.pdf)
- [`glor-na-si-concept-dark.jpg`](./glor-na-si/glor-na-si-concept-dark.jpg)
- [`glor-na-si-concept-light.jpg`](./glor-na-si/glor-na-si-concept-light.jpg)

---

## TouchTape - Mykyta Loginov

### Description

A little looper full of tape textures and noises.

Touch Tape is a digital looper device that aims to give your music loops a distinct vintage tape character. It also behaves as a little tape machine from the past. It is inspired by the techniques and tricks that were possible with the old tape machines and the absolutely stunning "The Disintegration Loops" by William Basinski.

### Firmware

- [Direct Download (`touch_tape_v0.9.4.bin`)](https://github.com/NikitaLoginov/touch_tape/releases/download/v0.9.4/touch_tape_v0.9.4.bin)
- [All Releases](https://github.com/NikitaLoginov/touch_tape/releases)
- [GitHub Repository](https://github.com/NikitaLoginov/touch_tape) *(License: MIT)*

### Manual / Faceplate / Website

- [GitHub README (Manual & Controls)](https://github.com/NikitaLoginov/touch_tape#readme)
- [`touchtape_notion.md` (Archived in Repo)](./touchtape/touchtape_notion.md)
- [Touch Tape (Original Notion Page)](https://app.notion.com/p/Touch-Tape-416bbbef225a8098bf85cc503387424c?pvs=21)

<details>
<summary>Inline Manual & Controls (from Notion / README)</summary>

#### Knobs
| Knob | Function |
| --- | --- |
| **S30** | Tilt EQ on the device output: left darker, middle flat, right brighter. |
| **S31** | Battery: all the way left - dead, middle fresh, max over-voltage. Sets tape speed and pitch, and wow and flutter get stronger as the battery weakens. |
| **S32** | Overdub aging per loop. The strength scales with the tape type (S34). At 0 (all the way to the left), overdub passes are clean copies. |
| **S33** | Loop Xfade, 10 ms to 2 s. Useful to avoid clicks and pop at the start/end of the loop. |
| **S34** | Tape type/quality: reel-to-reel (leftmost) to dictaphone (rightmost). |
| **S35** | Drive: left 0.5×, middle 1× (the tape's own amount), right up to 4×. Right of middle it also adds the head bump (up to +9 dB low resonance). |

**P01 + S35** *(hold P01 and turn S35; the knob only takes over once it passes the current value)*:
- **Bottom switch up or center:** output volume, from mute through unity to +6 dB.
- **Bottom switch down:** mix between the device output (left) and the dry input (right).

#### Faders
| Fader | Function |
| --- | --- |
| **Left (S36)** | Loop start within the recording. |
| **Right (S37)** | Loop length on an exponential curve, from 100 ms up to everything after the start. |

#### Switches
| Switch | Up | Center | Down |
| --- | --- | --- | --- |
| **Top (S09-10): play mode** | Forward | Ping-Pong | Backward |
| **Bottom (S07-08): overdub mode** | Aging + −1 dB per pass on old layers | Aging only | Aging only, and P01 + S35 becomes the mix |

#### Pads
| Pad | Function |
| --- | --- |
| **P03** | Play / stop, toggles. |
| **P10** | Record start / stop, toggles. Starting a recording ends any overdub, and recording stops by itself at 30 s. |
| **P11** | Overdub start / stop, toggles. It only works once something is recorded and while not recording, and it writes only while the tape plays. |
| **P01** | Hold for the S35 volume or mix job. |
| **P09** | Hold to touch the tape (pressure = amount) |
| **P08** | Window shock (damaged tape) (pressure = amount) |
| **P07** | Beat repeat (pressure = amount) |
| **P06** | Glitch (pressure = amount) |
| **P05** | Phaser (pressure = amount) |
| **P02** | Crush (pressure = amount) |
| **Others** | Reserved for firmware updates. |

**LED:** on while recording or overdubbing.

#### How to play it
At the core of it it’s a looper, so you’ll need to have something to record into it and then twist some knobs and see what happens.
There is a little trick that I particularly enjoy — your loops will degrade a little bit with each overdub. If you put the bottom switch into the middle position and hit the overdub toggle, the loop will degrade on its own without becoming quieter as it plays — you can control this process with two knobs S32 and S34.
If you don’t want to record anything and just play with effects — press overdub (P11) when nothing is recorded.

</details>

### Video

- https://www.youtube.com/watch?v=c0tNPKdhc3A

### Discord post

- [Discord Thread](https://discord.com/channels/802197755442626590/1575535209711935588)

### Archived Files in [`touchtape/`](./touchtape/)

- [`touch_tape_v0.9.4.bin`](./touchtape/touch_tape_v0.9.4.bin)
- [`README.md`](./touchtape/README.md)
- [`touch.jpeg`](./touchtape/touch.jpeg)
- [`touchtape_notion.md`](./touchtape/touchtape_notion.md)
- [`image.png`](./touchtape/image.png)

---

## Ceres - Chris Ades - Volt Arcana

### Description

Ceres is a polytrillic synthesizer where you summon alternating tones that morph into extraterrestrial soundscapes. Inspired by a mysterious 1989 audio tape recorded during a crop circle investigation (Operation White Crow) at Cheesefoot Head in England, Ceres can emulate the described recording and can ascend into chaotic, exploratory, and alien-like dimensions.

### Firmware

- [Direct Download (`Ceres.bin`)](https://github.com/chrisades/Ceres/releases/latest/download/Ceres.bin)
- [All Releases](https://github.com/chrisades/Ceres/releases)
- [GitHub Repository](https://github.com/chrisades/Ceres) *(License: GPL-3.0)*

### Manual / Faceplate / Website

- [GitHub (Controls & Documentation)](https://github.com/chrisades/Ceres)
- Faceplate coming soon...

### Video

- https://www.youtube.com/watch?v=DTg8Pl2peVQ

### Discord post

- [Discord Thread](https://discord.com/channels/802197755442626590/1579610430794629120)

### Archived Files in [`ceres/`](./ceres/)

- [`Ceres.bin`](./ceres/Ceres.bin)
- [`README.md`](./ceres/README.md)
- [`touch.jpeg`](./ceres/touch.jpeg)

---

## Touch PING - Hudson Kwantes

### Description

A filter bank designed for experimental percussion, polymetric rhythms and spectral processing. Seven resonant filter voices are pinged by an internal sequencer, by the voice pads, or gated against external audio.

### Firmware

- [Direct Download (`touchping.bin`)](https://github.com/hudsonkwantes/TouchPing/releases/latest/download/touchping.bin)
- [All Releases](https://github.com/hudsonkwantes/TouchPing/releases)
- [GitHub Repository](https://github.com/hudsonkwantes/TouchPing) *(License: MIT)*

### Manual / Faceplate / Website

- [GitHub README (Controls)](https://github.com/hudsonkwantes/TouchPing#readme)
- [`TOUCH_PING_MANUAL.pdf` (Archived in Repo — includes Faceplate & Controls Manual)](./touch-ping/TOUCH_PING_MANUAL.pdf)

### Video

- https://youtu.be/0TXS0SkmjlY

### Discord post

- [Discord Thread](https://discord.com/channels/802197755442626590/1579557101456461924)

### Archived Files in [`touch-ping/`](./touch-ping/)

- [`touchping.bin`](./touch-ping/touchping.bin)
- [`README.md`](./touch-ping/README.md)
- [`TOUCH_PING_MANUAL.pdf`](./touch-ping/TOUCH_PING_MANUAL.pdf)
