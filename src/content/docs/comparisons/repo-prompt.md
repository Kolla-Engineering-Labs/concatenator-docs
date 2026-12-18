---
title: Concatenator vs. Repo Prompt
description: Comparing cross-platform CLI + browser round-tripping against a native macOS desktop context tool.
---

**Repo Prompt** is a popular native **macOS desktop app** built around interactive file selection and prompt composition. **Concatenator** focuses on being **cross-platform** (Windows, Linux, macOS), scriptable in CI/terminal workflows, and usable right in a browser with no desktop install.

## TL;DR — When to Choose Which

* **Choose Repo Prompt if:** You work exclusively on macOS and want a polished, native desktop GUI tailored specifically for interactive prompt curation on Apple hardware.
* **Choose Concatenator if:** You work on **Windows or Linux** (or mixed teams), want **CLI scriptability and `--zip` extraction**, need **standalone signed SEA binaries**, or want a **free and open-source `v1.x`** foundation with zero desktop lock-in.

## Capability Matrix

| Dimension | Concatenator (`@kolla-labs/concatenator`) | Repo Prompt |
| :--- | :--- | :--- |
| **OS support** | Cross-platform (Windows, Linux, macOS) + Browser Mode | macOS desktop |
| **Interface** | CLI + local Workbench UI (`--ui` / `start`) + Browser Workbench | Native macOS GUI |
| **Scriptability / CI** | Full subcommand CLI (`concat`, `extract`, `validate`, `verify`) | GUI-first workflow |
| **Binary verification** | Built-in `concatenator verify` (Ed25519 `SHA256SUMS.asc`) | Standard macOS distribution |
| **Open-source core** | `v1.x` open-source forever; optional offline-key Pro in `v2.0` | Closed-source desktop app (verify current licensing/pricing) |

## Honest Tradeoffs

A native macOS app can offer tighter OS-level UI polish than a web-technology Workbench. Concatenator trades native macOS chrome for cross-platform reach, terminal automation, open-source transparency in `v1.x`, and a client-side Browser Mode that runs anywhere.

## Try It in 30 Seconds

On macOS (with built-in macOS security check):

```bash
npx @kolla-labs/concatenator start ./my-project
```

Or run cross-platform in your browser at [concatenator.kolla-engineering-labs.dev](https://concatenator.kolla-engineering-labs.dev).
