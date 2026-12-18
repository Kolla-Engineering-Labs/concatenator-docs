---
title: Bidirectional Extraction
description: Safely reconstruct LLM-modified files back to disk or a zip archive with validation and clean Git diffs.
sidebar:
  order: 2
---

Concatenator's defining feature is **round-tripping**: packing files out to an LLM, then reconstructing the updated files back onto disk without fragile manual copy-pasting.

## Standard Round-Trip Workflow

```bash
# 1. Generate your baseline bundle
concatenator concat -v -e node_modules,dist -o context.txt ./my-project

# 2. Prompt your LLM and save its returned bundle as edited-bundle.txt

# 3. Validate the returned bundle before writing files
concatenator validate --verbose edited-bundle.txt

# 4. Extract into a clean staging directory (safer than overwriting live files)
concatenator extract -o ./restored edited-bundle.txt
```

## Extract to a Zip Archive

When you want to archive a snapshot, share reconstructed changes with a teammate, or review files before unpacking:

```bash
concatenator extract --zip -o restored.zip edited-bundle.txt
```

## Reviewing Changes Safely

Treat LLM output as an untrusted patch until reviewed:

1. **Extract to `./restored` instead of straight over `./src`**, then compare with `diff -ru ./src ./restored` or your IDE's folder diff tool.
2. **Watch for truncated files:** LLMs occasionally truncate long files with comments like `// ... rest of code unchanged`. Running `validate` catches structural/hash mismatches early; checking `git diff` catches semantic omissions.
3. **Keep validation enabled** on bundles pasted from external chats or untrusted sources—let Concatenator's [VFS sandboxing](/architecture/vfs-sandboxing/) enforce path boundaries inside your chosen output folder.
