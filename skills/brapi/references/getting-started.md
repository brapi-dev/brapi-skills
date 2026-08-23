# brapi getting started

## Choose the interface

Use REST when the caller needs a deterministic HTTP response.
Use MCP when an AI client needs tools and conversational access.
Use a GPT Action when a Custom GPT needs a small, read-only action schema.

## First REST request

Start with the agent index and the OpenAPI contract.

```bash
curl -sS https://brapi.dev/llms.txt
curl -sS https://brapi.dev/openapi.json
curl -sS 'https://brapi.dev/api/v2/stocks/quote?symbols=PETR4'
```

The sandbox tickers `PETR4`, `VALE3`, `MGLU3`, and `ITUB4` work without a token.
Use a small request before sending a batch request.

## Explain a response field

Use the dictionary when a field or unit is unclear.

```bash
curl -sS 'https://brapi.dev/api/v2/dictionary?search=patrimônio'
curl -sS 'https://brapi.dev/api/v2/dictionary?category=fii'
```

Keep the field type, unit, formula, and endpoint reference with the answer.
Treat `null` as missing data unless the dictionary gives another meaning.

## First MCP request

Connect the MCP server at `https://brapi.dev/api/mcp/mcp`.
Read the [server card](https://brapi.dev/.well-known/mcp/server-card.json) before configuring the client.
Complete the client authentication flow before calling protected tools.

After the connection is ready, use one of these sandbox tickers:
`PETR4`, `VALE3`, `MGLU3`, or `ITUB4`.
MCP supports these sandbox tickers, so you can validate the conversation flow before using other symbols.

Example prompt:

```text
Use brapi to get the PETR4 quote. Include the market-data timestamp, requestedAt, and the endpoint or MCP tool used.
```

Use `get_dictionary` when the tool response contains a field you cannot explain.

## Authenticated request

```bash
curl -sS 'https://brapi.dev/api/v2/stocks/quote?symbols=PETR4,VALE3' \
  -H 'Authorization: Bearer YOUR_TOKEN'
```

Read the rate-limit headers from every response.
Do not retry a 401 or 403 without changing the credential or account context.

## Response handling

Keep the `requestedAt` and `took` fields when storing responses.
Treat market data as time-sensitive and show its timestamp to users.
Treat missing data as unknown instead of zero.
Do not present returned data as financial advice.

## Error handling

- `400`: fix the request parameters.
- `401`: add or replace the credential.
- `403`: check the account plan or endpoint access.
- `404`: confirm the route and ticker.
- `429`: wait for `Retry-After` and reduce request rate.
- `5xx`: retry with bounded backoff after checking the response body.
