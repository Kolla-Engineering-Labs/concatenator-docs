---
title: Installation
description: Run Concatenator via npx, global npm install, standalone SEA binaries, or the Browser Workbench.
---

Choose whichever distribution fits your environment. All options run the same core bundling, validation, and extraction engine locally.

## Option 1: Run on Demand with `npx` (Node 22+)

Best for trying Concatenator quickly without modifying global packages:

```bash
npx @kolla-labs/concatenator --help
```

Check your Node version first if you run into compatibility errors:

```bash
node -v   # Expects v22.x or newer
```

## Option 2: Global npm Install

If you run Concatenator daily across multiple repositories:

```bash
npm install -g @kolla-labs/concatenator
concatenator --version
```

## Option 3: Standalone SEA Binary (No Node.js Required)

Releases on [GitHub Releases](https://github.com/Kolla-Engineering-Labs/concatenator/releases) provide Node 22 **Single Executable Application (SEA)** binaries so you can run Concatenator on machines without a Node runtime installed.

Each release publishes cryptographic checksums signed with Ed25519 (Curve 25519) in `SHA256SUMS.asc`. Verify your downloaded binary directly with Concatenator itself:

```bash
concatenator verify ./concatenator
```

On macOS, launch the visual Workbench using `start` to run built-in macOS security checks:

```bash
concatenator start ./my-project
```

## Option 4: Browser Mode Workbench

If you cannot install CLI tools on a locked-down machine—or just want to test a quick round-trip—open [concatenator.kolla-engineering-labs.dev](https://concatenator.kolla-engineering-labs.dev).

## Checking Your Version

```bash
concatenator -V
```
