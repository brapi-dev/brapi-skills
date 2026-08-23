# brapi v2 endpoint map

Use this map to choose a starting endpoint.
Use [OpenAPI](https://brapi.dev/openapi.json) for the exact parameters and response schema.

## Discovery and field definitions

| Need | Endpoint | Notes |
| --- | --- | --- |
| Search tickers | `/api/v2/tickers` | Use `search` when the symbol or company name is unknown. |
| Find renamed tickers | `/api/v2/tickers/renames` | Use `symbols` for old or changed symbols. |
| Resolve symbols | `/api/v2/tickers/resolve` | Use `symbols` before querying a user-provided symbol. |
| Check coverage | `/api/v2/tickers/coverage` | Use `symbols` to inspect available data groups. |
| Explain fields | `/api/v2/dictionary` | Use `search` or `category` instead of guessing. |

## Stocks

| Need | Endpoint |
| --- | --- |
| Current quotes | `/api/v2/stocks/quote` |
| Historical OHLCV | `/api/v2/stocks/historical` |
| Dividends and JCP | `/api/v2/stocks/dividends` |
| Issuer profile | `/api/v2/stocks/profile` |
| Current or historical statistics | `/api/v2/stocks/statistics` |
| Financial data | `/api/v2/stocks/financial-data` |
| Balance sheet | `/api/v2/stocks/balance-sheet` |
| Income statement | `/api/v2/stocks/income-statement` |
| Cash flow | `/api/v2/stocks/cash-flow` |
| Value added statement | `/api/v2/stocks/value-added` |

Use `symbols` for one or more stock tickers.
Use `quote` for current market data and `historical` for a time series.
Use `financial-data` or a statement endpoint for company fundamentals.

## FIIs

| Need | Endpoint |
| --- | --- |
| Discover funds | `/api/v2/fii/list` |
| Current indicators | `/api/v2/fii/indicators` |
| Indicator history | `/api/v2/fii/indicators/history` |
| Historical prices | `/api/v2/fii/historical` |
| Dividends | `/api/v2/fii/dividends` |
| Portfolio | `/api/v2/fii/portfolio` |
| Portfolio history | `/api/v2/fii/portfolio/history` |
| Properties | `/api/v2/fii/properties` |
| Properties history | `/api/v2/fii/properties/history` |
| Reports | `/api/v2/fii/reports` |
| Financials | `/api/v2/fii/financials` |
| Annual reports | `/api/v2/fii/annual-reports` |

Use the FII endpoints for FII symbols such as `MXRF11`.
Use `/api/v2/fii/dividends` instead of the stock dividend endpoint for FII distributions.

## Structured funds

| Need | Endpoint |
| --- | --- |
| Discover funds | `/api/v2/funds/list` |
| Current indicators | `/api/v2/funds/indicators` |
| NAV history | `/api/v2/funds/nav/history` |
| Fund profile | `/api/v2/funds/profile` |
| Fund dividends | `/api/v2/funds/dividends` |
| Fund portfolio | `/api/v2/funds/portfolio` |
| FIAGRO reports | `/api/v2/funds/fiagro/reports` |
| FIAGRO portfolio | `/api/v2/funds/fiagro/portfolio` |
| FIDC reports | `/api/v2/funds/fidc/reports` |
| FIDC portfolio | `/api/v2/funds/fidc/portfolio` |
| FIP reports | `/api/v2/funds/fip/reports` |

Use `/api/v2/funds/list` when the fund identifier is unknown.
Use the FII routes for FIIs, not the structured-funds routes.

## Options and futures

### Equity options

- `/api/v2/options/expirations` lists available expiration dates.
- `/api/v2/options/strikes` lists strikes for an underlying and expiration.
- `/api/v2/options/chain` returns the option chain.
- `/api/v2/options/historical` returns historical option prices.
- `/api/v2/options/analytics` returns analytics for a selected contract.
- `/api/v2/options/analytics/history` returns historical analytics.

### Futures

- `/api/v2/futures/list` discovers available contracts.
- `/api/v2/futures/quote` returns current contract data.
- `/api/v2/futures/specs` returns contract specifications.
- `/api/v2/futures/historical` returns historical prices.
- `/api/v2/futures/term-structure` returns the contract curve.

### Options on futures

The options-on-futures routes are:

- `/api/v2/futures/options/expirations`
- `/api/v2/futures/options/strikes`
- `/api/v2/futures/options/chain`
- `/api/v2/futures/options/historical`
- `/api/v2/futures/options/analytics`
- `/api/v2/futures/options/analytics/history`

Read OpenAPI for the required underlying, expiration, contract, and date parameters.

## Macro, currencies, and crypto

| Need | Endpoint |
| --- | --- |
| Macro series catalog | `/api/v2/macro/available` |
| Macro series | `/api/v2/macro` |
| Latest macro value | `/api/v2/macro/latest` |
| Inflation series | `/api/v2/inflation` |
| Inflation catalog | `/api/v2/inflation/available` |
| Selic and prime rate | `/api/v2/prime-rate` |
| Prime-rate catalog | `/api/v2/prime-rate/available` |
| Currency catalog | `/api/v2/currency/available` |
| Current currency rates | `/api/v2/currency` |
| Historical currency rates | `/api/v2/currency/historical` |
| Crypto catalog | `/api/v2/crypto/available` |
| Crypto data | `/api/v2/crypto` |

Use the catalog endpoint when the series, pair, or coin code is unknown.
Keep the source timestamp and the requested series or symbol in the answer.

## Treasury Direct

- Use `/api/v2/treasury/list` to search and identify bonds.
- Use `/api/v2/treasury/indicators` for current bond indicators.
- Use `/api/v2/treasury/indicators/history` for historical indicators.

Use the search and date parameters defined in OpenAPI.
Do not infer a bond identifier from its display name.

## Account

- Use `/api/v2/user/usage` to inspect authenticated API usage.

This endpoint requires an authenticated user context.

## Selection rules

1. Resolve a user-provided symbol before querying a market endpoint.
2. Use the narrowest endpoint that answers the question.
3. Use `symbols` for lists of tickers when the endpoint supports it.
4. Use the dictionary for unfamiliar fields, units, formulas, and null values.
5. Preserve timestamps and explain when the returned data is older than the request.
6. Use sandbox tickers in REST or MCP before testing other symbols.
