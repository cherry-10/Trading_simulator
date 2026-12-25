# Nifty Practice

Learn how the Indian stock market works and practise intraday trading on real Nifty 50 prices with dummy money.

- **Trade:** replay past trading days candle by candle, with the five days before them on the chart, or follow the live market. Candles of 1, 5, 10 and 15 minutes. Each finished day is added automatically. Ten chart types, stop loss, target, short selling and estimated charges.
- **Learn:** 79 short lesson pages with pictures, calculators and quizzes, including a walk through the Dhan app and an introduction to options.
- **Journal:** win rate, average win and loss, charges and drawdown.

You start with ₹2,000 of dummy money. Everything is saved in your browser only.

## Run it

```
npm install
npm run dev     # local app, including the data API
npm test        # trading rules and chart shapes
npm run build
```

## Deploy

Import the repository in Vercel. It needs no settings or keys.

## Where things are

| Path | What it holds |
| --- | --- |
| `api/` | Vercel functions that fetch prices from Yahoo Finance |
| `src/lib/` | Trading rules, chart shapes, practice accounts |
| `src/learn/` | Lessons, pictures and interactive demos |
| `src/theme.ts` | Astryx theme. Run `npx astryx theme build src/theme.ts` after a change |

The "Traders' rules" lessons cover ideas from *Trading Rules* by DigitalGigz, explained in our own words. This project is not connected to Dhan.

Prices come from an unofficial Yahoo Finance feed and can be delayed. This is for learning only and is not investment advice. The interface uses [Astryx](https://github.com/meta/astryx), and charts use [TradingView Lightweight Charts](https://www.tradingview.com/).
