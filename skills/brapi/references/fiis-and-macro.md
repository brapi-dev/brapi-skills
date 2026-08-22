# brapi FIIs and macro data

## FIIs

Use `/api/v2/fii/list` to discover funds.
Use `/api/v2/fii/indicators` for current indicators.
Use `/api/v2/fii/indicators/history` for indicator history.
Use `/api/v2/fii/historical` for historical prices.
Use `/api/v2/fii/dividends` for dividend events.
Use `/api/v2/fii/portfolio` for portfolio data.

```bash
curl -sS 'https://brapi.dev/api/v2/fii/dividends?symbols=MXRF11' \
  -H 'Authorization: Bearer YOUR_TOKEN'
```

Read the OpenAPI schema for the fund symbol format and date filters.

## Macro indicators

Use `/api/v2/macro` for a selected indicator series.
Use `/api/v2/macro/latest` for the latest available value.
Use `/api/v2/inflation` for inflation series.
Use `/api/v2/prime-rate` for Selic and prime-rate data.

## Other markets

Use `/api/v2/currency` and `/api/v2/currency/historical` for exchange rates.
Use `/api/v2/crypto` for supported cryptocurrency data.
Use `/api/v2/treasury/indicators` for Treasury Direct indicators.

Always report the source timestamp and the requested symbol or indicator.
