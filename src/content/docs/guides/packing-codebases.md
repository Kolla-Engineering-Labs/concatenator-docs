---
title: Packing Codebases
description: How to bundle specific directories, exclude noisy build artifacts, and validate bundles before sending them to an LLM.
sidebar:
  order: 1
---

Smaller, tighter context bundles produce sharper LLM responses and consume fewer tokens. Start by targeting only the folders relevant to your task and excluding generated output.

## Basic Bundling

Bundle a single directory to a named output file:

```bash
concatenator concat -o context.txt ./src
```

Pass multiple paths when your change spans directories (such as frontend, shared types, and tests):

```bash
concatenator concat -o feature-context.txt ./src ./tests
```

## Excluding Dependencies and Build Artifacts

Use `-e` with a comma-separated list to skip heavy or noisy directories, and `-v` to inspect what gets included:

```bash
concatenator concat -v -e node_modules,dist ./my-project
```

Common folders worth excluding in most JavaScript/TypeScript repositories:

* `node_modules`
* `dist` / `build` / `.next` / `.astro`
* `coverage` / `playwright-report` / `test-results`
* `.git`

## Pre-Flight Validation

Before pasting a large bundle into a prompt window, run `validate --verbose` against either the source directory (dry run) or the generated bundle file:

```bash
# Dry-run checks on a directory
concatenator validate --verbose ./src

# Integrity check on a generated bundle
concatenator validate --verbose context.txt
```

## Practical Packing Habits

* **Keep secrets out of context:** Double-check verbose output to make sure `.env`, private keys, credentials, and local lock/database files are not bundled before sending text to a third-party LLM chat.
* **Scope per task:** Rather than dumping an entire monorepo into every chat, bundle the vertical slice related to the bug or feature you are working on.
* **Snapshot before editing:** Commit your working tree in Git (or extract into a fresh folder) before applying AI-generated round-trip edits so `git diff` gives you a clean review step.
