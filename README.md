# Nifty Practice

Learn how the Indian stock market works, and practise intraday trading on real Nifty 50 prices with ₹2,000 of dummy money.

![A practice trade being replayed candle by candle, with entry, stop loss and target lines](docs/replay.gif)

*A past market day replayed candle by candle, with an open practice trade.*

## How it works

```mermaid
flowchart LR
  A[Learn<br/>81 short pages] --> B[Pick a past day]
  B --> C[Buy or sell short<br/>with dummy money]
  C --> D[Set stop loss<br/>and target]
  D --> E[Play the candles]
  E --> F[Check your journal]
  F --> A
```

## Trade

- Replay any of the last 5 finished days, or go back further. Each finished day is added automatically.
- See the 5 days before it on the same chart.
- Use candles of 1, 5, 10 or 15 minutes, and ten chart types.
- Follow the live market during trading hours. Prices can be delayed.
- See estimated charges before and after every trade.

![Dark mode, showing the last five days of NIFTYBEES on one chart](docs/dark.png)

*The last 5 days on one chart, in dark mode.*

## Learn

There are 11 sections. Every page has a picture or something to try.

![The Learn home page with 11 sections](docs/learn.png)

| Are candles linked? | 1, 5, 10 and 15 minutes |
| :---: | :---: |
| ![Real results showing the next candle is green about half the time](docs/do-candles-depend.png) | ![Small candles joining into bigger ones](docs/timeframes.png) |
| **Auto exit in the Dhan app** | **Buying a put** |
| ![Step-by-step drawing of a Super Order](docs/dhan-auto-exit.png) | ![Profit and loss line for a put option](docs/buy-put.png) |

## Journal

See your win rate, average win and loss, charges, and biggest drop. These five sample trades all lost money, and charges were most of the loss.

![Journal with five sample practice trades](docs/journal.png)

## On your phone

The chart, Buy and Sell fit on one screen. Stocks, orders, days and chart settings open from the bottom.

![Trade, an open trade, Learn and a Dhan lesson on a phone](docs/phone.png)

You can install it as an app. On Android, open it in Chrome and choose **Install app** or **Add to Home screen** from the menu. Android users can also download the app file from [Releases](https://github.com/cherry-10/Trading_simulator/releases/latest). On iPhone, open it in Safari, tap Share, then **Add to Home Screen**.

## Run it

You need [Node.js](https://nodejs.org) 22 or newer.

```
npm install
npm run dev     # local app, including the data API
npm test        # trading rules and chart shapes
npm run build
```

To put it online, import this repository in [Vercel](https://vercel.com/new). It needs no settings or keys.

## Where things are

```mermaid
flowchart LR
  Y[Yahoo Finance] --> P["api/<br/>fetches prices"]
  P --> S["src/lib/<br/>trading rules and accounts"]
  S --> T["src/pages/<br/>Trade, Learn, Journal"]
  L["src/learn/<br/>lessons and pictures"] --> T
  S --> B[(Your browser<br/>saves your trades)]
```

Colors are in `src/tokens.ts`. After changing them, run `npx astryx theme build src/theme.ts` and `npx astryx theme build src/theme.phone.ts`.

## Good to know

- This is for learning only and is not investment advice. Most intraday traders lose money.
- Prices come from an unofficial Yahoo Finance feed and can be delayed or wrong.
- Live prices need internet. Lessons work offline after the first visit, and so does replay for stocks you have already opened.
- Your trades are saved only on your device.
- This project is not connected to Dhan. The Dhan pages use simplified drawings, not real screenshots.
- The "Traders' rules" lessons cover ideas from *Trading Rules* by DigitalGigz, explained in our own words.
- Built with [Astryx](https://github.com/meta/astryx) and [TradingView Lightweight Charts](https://www.tradingview.com/).
