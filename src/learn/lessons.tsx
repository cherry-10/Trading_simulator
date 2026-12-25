import type { ReactNode } from 'react';
import * as P from './pictures';
import * as D from './demos';

export interface Lesson { slug: string; title: string; visual: ReactNode; points: [string, string][]; wide?: boolean; tryIt?: boolean }
export interface Module { id: string; title: string; about: string; lessons: Lesson[] }

export const MODULES: Module[] = [
  { id: 'basics', title: 'Market basics', about: 'Shares, Nifty 50, timings and accounts', lessons: [
    { slug: 'share', title: 'What is a share?', visual: <P.Share />, points: [
      ['A small piece of a company', 'If you own one share, you own a tiny part of that business.'],
      ['How you earn', 'The price can rise, and some companies pay out part of their profit as a dividend.'],
      ['How you lose', 'If the business or the market does badly, your share is worth less than you paid.']] },
    { slug: 'nifty-50', title: 'What is the Nifty 50?', visual: <P.Sectors />, points: [
      ['A score for 50 big companies', 'It tracks 50 of the largest companies on the National Stock Exchange. When people say "the market is up", they often mean this number.'],
      ['Bigger companies count more', 'A move in HDFC Bank or Reliance shifts it far more than a small member does.'],
      ["You can't buy the number", 'You buy a fund that copies it, such as the NIFTYBEES ETF or a Nifty 50 index fund.']] },
    { slug: 'other-indices', title: 'Other indices to know', visual: <P.Indices />, points: [
      ['Sensex', '30 large companies on the BSE. It usually moves much like the Nifty 50.'],
      ['Nifty Bank and Nifty IT', 'These follow a single industry, so they swing more.'],
      ['Midcap and Smallcap', 'Smaller companies can grow faster and fall harder. Start with the Nifty 50.']] },
    { slug: 'timings', title: 'When the market is open', visual: <P.Day />, points: [
      ['9:15 am to 3:30 pm', 'Normal trading runs Monday to Friday, except on market holidays.'],
      ['The auctions', 'Short auctions set a fair opening price and, for many large shares, the closing price.'],
      ['The first 15 minutes are wild', 'Prices jump around at the open. Beginners do better by watching first.']] },
    { slug: 'accounts', title: 'What you need to start', visual: <P.Accounts />, points: [
      ['One broker app opens both', 'A broker sets up your trading and demat accounts together. You need PAN, Aadhaar and a bank account.'],
      ['Check the broker', "Look it up on SEBI's list of registered brokers before you send any money."],
      ['Protect your login', 'Never share your OTP or password, and never let anyone trade for you.']] },
  ] },
  { id: 'orders', title: 'Buying and selling', about: 'Place an order, exit it, and sell short', lessons: [
    { slug: 'how-to-buy', title: 'How to buy', visual: <P.Ticket />, tryIt: true, points: [
      ['Steps 1 and 2', 'Find the share, then choose Intraday to sell today or Delivery to keep it.'],
      ['Steps 3 and 4', 'Enter how many shares you want and the most you will pay for each.'],
      ['Step 5', 'Check the total and tap Buy. Once it fills, set a stop loss straight away.']] },
    { slug: 'how-to-sell', title: 'How to sell and take profit', visual: <D.SellDemo />, tryIt: true, points: [
      ['Selling ends the trade', 'Open your position and tap Exit. Your profit or loss is only real once you sell.'],
      ['Charges come off first', 'Drag the slider close to ₹260 and see how a tiny gain still loses money.'],
      ['Know your exit early', 'Pick your target and stop loss before you buy, while you are calm.']] },
    { slug: 'order-types', title: 'Market, limit and stop orders', visual: <D.OrderTypes />, points: [
      ['Market', 'Fast, but you may pay a little more than you expected.'],
      ['Limit', 'You control the price, but the order may never fill.'],
      ['Stop loss', 'Your safety belt. In a very sudden move it can still fill at a worse price.']] },
    { slug: 'short-selling', title: 'Selling short', visual: <P.Short />, tryIt: true, points: [
      ['Sell first, buy later', 'You gain when the price falls, because you buy back cheaper than you sold.'],
      ['Same day only', 'With ordinary shares, a short trade must be closed before the day ends.'],
      ['Riskier than buying', 'A price can keep rising with no limit, so never short without a stop loss.']] },
    { slug: 'intraday-delivery', title: 'Intraday or delivery?', visual: <P.TwoWays />, points: [
      ['Intraday', 'Every trade ends the same day. It needs time, focus and strict rules.'],
      ['Delivery', 'You own the shares and can wait out a bad week.'],
      ['Which is easier?', 'Delivery is kinder to beginners. Practise intraday here before using real money.']] },
  ] },
  { id: 'charts', title: 'Chart types', about: 'Candles, bars, lines, Heikin Ashi and more', lessons: [
    { slug: 'chart-types', title: 'Ten ways to see the same price', wide: true, visual: <D.Gallery />, points: [] },
    { slug: 'candles', title: 'Candles', visual: <P.Anatomy />, points: [
      ['One candle, one slice of time', 'On a 5-minute chart, each candle covers 5 minutes.'],
      ['Green or red', 'Green closed higher than it opened. Red closed lower.'],
      ['Long wick', 'The price went there and was pushed back.'],
      ['Hollow candles', 'The same idea, but an empty body means it closed above its open. The color compares it with the previous close.']] },
    { slug: 'bars', title: 'Bars', visual: <P.BarAnatomy />, tryIt: true, points: [
      ['The same four prices', 'The left tick is the open and the right tick is the close. The top and bottom are the high and low.'],
      ['Why use them', 'Bars take less space, so you can fit more history on the screen.'],
      ['For beginners', 'Candles are easier to read. Learn those first.']] },
    { slug: 'volume-candles', title: 'Volume candles', visual: <D.TypeDemo type="volume" show={35} />, tryIt: true, points: [
      ['Width shows volume', 'A fat candle means many shares changed hands. A thin one means few did.'],
      ['Trust fat candles more', 'A big move on high volume has many traders behind it.'],
      ['Be careful with thin ones', 'A big move on low volume can reverse easily.']] },
    { slug: 'line', title: 'Line', visual: <D.TypeDemo type="line" />, tryIt: true, points: [
      ['Closing prices only', 'It joins each close with a line and hides the highs and lows.'],
      ['Good for the big picture', 'The trend is easy to see without the noise.'],
      ['What it hides', "You can't see how far the price swung in between, so don't place a stop loss from it."]] },
    { slug: 'line-markers', title: 'Line with markers', visual: <D.TypeDemo type="markers" show={30} />, tryIt: true, points: [
      ['A dot on every close', 'It is a line chart where you can see each separate candle.'],
      ['When it helps', 'Use it to count days, or to compare one close with the next.'],
      ['Zoom in', 'With too many dots on screen, they merge into a thick line.']] },
    { slug: 'step-area', title: 'Step line and area', visual: <D.TypeDemo type="step" show={30} />, tryIt: true, points: [
      ['Step line', 'It stays flat until the next close, then jumps. This shows exactly when the price changed.'],
      ['Area', 'A line chart with color below it. Apps use it for simple overviews.'],
      ['Both use closes only', 'They leave out highs and lows, just like a line chart.']] },
    { slug: 'heikin-ashi', title: 'Heikin Ashi', visual: <D.TypeDemo type="heikin" />, tryIt: true, points: [
      ['Averaged candles', 'Each one blends current prices with the previous candle, so colors stay the same for longer.'],
      ['Reading it', 'Green candles with no lower wick suggest a strong rise. Red with no upper wick suggests a strong fall.'],
      ["Prices aren't real", 'It shows averages, so always check the real price before you place an order.']] },
    { slug: 'line-break', title: 'Line break', visual: <P.LineBreakPic />, tryIt: true, points: [
      ['Ignores time', 'A new block appears only when the closing price makes a new high or low.'],
      ['The three-line rule', 'The color flips only when the price passes the last three blocks.'],
      ['Good and bad', 'It filters out small moves, but it tells you about a turn late.']] },
  ] },
  { id: 'reading', title: 'Reading the market', about: 'Patterns, trends, levels and averages', lessons: [
    { slug: 'patterns-up', title: 'Patterns: price may rise', wide: true, visual: <D.PatternSet ids={['hammer', 'bull', 'morning']} />, points: [] },
    { slug: 'patterns-down', title: 'Patterns: price may fall', wide: true, visual: <D.PatternSet ids={['star', 'bear', 'evening']} />, points: [] },
    { slug: 'patterns-wait', title: 'Patterns: better to wait', wide: true, visual: <D.PatternSet ids={['doji', 'inside', 'strong']} />, points: [] },
    { slug: 'trend', title: 'Trend', visual: <P.Trends />, points: [
      ['Up', 'Each high and each low is higher than the last one.'],
      ['Down', 'Each high and each low is lower.'],
      ['Sideways', 'Neither side is winning. Many beginners lose money here, so it is fine to stay out.']] },
    { slug: 'support-resistance', title: 'Support and resistance', visual: <P.Levels />, points: [
      ['Support', 'An area where buyers have stepped in before.'],
      ['Resistance', 'An area where sellers have stepped in before.'],
      ['Easy levels to mark', "Yesterday's high and low, and the high and low of the first 15 minutes."]] },
    { slug: 'ema', title: 'EMA 9 and EMA 21', visual: <D.TypeDemo type="candles" show={50} indicators={['ema9', 'ema21']} />, tryIt: true, points: [
      ['Moving averages', 'The blue line averages about 9 candles and the orange about 21, with more weight on recent ones.'],
      ['Blue above orange', 'Recent prices are stronger, which suggests the price is moving up.'],
      ['They follow the price', "Averages react late. They describe what happened and don't predict."]] },
    { slug: 'vwap', title: 'VWAP', visual: <P.Vwap />, points: [
      ["Today's average price", 'It counts busy moments more than quiet ones, and starts fresh each morning.'],
      ['Above or below', 'Above it, the average buyer today is in profit. Below it, they are losing.'],
      ['Shares only', 'An index has no volume of its own, so VWAP stays hidden for NIFTY 50.']] },
    { slug: 'quiz', title: 'Pattern quiz', wide: true, visual: <D.Quiz />, points: [] },
  ] },
  { id: 'money', title: 'How much to invest', about: 'From ₹100 to ₹10 lakh', lessons: [
    { slug: 'small-amounts', title: 'Starting with a small amount', visual: <D.Afford />, points: [
      ['One share is enough', 'There is no minimum beyond the price of one share.'],
      ['Under ₹300', 'Many index mutual funds accept a monthly SIP of ₹100 to ₹500.'],
      ['Around ₹2,000', 'You can own a few units of an index ETF. For intraday trading, charges eat a big part of any gain.']] },
    { slug: 'larger-amounts', title: 'Investing a larger amount', visual: <D.Bigger />, points: [
      ['First, a safety fund', 'Keep about 6 months of expenses in the bank before you invest a large sum.'],
      ['More money, less in trading', 'Losing 10% of ₹2,000 is ₹200. Losing 10% of ₹10 lakh is ₹1 lakh.'],
      ["Don't borrow to invest", 'Loan interest is certain. Market profit is not.']] },
    { slug: 'sip', title: 'A little every month', visual: <D.Sip />, points: [
      ['What a SIP is', 'A fixed amount goes into a fund each month, automatically.'],
      ['Why it helps', 'You buy more units when prices are low and fewer when they are high.'],
      ['Returns are not promised', 'Try a negative return too. Share funds can stay down for years.']] },
  ] },
  { id: 'risk', title: 'Protect your money', about: 'Trade size, charges, setups and your plan', lessons: [
    { slug: 'the-truth', title: 'The truth about "secrets"', visual: <P.Loss />, points: [
      ['There is no secret pattern', 'If one worked every time, everyone would use it and it would stop working.'],
      ['What does help', 'Small losses, bigger wins, few trades and low charges.'],
      ['Walk away from', 'Guaranteed returns, paid tip groups, and anyone who wants to trade in your account.']] },
    { slug: 'position-size', title: 'How many shares to buy', visual: <D.SizeCalc />, tryIt: true, points: [
      ['Risk 1% per trade', 'With ₹2,000, plan to lose no more than about ₹20 on one trade.'],
      ['Work backwards', 'Choose the stop loss first. The distance tells you how many shares to buy.'],
      ['Check your cash too', 'You may not have enough money for that many shares. If so, buy fewer.']] },
    { slug: 'reward', title: 'Win more than you lose', visual: <D.Reward />, points: [
      ['Aim for 2x', 'Risk ₹20 to make ₹40. You can then be right 4 times in 10 and still gain, before charges.'],
      ['Being right is not enough', 'Set the win size to 0.5x and see how 6 wins in 10 still lose money.'],
      ['Stop after 3 losses', 'Trying to win it back is how small losses become big ones.']] },
    { slug: 'charges', title: 'What each trade costs', visual: <D.Costs />, points: [
      ['Many small fees', 'Brokerage, transaction tax, exchange fee, stamp duty and GST.'],
      ['Small trades suffer most', "A minimum fee hardly matters on ₹50,000 but hurts on ₹2,000. Check your broker's rates."],
      ['Then there is tax', "Intraday profit is taxed at your income slab. Delivery gains have their own rates."]] },
    { slug: 'opening-breakout', title: 'Setup: opening range breakout', visual: <P.Orb />, tryIt: true, points: [
      ['1. Wait', 'Mark the high and low of the first three 5-minute candles.'],
      ['2. Enter', 'Buy when a candle closes above that high with rising volume.'],
      ['3. Protect', 'Put the stop below the breakout candle and the target twice as far away.'],
      ['Test it', 'It fails often on sideways days. Take 30 practice trades before you judge it.']] },
    { slug: 'pullback', title: 'Setup: pullback in a trend', visual: <P.Pullback />, tryIt: true, points: [
      ['1. Find a trend', 'EMA 9 is above EMA 21 and the price is above VWAP.'],
      ['2. Wait for a dip', 'Let the price come back to the orange line.'],
      ['3. Enter', 'Buy when a green candle closes above EMA 9, with the stop below the dip.'],
      ['Test it', 'It gives fewer trades, which is good. Take 30 before you judge it.']] },
    { slug: 'roadmap', title: 'Your 10-week plan', visual: <P.Roadmap />, tryIt: true, points: [
      ['Keep one setup', 'Changing methods every week teaches you nothing.'],
      ['Let the journal decide', 'Go ahead only if you have a profit after charges and always kept your stop loss.'],
      ['Then go small', 'Start real trading with one share, using money you can afford to lose.']] },
  ] },
];
export const LESSONS = MODULES.flatMap(m => m.lessons.map(l => ({ ...l, module: m })));

const KEY = 'nifty-lessons-done';
export const readDone = (): string[] => { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { return []; } };
export const saveDone = (d: string[]) => { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch { /* storage is off */ } };
