# DDEV Add-on: MCP Server Testing with Playwright

This add-on adds a dedicated Playwright service and DDEV commands to smoke-test a local MCP server endpoint from inside the DDEV network.

## Why this exists

There are maintained general Playwright add-ons for DDEV, but this package focuses on a missing workflow: repeatable MCP endpoint checks (for example `GET /health`) against local services using stable service DNS (`web`, `db`, etc.).

## Install

```bash
ddev add-on get victorstack-ai/ddev-mcp-playwright-addon
ddev restart
```

## Commands

| Command | Purpose |
| --- | --- |
| `ddev mcp-pw-smoke` | Runs the default MCP health check test. |
| `ddev mcp-pw-test [args]` | Runs Playwright tests with pass-through args. |

## Configuration

Set `MCP_BASE_URL` when your MCP server is not at the default `http://web:3100`.

```bash
MCP_BASE_URL=http://web:3500 ddev mcp-pw-smoke
```

## Files installed into `.ddev`

- `docker-compose.mcp-playwright.yaml`
- `commands/host/mcp-pw-test`
- `commands/host/mcp-pw-smoke`
- `mcp-playwright/*` (Playwright config, tests, and helper utilities)

## Local development

```bash
cd mcp-playwright
npm test
```
