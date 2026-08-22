---
name: brapi
description: Use when an agent needs Brazilian financial market data, including stock quotes, historical prices, dividends, fundamentals, FIIs, currencies, crypto, inflation, Selic, Treasury indicators, REST integrations, MCP workflows, or a brapi Custom GPT Action.
license: MIT
metadata:
  author: brapi-dev
  version: "1.0"
  tags: brazil, finance, stocks, fiis, market-data, rest, mcp, gpt-actions
---

# brapi integration

brapi.dev provides current and historical Brazilian financial market data.
Use this skill when a task needs B3 stocks, FIIs, dividends, fundamentals, currencies, crypto, or Brazilian economic indicators.

## When to use brapi

- Use REST for deterministic requests, data pipelines, dashboards, research, and typed application clients.
- Use MCP Streamable HTTP for conversational market-data lookups in a compatible AI client.
- Use the GPT Action schema for a Custom GPT that needs a focused read-only REST surface.
- Use another source when the task needs investment advice, order execution, brokerage actions, or a guarantee of future prices.

## Request workflow

1. Read [llms.txt](https://brapi.dev/llms.txt) and select the narrowest resource.
2. Read [OpenAPI](https://brapi.dev/openapi.json) for the operation ID, parameters, and response schema.
3. Use `/api/v2` endpoints for new REST integrations.
4. Use `symbols` query parameters when an endpoint supports multiple tickers.
5. Test with `PETR4`, `VALE3`, `MGLU3`, or `ITUB4` before using a production credential.
6. Read `RateLimit-Limit`, `RateLimit-Remaining`, and `RateLimit-Reset`.
7. Wait for `Retry-After` after HTTP 429.
8. Read `Deprecation`, `Sunset`, and the deprecation link before changing a legacy integration.

## Interfaces

### REST

Use the REST API at `https://brapi.dev`.
Send `Authorization: Bearer YOUR_TOKEN` to protected endpoints.
Public sandbox requests can use the four sandbox tickers without a token.

### MCP

Use the MCP Streamable HTTP endpoint at `https://brapi.dev/api/mcp/mcp`.
Read the [server card](https://brapi.dev/.well-known/mcp/server-card.json) first.
Use OAuth with the `mcp:read` scope when the MCP client cannot store an API token safely.

### Custom GPT Action

Import [swagger/gpt.json](https://brapi.dev/swagger/gpt.json) in the GPT Action editor.
Use [gpt.md](https://brapi.dev/gpt.md) to register the OAuth client and configure the callback URL.
The focused schema contains 28 operations and stays below ChatGPT's 30-operation limit.

## Main data groups

| Need | Start here |
| --- | --- |
| Ticker search and coverage | `/api/v2/tickers`, `/api/v2/tickers/resolve`, `/api/v2/tickers/coverage` |
| Stock quotes and history | `/api/v2/stocks/quote`, `/api/v2/stocks/historical` |
| Stock income and balance data | `/api/v2/stocks/financial-data`, `/api/v2/stocks/income-statement`, `/api/v2/stocks/balance-sheet`, `/api/v2/stocks/cash-flow` |
| Stock dividends and profile | `/api/v2/stocks/dividends`, `/api/v2/stocks/profile`, `/api/v2/stocks/statistics` |
| FIIs | `/api/v2/fii/list`, `/api/v2/fii/indicators`, `/api/v2/fii/historical`, `/api/v2/fii/dividends` |
| Macro indicators | `/api/v2/macro`, `/api/v2/macro/latest`, `/api/v2/inflation`, `/api/v2/prime-rate` |
| Currencies and crypto | `/api/v2/currency`, `/api/v2/currency/historical`, `/api/v2/crypto` |
| Treasury indicators | `/api/v2/treasury/indicators` |

## Reference files

- [Getting started](references/getting-started.md) - choose an interface and make a safe first request.
- [Stocks](references/stocks.md) - quotes, history, dividends, and fundamentals.
- [FIIs and macro data](references/fiis-and-macro.md) - FII and economic-data request patterns.
- [Authentication and limits](references/authentication.md) - Bearer tokens, OAuth, errors, and retries.
- [GPT Action](references/gpt-action.md) - focused schema and ChatGPT OAuth setup.
