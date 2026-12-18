---
title: Open-Core & Licensing
description: Clear boundary between v1.x open-source forever, optional v2.0.0 offline-key Pro features, and deferred v3.0.0 enterprise scope.
---

Kolla Engineering Labs builds Concatenator on a straightforward open-core model with **no cloud lock-in** and **no surprise paywalls** on core bundling or extraction.

## Release Tiers

| Version | Scope | Pricing & Licensing |
| :--- | :--- | :--- |
| **`v0.9.9` → `v1.x`** | Core CLI (`concat`, `extract`, `validate`, `verify`, `ui`, `start`), Pre-Matter round-tripping, VFS sandboxing, SEA binaries, Browser Mode Workbench | **Free & open-source forever** |
| **`v2.0.0` (Optional Pro)** | Tree-sitter AST pruning, Git-tracked team presets, deterministic patching | **Offline Ed25519 license keys:** Annual Solo Pro / Tiny Team Packs (with Perpetual Fallback) + non-renewing Sprint Passes |
| **`v3.0.0` (Deferred)** | Enterprise compliance (SOC 2, DLP, TPM) | **Explicitly deferred** — funded NRE only |

## Why Offline Ed25519 Keys?

Paid features in `v2.0.0` are designed to fit the same local-first architecture as `v1.x`:

* **No license phone-home:** Keys are cryptographically verified locally using Ed25519 signatures.
* **Perpetual fallback on annual plans:** If you stop renewing an annual Solo Pro or Tiny Team Pack, you keep permanent rights to the version you unlocked during your active term.
* **Sprint Passes for burst work:** Non-renewing passes let solo devs or small shops unlock Pro features for a focused project sprint without carrying an idle recurring subscription.

## What We Are Not Building Right Now

Concatenator is **not** positioned as an enterprise DLP, compliance-audit, or SOC 2 governance platform. Keeping scope focused on solo founders, 2–5 person shops, and SMBs keeps releases fast, auditable, and local-first.
