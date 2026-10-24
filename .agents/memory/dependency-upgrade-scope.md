---
name: Dependency upgrade scope
description: Why security maintenance retains Tailwind 3 and overrides its selector parser.
---

Keep the existing Tailwind major version during dependency-only security maintenance, using a targeted patched selector-parser override where necessary.

**Why:** Even the current typography plugin pins an affected selector-parser release, and Tailwind 3 requests the affected major. Moving the entire styling stack to Tailwind 4 would introduce unrelated migration risk. The patched parser's existing API works with the current CSS build.

**How to apply:** Reassess the override when updating Tailwind or typography. Remove it once their supported dependency ranges resolve to patched versions without it; verify the production CSS build and public page after any change.

Committed npm lockfiles must use publicly reachable tarball URLs while retaining package integrity hashes.

**Why:** Local package-management operations can record Replit-only registry hosts. Local installs then work while GitHub-hosted Pages builds cannot resolve the same lockfile.

**How to apply:** After dependency changes, check lockfile portability and exercise a clean-cache install plus the frontend build outside the working dependency directory. This changes download locations, not package versions or security checks.
