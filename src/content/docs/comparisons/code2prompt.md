---
title: Concatenator vs. code2prompt
description: Comparing Concatenator's bidirectional workflow and Browser UI with code2prompt's fast Rust CLI.
---

**code2prompt** is a fast **Rust CLI** loved by terminal power users for turning directories into prompts using customizable Handlebars templates. **Concatenator** trades custom Handlebars templating for **bidirectional round-tripping**, built-in integrity validation, and an interactive visual Workbench.

## TL;DR — When to Choose Which

* **Choose code2prompt if:** You want a lightweight **Rust binary** solely for fast **one-way** prompt generation and value custom Handlebars prompt templates right on the CLI.
* **Choose Concatenator if:** You need to **validate and extract LLM edits back** to disk (or `--zip`), want **VFS sandboxing** against malformed paths, or want a **Browser Mode Workbench** alongside the CLI.

## Capability Matrix

| Dimension | Concatenator (`@kolla-labs/concatenator`) | code2prompt |
| :--- | :--- | :--- |
| **Directionality** | Bidirectional (`concat`, `validate`, `extract`) | One-way prompt generation |
| **Implementation / runtime** | Node 22 / TypeScript + standalone SEA binaries | Rust binary |
| **Templating focus** | Pre-Matter framing (Markdown, XML, plain text) | Customizable Handlebars templates |
| **Visual UI** | Client-side Browser Workbench + local `--ui` | CLI-focused |
| **Binary verification** | `concatenator verify` (Ed25519 `SHA256SUMS.asc`) | Standard release artifacts |

## Command Equivalents

| Task | code2prompt | Concatenator |
| :--- | :--- | :--- |
| Bundle source folder | Run `code2prompt` against target path | `npx @kolla-labs/concatenator concat -o context.txt ./src` |
| Exclude artifacts | Ignore/exclude options | `npx @kolla-labs/concatenator concat -v -e node_modules,dist ./my-project` |
| Extract edited files | *Manual / separate script* | `npx @kolla-labs/concatenator extract -o ./restored edited-bundle.txt` |

*(Check code2prompt's official README for current flags and feature additions.)*

## Honest Tradeoffs

Rust cold-start time is hard to beat for pure one-way traversal, and code2prompt's Handlebars templates are great if you heavily customize one-off prompt wrappers. Concatenator is built around the full pack → validate → extract cycle rather than templated one-way generation.

## Try It in 30 Seconds

```bash
npx @kolla-labs/concatenator concat -v -e node_modules,dist -o context.txt ./my-project
```

Or launch the [Browser Workbench](https://concatenator.kolla-engineering-labs.dev).
