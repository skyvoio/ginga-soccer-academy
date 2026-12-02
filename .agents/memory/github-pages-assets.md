---
name: GitHub Pages image assets
description: Ensure imported Replit image assets are present in GitHub Actions checkouts.
---

Replit's global ignore rules can hide files under `attached_assets` from normal Git status. They remain available to the local preview, but GitHub Actions only receives files committed to the repository; Vite then fails when an imported `@assets/...` file is missing.

**Why:** A local preview can render correctly even when its image dependencies are absent from the GitHub checkout, leaving production builds broken.

**How to apply:** Enumerate image imports from the frontend and verify each path is tracked with `git ls-files`. Force-add only the files the app imports, and prefer optimized versions when practical; do not blanket-add all uploads.
