---
title: Why Concatenator?
description: Why one-way context packing breaks down during iterative AI coding—and how bidirectional extraction fixes the loop.
---

One-way context packers solved the first half of working with web-based LLMs: bundling dozens of source files into a single Markdown, XML, or plain text file so you can paste your project into ChatGPT, Claude, or Gemini without configuring an API agent. Tools like **Repomix**, **gitingest**, and **code2prompt** popularized that workflow and made packing fast.

The friction shows up on the return trip.

## The Hidden Cost of One-Way Bundles

Once an LLM returns modifications across five or ten files, a one-way tool leaves you doing manual recovery:

1. **Copy-paste drift:** You bounce between browser tabs and your editor pasting snippets one file at a time, accidentally missing imports or dropping lines.
2. **Broken Markdown delimiters:** If a source file itself contains triple backticks or file-header patterns, naive regex splitters corrupt the output.
3. **Unchecked write targets:** Asking an ad-hoc script to unpack LLM output directly onto disk exposes your working tree to malformed paths or unintended `../` directory traversal.
4. **Cloud upload concerns:** Web-based packers that fetch or process repositories server-side are a non-starter for private client codebases.

## Concatenator's Approach

Concatenator treats bundling and unbundling as a **single reversible protocol**:

* **Pre-Matter headers and marker neutralization** preserve nested syntax and file boundaries across a full LLM round-trip.
* **Hash verification and `validate`** let you inspect bundle integrity before writing anything to disk.
* **VFS sandboxing** jails extracted paths inside your target directory so malformed or malicious paths cannot escape.
* **Zero-Cloud execution** keeps the CLI, standalone SEA binaries, and Browser Mode Workbench local to your device.

## When Another Tool Makes More Sense

Concatenator is built for solo founders, 2–5 person dev shops, and SMBs working on private codebases who want safe round-tripping without heavy IDE agents. If you only need to scrape a **public GitHub URL** in two seconds, **gitingest** is faster for that job. If you want a **one-way packer** with a built-in MCP workflow, **Repomix** is already strong there.

See the [Comparisons Overview](/comparisons/overview/) for an honest breakdown.
