# brapi Skills

Official Agent Skills for [brapi.dev](https://brapi.dev), the Brazilian financial market data API.

## What this skill does

The `brapi` skill helps AI coding agents and assistants choose and use the right brapi interface:

- REST for deterministic market-data requests, dashboards, pipelines, and typed clients.
- MCP Streamable HTTP for conversational market-data workflows.
- The focused GPT Action schema for a Custom GPT with fewer than 30 operations.
- OAuth, Bearer tokens, rate limits, versioning, and safe retry behavior.
- Field definitions and response interpretation through the brapi dictionary.
- Quotes, historical prices, dividends, fundamentals, FIIs, structured funds, options, futures, Treasury Direct, currencies, crypto, and Brazilian macro data.

## Install

### Claude Code

```bash
bunx skills add brapi-dev/brapi-skills
```

### Cursor

```bash
bunx skills add brapi-dev/brapi-skills
```

### Codex

```bash
bunx skills add brapi-dev/brapi-skills
```

The skill activates when a task needs Brazilian financial market data or a brapi integration.

## Use the published skill

- [Published `SKILL.md`](https://brapi.dev/.well-known/agent-skills/brapi-market-data/SKILL.md) - the machine-readable skill file.
- [Agent Skills index](https://brapi.dev/.well-known/agent-skills/index.json) - discovery metadata and file digest.
- [Agent developer guide](https://brapi.dev/developers/llms.txt) - MCP, REST, SDK, and agent entry points.
- [Developer resources](https://brapi.dev/developers) - integration documentation and tools.

## Reference guides

- [Getting started](skills/brapi/references/getting-started.md) - choose REST, MCP, or GPT Action.
- [Endpoint map](skills/brapi/references/endpoints.md) - select the v2 endpoint for each data group.
- [Authentication](skills/brapi/references/authentication.md) - configure tokens, OAuth, and retries.

## Example prompts

```text
Get the current PETR4 quote from brapi and explain the response fields.
Build a typed client for the brapi v2 historical prices endpoint.
Choose between REST and MCP for this market-data workflow.
Configure a Custom GPT with the brapi GPT Action schema.
Add rate-limit handling and deprecation checks to this brapi integration.
```

## Official resources

- [Agent index](https://brapi.dev/llms.txt)
- [Developer resources](https://brapi.dev/developers)
- [OpenAPI contract](https://brapi.dev/openapi.json)
- [Field dictionary](https://brapi.dev/api/v2/dictionary)
- [GPT Action schema](https://brapi.dev/swagger/gpt.json)
- [GPT Action setup](https://brapi.dev/gpt.md)
- [Authentication](https://brapi.dev/auth.md)
- [MCP server card](https://brapi.dev/.well-known/mcp/server-card.json)
- [MCP transport](https://brapi.dev/api/mcp/mcp)
- [Versioning policy](https://brapi.dev/versioning.md)

## Development

Run the local Markdown checks with:

```bash
bun scripts/validate-skills.mjs
```

## License

This project uses the [MIT License](LICENSE).
