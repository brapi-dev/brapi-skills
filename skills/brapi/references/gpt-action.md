# brapi GPT Action

## Import the focused schema

Import this URL in the Custom GPT Action editor:

`https://brapi.dev/swagger/gpt.json`

The schema has 28 read-only operations.
It stays below ChatGPT's 30-operation limit.

Read the setup guide at `https://brapi.dev/gpt.md`.

## OAuth settings

Use these values in the Action editor:

- Authorization URL: `https://brapi.dev/oauth/authorize`
- Token URL: `https://brapi.dev/oauth/token`
- Scope: `mcp:read`
- Token exchange method: Default POST request
- Privacy policy: `https://brapi.dev/privacy-policy`

Register a confidential client with `client_secret_post`.
Use the full GPT ID in both ChatGPT callback URLs.

```bash
curl -X POST https://brapi.dev/oauth/register \
  -H 'Content-Type: application/json' \
  -d '{
    "redirect_uris": [
      "https://chatgpt.com/aip/GPT_ID/oauth/callback",
      "https://chat.openai.com/aip/GPT_ID/oauth/callback"
    ],
    "client_name": "brapi GPT",
    "token_endpoint_auth_method": "client_secret_post",
    "scope": "mcp:read"
  }'
```

Copy the returned `client_id` and `client_secret` into the Action editor.
The server stores only a hash of the client secret.
The registration response returns the secret once.

## Action behavior

Ask for a quote, historical prices, dividends, fundamentals, FIIs, currencies, crypto, inflation, Selic, or Treasury indicators.
After the OAuth connection is ready, test the Action with `PETR4`, `VALE3`, `MGLU3`, or `ITUB4`.
The action sends the access token as a Bearer token to protected REST operations.
