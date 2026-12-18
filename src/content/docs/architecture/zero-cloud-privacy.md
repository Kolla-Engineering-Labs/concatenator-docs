---
title: Zero-Cloud Privacy
description: How Concatenator processes repositories locally across CLI, SEA binaries, and Browser Mode without backend source uploads.
sidebar:
  order: 1
---

Private codebases, client NDAs, and internal configuration files do not belong on a third-party bundler server just to create an LLM prompt. Concatenator is architected so **packaging, validation, and extraction run locally on your machine**.

## What "Zero-Cloud by Design" Means Here

* **CLI & SEA Binaries:** `concat`, `extract`, and `validate` operate strictly against local files and directories. There is no cloud compilation step and no account login required to run `v1.x`.
* **Browser Mode Workbench:** Even when accessed at [concatenator.kolla-engineering-labs.dev](https://concatenator.kolla-engineering-labs.dev), file parsing, bundling, and extraction run inside your browser using local JavaScript APIs rather than uploading files to a remote backend.
* **Local UI Server Hardening:** When running the Workbench locally (`concatenator --ui` or `concatenator start`), the local server uses:
  * Scoped session locking via `.concatenator.lock` to prevent conflicting instances
  * An instance-specific heartbeat watchdog ("dead man's switch")
  * A token-protected `POST /api/shutdown` endpoint for graceful teardown
* **Offline Licensing (v2.0.0):** When optional Pro features arrive in `v2.0.0`, license verification will use **offline Ed25519 cryptographic signatures**—no phone-home license server required.

## Scope & Honest Boundaries

Concatenator removes the **bundler** as a cloud dependency. Once you intentionally copy or attach a bundle into ChatGPT, Claude, Gemini, or another LLM provider, your data is governed by that provider's privacy terms and retention settings.

Additionally, enterprise compliance programs (SOC 2, DLP integrations, hardware TPM attestation) are explicitly **out of scope** for `v1.x` and `v2.0.0` (deferred to funded NRE in a potential `v3.0.0`). See [Open-Core & Licensing](/reference/open-core-licensing/) for details.
