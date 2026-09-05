# License Picker Pro

[![CI](https://github.com/kasapdev/license-picker-pro/actions/workflows/ci.yml/badge.svg)](https://github.com/kasapdev/license-picker-pro/actions/workflows/ci.yml) [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE) ![Vanilla JS](https://img.shields.io/badge/Vanilla-JS-F7DF1E?logo=javascript&logoColor=black)

Compare 7 open-source licenses side-by-side and generate the full, correctly-templated license text — fast, private, and fully offline.

> A premium, zero-dependency license workbench. Pick from MIT, Apache-2.0, GPL-3.0, BSD-3-Clause, ISC, Unlicense, or MPL-2.0, fill in your project name, author, and year, and get the complete, standard license text — ready to copy or download as a `LICENSE` file. A factual comparison grid explains what each license permits, requires, and limits, all in your browser with nothing ever leaving your machine.

## Overview

License Picker Pro is part of the **Web Utility Suite**. It runs entirely in the browser with no build step, no frameworks, and no network calls — open `index.html` from disk and it works. A card-select row lets you switch between seven widely-used OSS licenses; a live preview renders the full, standard license text with your project name, author, and year substituted into the correct placeholders. A comparison grid below breaks down permissions, conditions, and limitations for every license at a glance.

## Features

- **7 standard licenses** — MIT, Apache-2.0, GPL-3.0, BSD-3-Clause, ISC, Unlicense, and MPL-2.0, each with the full, real license text reproduced verbatim.
- **Live preview** — switching licenses or editing Project Name / Author / Year instantly re-renders the generated text.
- **Correct placeholder substitution** per license's own convention (`[year]`, `[fullname]`, `[project]`), with sensible fallbacks when fields are left blank.
- **Comparison grid** — Permissions (commercial use, modification, distribution, private use, patent grant), Conditions (notice, state changes, source disclosure, same-license/copyleft), and Limitations (liability, warranty) for every license.
- **Copy** and **Download** (`LICENSE`, no file extension) buttons wired to the clipboard and file-save APIs.
- **Auto-persist** — your last-used license, project name, author, and year are saved to `localStorage` and restored on return.
- **Dark & light themes**, fully responsive down to 360px, accessible, and keyboard-driven.
- **Non-legal-advice disclaimer** displayed alongside the comparison grid.

## Installation

No dependencies, no build step.

```bash
git clone https://github.com/kasapdev/license-picker-pro.git
cd license-picker-pro
```

Then simply open `index.html` in any modern browser (double-click it, or `file://` it). That's it.

## Usage

1. Pick a license from the card row at the top (MIT, Apache-2.0, GPL-3.0, BSD-3-Clause, ISC, Unlicense, or MPL-2.0).
2. Fill in your **Project Name** (optional), **Author / Copyright holder**, and **Year** (defaults to the current year).
3. The **Preview** pane instantly renders the full license text with placeholders substituted.
4. Click **Copy** (<kbd>Ctrl/⌘</kbd>+<kbd>C</kbd>) to copy the text, or **Download** (<kbd>Ctrl/⌘</kbd>+<kbd>S</kbd>) to save it as a `LICENSE` file.
5. Scroll down to the **Compare licenses** grid to see permissions, conditions, and limitations across all seven licenses side-by-side.

## Keyboard Shortcuts

| Action                | Shortcut                       |
| ---------------------- | ------------------------------ |
| Copy license text      | <kbd>Ctrl/⌘</kbd> + <kbd>C</kbd> |
| Download `LICENSE`     | <kbd>Ctrl/⌘</kbd> + <kbd>S</kbd> |
| Show shortcuts help    | <kbd>?</kbd>                    |
| Close dialog            | <kbd>Esc</kbd>                  |

## Screenshots

> Screenshots coming soon.

## Roadmap

- [ ] More licenses (LGPL-3.0, AGPL-3.0, CC0-1.0, EPL-2.0)
- [ ] SPDX identifier badge/snippet generator for README files
- [ ] Side-by-side full-text diff between two licenses
- [ ] Multi-file project scaffolding (LICENSE + NOTICE + CONTRIBUTING template)

## License

MIT Licensed. Part of the [Web Utility Suite](../index.html).

---

## Part of the kasapdev Tools Suite

One of 45+ zero-dependency vanilla JS tools, all free and open source — [see the full list](https://github.com/kasapdev/kasapdev).
