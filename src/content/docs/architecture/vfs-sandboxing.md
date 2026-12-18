---
title: VFS Sandboxing
description: Path-traversal jailing, marker un-neutralization, and defensive controls used during bundle extraction.
sidebar:
  order: 2
---

Extracting files from an LLM-generated bundle means treating text produced by a probabilistic model as filesystem instructions. Concatenator applies layered validation before writing reconstructed bytes to disk.

## Threat Model

Without sandboxing, an extraction script risks:

1. **Path traversal (`../` escapes):** Malformed or prompt-injected paths writing outside the target folder (for example, overwriting `~/.ssh`, `.git/hooks`, or parent project files).
2. **Absolute path injection:** Entries referencing `/etc/...` or `C:\Windows\...` instead of relative project paths.
3. **Delimiter spoofing / collisions:** Source files containing literal bundle markers (such as nested Markdown fences or mock file headers) splitting one file into two corrupted outputs.

## Controls Applied by Concatenator

* **Target Directory Jailing:** Every candidate extraction path is resolved and verified against the designated output root before writes occur. Any path attempting to escape the jail is rejected rather than normalized silently.
* **Marker Neutralization & Un-Neutralization:** During `concat`, colliding marker sequences inside file contents are escaped consistently; during `extract`, they are restored to their original literal text only inside the verified file payload.
* **Dry-Run & Integrity Verification:** `concatenator validate --verbose` lets you verify structure and hashes prior to extraction, and `extract --zip` lets you isolate output inside a single archive instead of touching live folders.
* **Cryptographic Release Verification:** Standalone SEA releases include Ed25519-signed `SHA256SUMS.asc` manifests verified through `concatenator verify`. Releases pin `SOURCE_DATE_EPOCH` during builds to support intra-OS reproducibility checks.
