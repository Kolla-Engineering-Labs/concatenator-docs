---
title: Output Formats
description: Choosing between Markdown, XML, and plain text bundles for different LLM workflows.
sidebar:
  order: 3
---

Concatenator supports **Markdown**, **XML**, and **plain text** bundle representations so you can match the structure your target model handles most reliably.

## Choosing the Right Format

| Format | Best For | Tradeoffs |
| :--- | :--- | :--- |
| **Markdown** | Human readability, inspecting diffs in Git or editors, sharing snippets with teammates | Requires marker neutralization when source files contain fenced code blocks (handled automatically by Concatenator) |
| **XML** | Models trained heavily on XML-delimited context blocks (common in Claude and structured-prompt workflows) | Slightly more token overhead from opening/closing tags; less pleasant for manual skimming |
| **Plain text** | Minimal delimiter overhead, legacy tooling, simple copy-paste workflows | Less visual contrast when skimming long bundles by eye |

## Preservation During Round-Trips

Whichever format you choose, Concatenator pairs file entries with **Pre-Matter headers** and delimiter handling so nested syntax inside source code—such as Markdown documentation containing triple backticks or HTML/JSX containing angle brackets—does not break extraction when reconstructed.

> **CLI flag note:** Confirm the exact format-selection flag for your installed version with `concatenator concat --help`. In the [Browser Workbench](https://concatenator.kolla-engineering-labs.dev), you can switch formats interactively before exporting.
