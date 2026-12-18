---
title: Browser Workbench
description: Use Concatenator visually right in your browser with client-side processing and zero server uploads.
---

The **Browser Mode Workbench** is live at [concatenator.kolla-engineering-labs.dev](https://concatenator.kolla-engineering-labs.dev). It lets you drag in local files or folders, preview bundle structure, configure output, and extract LLM responses without installing Node.js.

## How Browser Mode Stays Local-First

The hosted site serves static frontend assets (React 19 + Tailwind CSS). File reading, bundling, validation, and extraction execute inside your browser tab—there is no backend upload endpoint that receives your source files.

You can confirm this yourself in DevTools:

1. Open the Workbench and navigate to the **Network** tab.
2. Drop a test folder into the workspace and generate a bundle.
3. Confirm no outbound request carries your file contents.

## Browser Mode vs. Local CLI / Workbench UI

| Capability | Hosted Browser Mode | Local CLI (`--ui` / `start`) |
| :--- | :--- | :--- |
| **Setup required** | None—open URL in browser | Node 22+ (`npx` / npm) or standalone SEA binary |
| **Direct filesystem write-back** | Downloads extracted files or `.zip` | Writes directly to chosen output directory or `.zip` |
| **Binary signature verification** | Not applicable | `concatenator verify` |
| **macOS security-checked launcher** | Not applicable | `concatenator start` |
| **CI/script automation** | Manual | Scriptable via `concat`, `extract`, `validate` |

## Launching the Local Workbench UI

When you want direct local filesystem integration alongside the visual UI:

```bash
# Standard launch
concatenator --ui

# Or pass a target path directly
concatenator ui ./my-project

# On macOS (runs macOS security check before launching)
concatenator start ./my-project
```

The local Workbench server binds locally and enforces scoped session locking (`.concatenator.lock`), a heartbeat watchdog, and a token-protected `POST /api/shutdown` endpoint so background processes do not linger after you close the tab.
