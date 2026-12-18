---
title: Concatenator vs. gitingest
description: Comparing local-first bidirectional bundling with instant public GitHub URL digest generation.
---

**gitingest** excels at one job: replacing `github.com` with a digest URL and getting a readable prompt dump of a public repository in seconds without cloning anything. **Concatenator** is built for the opposite scenario—working iteratively on **local, private repositories** and safely round-tripping edits back to disk.

## TL;DR — When to Choose Which

* **Choose gitingest if:** You want to inspect an unfamiliar **public GitHub repo** instantly in a browser without cloning it locally, or you already live in a Python toolchain and only need one-way text digests.
* **Choose Concatenator if:** Your code is **private or local-only**, you need **bidirectional extraction** with VFS sandboxing, or you prefer a client-side Browser Workbench and Node 22 / standalone SEA binaries.

## Capability Matrix

| Dimension | Concatenator (`@kolla-labs/concatenator`) | gitingest |
| :--- | :--- | :--- |
| **Primary input** | Local files & directories | Public Git URLs (plus local CLI mode) |
| **Directionality** | Bidirectional (pack + validate + extract) | One-way digest |
| **Hosted web execution** | Client-side Browser Mode (no backend source upload) | Hosted web service fetches repos server-side |
| **Write-back safety** | Pre-Matter headers, hash checks, VFS path jailing | N/A |
| **Runtime** | Node 22 CLI, signed SEA binaries, web UI | Python CLI/package & web app |

## Complementary Workflow

Many developers reasonably use **both**:

1. Use **gitingest** when researching a public open-source library you have not cloned yet.
2. Use **Concatenator** on your own private app when you are actively editing, prompting an LLM, validating, and extracting changes back with `extract`.

## Honest Tradeoffs

Concatenator intentionally does not fetch remote GitHub URLs on a server—because its core architecture avoids backend repository processing. For public URL browsing without cloning, gitingest is simply faster.

## Try It in 30 Seconds

Open the client-side [Browser Workbench](https://concatenator.kolla-engineering-labs.dev) or run:

```bash
npx @kolla-labs/concatenator concat -o context.txt ./src
```
