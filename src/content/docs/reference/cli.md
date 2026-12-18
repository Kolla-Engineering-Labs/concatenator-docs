---
title: CLI Reference
description: Complete top-level command and example reference for Concatenator v0.9.9.
---

Verified against `concatenator --help` (`v0.9.9`).

## Usage

```text
Usage: concatenator [options] [command]

Bundle and unbundle directories into LLM-ready concatenated files
```

## Global Options

| Flag | Description |
| :--- | :--- |
| `-V, --version` | Output the version number |
| `--ui` | Launch the web-based Workbench UI |
| `-h, --help` | Display help for command |

## Commands

| Command | Description |
| :--- | :--- |
| `ui [options] [path]` | Launch the web-based Workbench UI |
| `start [options] [path]` | Launch the Workbench UI (checked for macOS security) |
| `verify [options] [target]` | Cryptographically verify a standalone binary |
| `concat [options] <paths...>` | Bundle directories into a single LLM-ready file |
| `extract [options] <file>` | Reconstruct a project from a concatenated file |
| `validate [options] <paths...>` | Check the integrity of concatenated files or perform a pre-flight dry run on directories |
| `help [command]` | Display help for command |

## Verified Examples

```bash
# Launch the local Workbench UI
concatenator --ui

# Bundle a source directory into a single file
concatenator concat -o context.txt ./src

# Verbose pack while excluding build/dependency folders
concatenator concat -v -e node_modules,dist ./my-project

# Reconstruct edited files into an output directory
concatenator extract -o ./restored bundle.txt

# Reconstruct edited files directly into a zip archive
concatenator extract --zip -o restored.zip bundle.txt

# Run verbose integrity checks or dry-run validation
concatenator validate --verbose bundle.txt
```

## Inspecting Subcommand Options

For the full flag list of any individual subcommand in your installed build:

```bash
concatenator concat --help
concatenator extract --help
concatenator validate --help
concatenator verify --help
```
