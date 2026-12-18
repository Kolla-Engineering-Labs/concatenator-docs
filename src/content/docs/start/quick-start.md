---
title: Quick Start
description: Pack a codebase, validate the bundle, prompt an LLM, and extract edits back safely in under two minutes.
---

You can run Concatenator either directly from your terminal (Node 22+) or with zero installation in the [Browser Workbench](https://concatenator.kolla-engineering-labs.dev).

## 1. Pack a Directory

Run `concat` against any local folder, excluding generated directories with `-e`:

```bash
npx @kolla-labs/concatenator concat -v -e node_modules,dist -o context.txt ./my-project
```

For a minimal bundle targeting just your source folder:

```bash
npx @kolla-labs/concatenator concat -o context.txt ./src
```

## 2. Run a Pre-Flight Check (Optional)

Verify a generated bundle—or dry-run a directory before packing—using `validate`:

```bash
npx @kolla-labs/concatenator validate --verbose context.txt
```

## 3. Prompt Your LLM

Attach or paste `context.txt` into your LLM chat and append instructions asking it to preserve the Pre-Matter headers and file delimiters in its response:

```text
Review the attached Concatenator bundle and implement <your change>.
Return ONLY the modified files (or full updated bundle) using the exact
same Pre-Matter headers, delimiters, and marker escaping so the output
can be extracted back with `concatenator extract`.
```

Save the LLM's output locally as `edited-bundle.txt`.

## 4. Extract Edits Safely

Write the reconstructed files into an isolated directory first so you can diff them before overwriting your working branch:

```bash
npx @kolla-labs/concatenator extract -o ./restored edited-bundle.txt
```

Prefer to inspect a self-contained archive instead of loose files? Add `--zip`:

```bash
npx @kolla-labs/concatenator extract --zip -o restored.zip edited-bundle.txt
```

## 5. Prefer a Visual Interface?

Launch the local Workbench UI directly from the CLI:

```bash
npx @kolla-labs/concatenator --ui
```

Or open the hosted client-side [Browser Workbench](https://concatenator.kolla-engineering-labs.dev) without installing anything.

## Next Steps

* Review [Bidirectional Extraction](/guides/bidirectional-extraction/) for safe diff-and-merge habits.
* Read [VFS Sandboxing](/architecture/vfs-sandboxing/) to see how extraction paths are constrained.
* Check the [CLI Reference](/reference/cli/) for all top-level commands.
