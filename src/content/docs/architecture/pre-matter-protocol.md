---
title: Pre-Matter Protocol
description: How Pre-Matter headers, checksums, and reversible framing enable safe bidirectional round-tripping.
sidebar:
  order: 3
---

Most context packers optimize purely for *reading*: they glue paths and contents together in a format meant for an LLM to skim once and discard. **Pre-Matter** is Concatenator's structured framing layer designed so bundles can also be parsed *back* deterministically.

## What Pre-Matter Preserves

Each bundled artifact carries structured header metadata alongside its payload so the extractor can:

* **Identify exact relative paths** without guessing from informal prose or code comments.
* **Track integrity via content hashes**, flagging accidental truncation or corruption before you merge AI edits into your repository.
* **Reconstruct escaped delimiters cleanly** via reversible marker un-neutralization when files contain nested Markdown fences or header-like text.

## Typical Lifecycle

1. **Pack (`concat`):** Walks included files, neutralizes conflicting inner markers, computes integrity metadata, and writes the Pre-Matter header + payload.
2. **LLM Transform:** You instruct the LLM to edit the relevant files while preserving Pre-Matter framing.
3. **Validate (`validate`):** Checks bundle structure and hash expectations before touching disk.
4. **Extract (`extract`):** Validates every destination path inside the VFS sandbox, reverses marker neutralization, and writes files to your output folder or `--zip` archive.

## Why Not Just Use Git Diffs?

Unified diffs (`git apply`) work well when an LLM emits strictly accurate line numbers and hunk counts, which web-based chat models frequently miscalculate across multi-file edits. Full-file Pre-Matter blocks trade slightly higher output tokens for structural clarity—and can still be diffed cleanly with `git diff` right after extracting into a staging directory.
