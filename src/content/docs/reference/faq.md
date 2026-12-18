---
title: FAQ
description: Direct engineering answers about privacy, sandboxing, round-trip limits, standalone binaries, and open-core pricing.
---

Straight answers to the questions skeptical developers ask before pointing a tool at private code.

## Privacy & Network Behavior

### Does Concatenator upload my code anywhere?
No. Both the Node 22 CLI / standalone SEA binaries and the hosted [Browser Workbench](https://concatenator.kolla-engineering-labs.dev) process files locally on your device. There is no server-side bundling API receiving your repository contents. You can verify Browser Mode yourself in browser DevTools → Network while loading a folder.

### If it's zero-cloud, why is it called "zero-cloud" when I still paste into ChatGPT or Claude?
Zero-cloud refers to the **tooling layer**: Concatenator does not introduce an extra SaaS middleman, telemetry upload, or cloud indexing server between your disk and the LLM provider you already chose and approved.

## Safety & Extraction

### What stops an LLM hallucination or prompt injection from overwriting `../` files?
During `extract`, every destination path is resolved and checked against the output root directory inside Concatenator's VFS sandbox before writes happen. Traversal attempts (`../`) and escaping absolute paths are rejected. We still recommend extracting into a staging directory (`-o ./restored`) and reviewing a diff before copying over your working branch.

### What happens when a source file contains triple backticks or fake file headers?
`concat` neutralizes colliding delimiters and wraps files with Pre-Matter headers. `extract` reverses that escaping only inside verified file payloads, keeping Markdown docs, code snippets, and config files intact.

### What does `validate --verbose` actually catch?
It checks structural framing and integrity metadata on generated or LLM-returned bundle files, and can also run a pre-flight dry run against source directories before packing.

## Binaries & Local UI

### Why does Concatenator have both `ui` and `start` commands?
Both launch the local Workbench UI. `start` adds a macOS security check before startup, making it the safer default on macOS hosts.

### How do I verify a standalone SEA binary wasn't tampered with?
Standalone releases publish Ed25519-signed `SHA256SUMS.asc` manifests (`Christopher Vrooman (Lead Architect) <christopher@kolla-engineering-labs.dev>`). Run `concatenator verify ./concatenator` to cryptographically check the binary.

## Licensing & Roadmap

### Will `v1.x` stay free?
Yes. `v0.9.9` is the pre-release leading into `v1.0.0`, and `v1.x` remains free and open-source.

### Is this an enterprise compliance tool (SOC 2, DLP, TPM)?
No. Concatenator is built for solo founders, 2–5 person dev shops, and SMBs who want fast local workflows and zero-cloud privacy by design. Enterprise compliance tooling (SOC 2, DLP, TPM) is explicitly deferred to a potential funded-NRE `v3.0.0`.
