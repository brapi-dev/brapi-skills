# brapi authentication and limits

## REST Bearer token

Send an API token in the `Authorization` header.

```bash
curl -sS 'https://brapi.dev/api/v2/stocks/quote?symbols=PETR4' \
  -H 'Authorization: Bearer YOUR_TOKEN'
```

Do not place a token in a URL, source repository, prompt, log, or error message.

## MCP OAuth

Read these metadata documents before an MCP OAuth flow:

- `https://brapi.dev/.well-known/oauth-protected-resource/api/mcp/mcp`
- `https://brapi.dev/.well-known/oauth-authorization-server`

Register a public client at `https://brapi.dev/oauth/register`.
Use authorization code flow with PKCE S256 and the `mcp:read` scope.
Exchange the code at `https://brapi.dev/oauth/token`.

## MCP sandbox

After the MCP client completes its connection flow, test with `PETR4`, `VALE3`, `MGLU3`, or `ITUB4`.
MCP can access these sandbox tickers.
The sandbox symbol allowlist does not replace the authentication required by protected MCP tools.

## Rate limits

Read `RateLimit-Limit`, `RateLimit-Remaining`, and `RateLimit-Reset`.
After HTTP 429, wait for `Retry-After` before sending another request.
Use bounded exponential backoff for transient 5xx errors.

## Versioning

Use `/api/v2` for new integrations.
Read `Deprecation`, `Sunset`, and `Link: ...; rel="deprecation"` headers.
Follow [the versioning policy](https://brapi.dev/versioning.md) before migrating.
