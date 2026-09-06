# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

## [1.0.1] - 2026-09-06

### Fixed

- Comparison grid (Permissions/Conditions/Limitations) cells were rendered as
  `aria-hidden="true"` SVG check/cross icons with no text alternative, so
  screen-reader users got no indication of Yes/No for any license — the
  grid's actual content was inaccessible. Icons now use `role="img"` with
  `aria-label="Yes"`/`"No"` so each cell announces its value.
