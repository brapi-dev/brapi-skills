# brapi stocks

## Quotes

Use the v2 quote operation for current stock data.

```bash
curl -sS 'https://brapi.dev/api/v2/stocks/quote?symbols=PETR4,VALE3' \
  -H 'Authorization: Bearer YOUR_TOKEN'
```

Use `symbols` for a list of tickers.
Use the OpenAPI parameter definition for supported pagination and field options.

## Historical prices

```bash
curl -sS 'https://brapi.dev/api/v2/stocks/historical?symbols=PETR4&range=1y&interval=1d' \
  -H 'Authorization: Bearer YOUR_TOKEN'
```

Use a bounded range for interactive requests.
Use a supported `interval` from the OpenAPI schema.
Use a data pipeline for large historical downloads.

## Dividends and profile data

Use `/api/v2/stocks/dividends` for dividend events.
Use `/api/v2/stocks/profile` for issuer and security profile data.
Use `/api/v2/stocks/statistics` for published statistics.

## Fundamentals

Use these endpoints for typed financial statements:

- `/api/v2/stocks/financial-data`
- `/api/v2/stocks/income-statement`
- `/api/v2/stocks/balance-sheet`
- `/api/v2/stocks/cash-flow`

Read the response schema before selecting a field.
Financial statement values can be null when the issuer does not publish that item.
Do not convert null values to zero.
