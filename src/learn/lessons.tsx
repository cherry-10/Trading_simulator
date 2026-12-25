import type { ReactNode } from 'react';
import * as P from './pictures';
import * as D from './demos';
import * as M from './morePictures';
import * as N from './candleDemos';
import * as A from './dhan';
import * as O from './options';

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
  { id: 'dhan', title: 'Using the Dhan app', about: 'Buy, sell, exit and set automatic exits', lessons: [
    { slug: 'dhan-start', title: 'Add money and find a share', visual: <A.Start />, points: [
      ['Add only what you will use', 'Keep the rest in your bank, so you are not tempted to use it.'],
      ['Same name, two exchanges', 'Most shares are on both NSE and BSE. The price is nearly the same.'],
      ['Stay safe', 'Install Dhan only from the Play Store or App Store. Dhan staff never need your PIN or OTP.']] },
    { slug: 'dhan-buy', title: 'Buy a share on Dhan', visual: <A.Buy />, points: [
      ['Buying is entering the market', 'Once your order trades, you have an open trade.'],
      ['Intraday or Delivery', 'This is the most common beginner mistake. Intraday closes the same day, even at a loss.'],
      ['First time', 'Buy 1 unit with a limit order, just to learn the screens.']] },
    { slug: 'dhan-orders', title: 'Check your order', visual: <A.Check />, points: [
      ['Pending', 'Your limit price has not been reached yet.'],
      ['Traded', 'You are in. Set your stop loss now if you have not already.'],
      ['Rejected', 'Open the order to read the reason. Too little money is a common one.']] },
    { slug: 'dhan-exit', title: 'Exit a trade on Dhan', visual: <A.Exit />, points: [
      ['Exit means do the opposite', 'If you bought, you sell. If you sold short, you buy back.'],
      ['Leave time', 'Dhan closes intraday shares at 3:20 pm. Exit yourself before that.'],
      ['Check for zero', 'A leftover order can open a new trade by mistake.']] },
    { slug: 'dhan-sell', title: 'Sell shares you own', visual: <A.SellHolding />, points: [
      ['Portfolio, not Positions', 'Shares kept for more than a day are listed in your portfolio.'],
      ['Selling needs approval', 'It protects your shares from being moved without you.'],
      ['When you get the money', 'Shares settle one working day after the sale, so withdrawal is not instant.']] },
    { slug: 'dhan-auto-exit', title: 'Auto exit: Super Order', visual: <A.Super />, tryIt: true, points: [
      ['Three orders in one', 'Entry, target and stop loss go in together, so you are protected from the start.'],
      ['How long it lasts', 'Intraday exits last for the day. Delivery exits can stay active for up to 365 days.'],
      ['Not a guarantee', 'Dhan says triggers and fills are not guaranteed. In a sudden move you may get a worse price.']] },
    { slug: 'dhan-forever', title: 'Auto exit for days: Forever Order', visual: <A.Forever />, points: [
      ['For shares you keep', 'It waits for your price for days or weeks, without you watching.'],
      ['Buy lower too', 'Use a Single order to buy only if the price drops to your level.'],
      ['Review it', 'Check old Forever orders now and then, so none trade by surprise.']] },
    { slug: 'dhan-pnl-exit', title: 'Stop the whole day: P&L Exit', visual: <A.PnlExit />, points: [
      ['One limit for all trades', 'When your total profit or loss hits the limit, Dhan closes your open trades at market price.'],
      ['What it skips', 'It does not close Delivery or MTF positions, and it lasts only for that day.'],
      ['The real result can differ', 'Market orders can fill a little past your limit when prices move fast.'],
      ['Kill Switch', 'It blocks new orders so you can walk away. Find it in your profile, under Trader\'s Controls.']] },
    { slug: 'dhan-up-down', title: 'Buy Call Up, Buy Put Down', visual: <O.UpDown />, points: [
      ['Buy Call, Up', 'Tap this only if you think the price will rise soon.'],
      ['Buy Put, Down', 'Tap this only if you think the price will fall soon. You are still buying, so you pay first.'],
      ['If the price stays still', 'Both lose a little, because options lose value with time.'],
      ['They do not cancel each other', 'If you hold a call, tapping Buy Put does not close it. It opens a second trade. Use Exit instead.']] },
    { slug: 'dhan-flash', title: 'Flash Trade, step by step', visual: <A.Flash />, points: [
      ['What it does', 'You say up or down, and Dhan shows matching options so you do not have to search.'],
      ['It does not predict', 'Dhan picks the option. The direction is your guess, and it can be wrong.'],
      ['Fast is risky', 'One tap can spend thousands of rupees. Check lots and total first, and set a stop loss.']] },
    { slug: 'dhan-put', title: 'Buy a put on Dhan', visual: <A.PutWalk />, points: [
      ['Read the options section first', 'You can lose the full amount you pay, often within hours.'],
      ['A separate permission', 'Futures and options must be switched on in your account, and Dhan can ask for income proof.'],
      ['Example prices', 'The numbers here are made up. Real ones change every second.']] },
    { slug: 'dhan-charges', title: 'Dhan charges and closing times', visual: <A.Costs />, points: [
      ['Taxes are extra', 'Transaction tax, exchange fees, stamp duty and GST are added to brokerage.'],
      ['Same as this simulator', 'Practice trades here use the intraday rate of 0.03% or ₹20, whichever is lower.'],
      ['Check before you trade', 'Checked on 25 December 2026. See dhan.co/pricing for current rates.']] },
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
  { id: 'candle-by-candle', title: 'Candle by candle', about: 'How candles form, change and connect', lessons: [
    { slug: 'candle-forms', title: 'How one candle is born', visual: <N.Forming />, points: [
      ['It keeps changing', 'Until its time is up, a candle can grow, shrink or even switch color.'],
      ['Four prices are saved', 'The first trade is the open and the last is the close. The furthest points become the wicks.'],
      ['Wait for the close', 'A pattern is only real once the candle has finished.']] },
    { slug: 'why-candles-change', title: 'Why the price moves', visual: <N.Pressure />, points: [
      ['Every trade has both sides', 'For each buyer there is a seller. What matters is which side is in more of a hurry.'],
      ['Eager buyers', 'They pay the higher asking price, so the price steps up.'],
      ['Eager sellers', 'They accept the lower offered price, so the price steps down.']] },
    { slug: 'timeframes', title: '1, 5, 10 and 15 minutes', visual: <N.Timeframes />, tryIt: true, points: [
      ['Same prices, different grouping', 'Five 1-minute candles join to make one 5-minute candle.'],
      ['Small candles', '1 minute shows detail but gives many false signals.'],
      ['Good for beginners', 'Find the trend on 15 minutes, then plan your entry on 5 minutes.']] },
    { slug: 'do-candles-depend', title: 'Are candles linked?', visual: <N.Depends />, points: [
      ['Linked by price', 'During the day, a candle usually opens very close to where the last one closed.'],
      ['Not linked by color', 'The bars show real results. If they stay near 50%, the last color tells you very little about the next one.'],
      ['So why read candles?', 'They show where buyers and sellers acted, which helps you place a stop loss. They do not promise what comes next.']] },
    { slug: 'gaps', title: 'Gaps between days', visual: <M.Gap />, points: [
      ['Overnight, the link breaks', 'News arrives while the market is closed, so today can open far from yesterday\'s close.'],
      ['Gaps often get tested', 'The price may come back to fill the gap, but there is no rule that it must.'],
      ['Let it settle', 'Watch the first 15 minutes before you trade a gap.']] },
    { slug: 'two-candles', title: 'Comparing two candles', wide: true, visual: <N.Pairs />, points: [] },
    { slug: 'momentum', title: 'Strong moves and tired moves', visual: <M.Momentum />, points: [
      ['Look at the bodies', 'Growing bodies mean one side is getting stronger.'],
      ['Look at the wicks', 'Longer wicks against the move mean the other side is waking up.'],
      ['What to do', 'When candles shrink, tighten your stop loss instead of adding more.']] },
    { slug: 'volume-proof', title: 'Volume is the proof', visual: <M.VolumeProof />, tryIt: true, points: [
      ['Same candle, different meaning', 'Both big candles look equal. Only one had many traders behind it.'],
      ['Compare with recent bars', 'High means clearly above the last 10 to 20 volume bars.'],
      ['Mornings are always busy', 'The first and last half hour have high volume, so compare with the same time on other days.']] },
    { slug: 'candle-story', title: 'Read a move step by step', wide: true, visual: <N.Story />, points: [] },
    { slug: 'guess-next', title: 'Guess the next candle', wide: true, visual: <N.GuessNext />, points: [] },
  ] },
  { id: 'reading', title: 'Reading the market', about: 'Patterns, trends, levels and averages', lessons: [
    { slug: 'patterns-up', title: 'Patterns: price may rise', wide: true, visual: <D.PatternSet ids={['hammer', 'bull', 'morning']} />, points: [] },
    { slug: 'patterns-down', title: 'Patterns: price may fall', wide: true, visual: <D.PatternSet ids={['star', 'bear', 'evening']} />, points: [] },
    { slug: 'patterns-wait', title: 'Patterns: better to wait', wide: true, visual: <D.PatternSet ids={['doji', 'inside', 'strong']} />, points: [] },
    { slug: 'more-patterns-up', title: 'More patterns: may rise', wide: true, visual: <D.PatternSet ids={['piercing', 'soldiers', 'inverted']} />, points: [] },
    { slug: 'more-patterns-down', title: 'More patterns: may fall', wide: true, visual: <D.PatternSet ids={['cloud', 'crows', 'hanging']} />, points: [] },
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
  { id: 'companies', title: 'Companies, news and tax', about: 'What to check before you invest', lessons: [
    { slug: 'healthy-company', title: 'Checking a company', visual: <M.Checks />, points: [
      ['Where to look', 'Broker apps and the NSE website show several years of sales, profit and debt.'],
      ['Look at years, not weeks', 'One good quarter can be luck. Five good years rarely are.'],
      ['Banks are different', 'Borrowing is their business, so check their bad loans instead of their debt.']] },
    { slug: 'pe-ratio', title: 'Is the price fair?', visual: <M.PE />, points: [
      ['What P/E means', 'How many rupees you pay for one rupee of yearly profit.'],
      ['Compare like with like', 'Set a bank against other banks, not against an IT company.'],
      ['Low is not always good', 'A cheap share can be cheap because profit is about to fall.']] },
    { slug: 'news', title: 'What makes prices jump', visual: <M.News />, points: [
      ['Company news', 'Results every three months, new orders, and changes in management.'],
      ['Country news', 'RBI interest rates, the budget, elections and inflation.'],
      ['World news', 'Oil prices, US markets and the rupee against the dollar.'],
      ['Stay out at first', 'Prices jump both ways in the first minutes and can skip past your stop loss.']] },
    { slug: 'taxes', title: 'Tax on your profit', visual: <M.Taxes />, points: [
      ['Holding time decides', 'The longer you hold, the lower the rate on listed shares.'],
      ['Report losses too', 'A loss reported on time can reduce tax on some later profits.'],
      ['Rates change', 'These are for 2026-27, before cess. Ask a chartered accountant before you file.']] },
  ] },
  { id: 'options', title: 'Calls and puts', about: 'Buy call, buy put, sell put, and the risks', lessons: [
    { slug: 'call-put', title: 'What are calls and puts?', visual: <O.CallPut />, points: [
      ['A ticket with an end date', 'An option gives a right at a fixed price, called the strike, until its expiry date.'],
      ['The premium', 'This is the price of the ticket. A buyer can lose all of it.'],
      ['CE and PE', 'Apps write CE for a call and PE for a put.']] },
    { slug: 'buy-call', title: 'Buy a call', visual: <O.Payoff kinds={['buy-call']} />, points: [
      ['You expect a rise', 'You gain when the price goes well above the strike.'],
      ['A small rise is not enough', 'You must first earn back the premium. Here Nifty has to pass 25,420.'],
      ['Most you can lose', 'The premium you paid, plus charges.']] },
    { slug: 'buy-put', title: 'Buy a put', visual: <O.Payoff kinds={['buy-put']} />, points: [
      ['You expect a fall', 'You gain when the price goes well below the strike.'],
      ['Break-even', 'Strike minus premium. Here Nifty has to end below 25,180.'],
      ['Most you can lose', 'The premium you paid, plus charges.']] },
    { slug: 'sell-put', title: 'Sell a put or a call', visual: <O.Payoff kinds={['sell-put', 'sell-call']} />, points: [
      ['You take the other side', 'You receive the premium, and keep it only if the price does not move against you.'],
      ['Small gain, huge risk', 'The most you can earn is the premium. The loss can be many times bigger.'],
      ['Not for beginners', 'It also needs a large deposit, often more than ₹1 lakh for one Nifty lot.']] },
    { slug: 'option-exit', title: 'How to enter and exit options', visual: <O.InOut />, points: [
      ['Exiting a put is not "sell put"', 'If you bought a put, selling it closes your trade. Selling one you do not own opens a risky new trade.'],
      ['No need to wait', 'You can exit at any time before expiry while there are buyers.'],
      ['Match the details', 'Same strike, same expiry, same quantity. The Exit button does this for you.']] },
    { slug: 'time-decay', title: 'Time works against buyers', visual: <O.Decay />, points: [
      ['Value melts daily', 'Even if the price stands still, an option you bought loses value.'],
      ['Fastest at the end', 'The last few days are the worst for buyers.'],
      ['Right but still losing', 'If the move comes too slowly, you can guess the direction and still lose.']] },
    { slug: 'option-cost', title: 'Can you start with ₹2,000?', visual: <O.LotCost />, points: [
      ['You buy whole lots', 'One Nifty lot is 65 units, so the cost adds up quickly.'],
      ['Cheap options are a trap', 'They are cheap because they rarely pay off.'],
      ['The record', 'SEBI found that about 91% of individual traders in futures and options lost money in 2024-25.'],
      ['Better first step', 'Learn with shares. Come back to options after months of steady practice.']] },
  ] },
  { id: 'rules', title: "Traders' rules", about: 'Money, mind and discipline', lessons: [
    { slug: 'spare-money', title: 'Trade only with spare money', visual: <M.Buckets />, points: [
      ['Scared money trades badly', 'If you need the money for rent, you will sell too early or hold on in hope.'],
      ['Practise, then go small', 'Use dummy trades first, then the smallest amount you can.'],
      ['Keep a cushion', 'Never use all your margin. Without spare cash, a normal dip can force you out.']] },
    { slug: 'emotions', title: 'Know your emotions', visual: <M.Moods />, points: [
      ['Hope is not a plan', 'If you are hoping for a turn, your reason for the trade is already gone.'],
      ['Losses are a cost', 'A shop pays rent. A trader pays small losses. Neither means failure.'],
      ['A simple test', 'If a trade keeps you awake at night, it is too big.']] },
    { slug: 'plan-first', title: 'Decide before the market opens', visual: <M.Plan />, points: [
      ['Think while it is calm', 'Decisions made in the middle of a fast move are usually poor ones.'],
      ['Ignore the noise', 'You can always find someone who disagrees. Changing sides all day only adds charges.'],
      ['Beware of crowds', 'When everyone has already bought, few buyers are left to push the price higher.']] },
    { slug: 'stay-out', title: 'When not to trade', visual: <M.Wait />, points: [
      ['Not sure? Stay out', 'You don\'t have to trade every day. Missing a trade costs nothing.'],
      ['Follow a few shares', 'Knowing three shares well beats half-watching thirty.'],
      ['Take breaks', 'A tired mind makes expensive mistakes. Take days off, even after a good run.']] },
    { slug: 'range-breakouts', title: 'Day, week and month breakouts', visual: <M.Ranges />, tryIt: true, points: [
      ['Mark the old range', 'Draw the high and low of the previous day, week or month.'],
      ['Wait for the break', 'Above the high suggests strength. Below the low suggests weakness.'],
      ['Longer counts more', 'A monthly break usually matters more than a daily one.'],
      ['It can fail', 'Many breakouts fall straight back, so a stop loss is still needed.']] },
    { slug: 'adding', title: 'Adding to a trade', visual: <M.Pyramid />, points: [
      ['Enter in parts', 'Buy some first. Add only if the price proves you right.'],
      ['Add less each time', 'Then a small dip can\'t wipe out the whole profit.'],
      ['Never add to a loser', 'Buying more as it falls turns a small mistake into a big one.']] },
    { slug: 'cut-and-run', title: 'Cut losses, let winners run', visual: <M.LongRun />, points: [
      ['Few wins can be enough', 'Three wins in ten can still make money if the losses stay small.'],
      ['Have a reason to sell a winner', 'Exit at your target or when the trend breaks, not because you feel nervous.'],
      ['Put a time limit on losers', 'If a trade isn\'t working after a set time, get out.']] },
    { slug: 'busy-shares', title: 'Pick busy shares', visual: <M.Liquid />, points: [
      ['The hidden cost', 'You buy at the seller\'s price and sell at the buyer\'s price. That gap is a loss from the start.'],
      ['Use limit orders', 'A market order takes any price. Keep it for when you must get out fast.'],
      ['Nifty 50 shares help', 'They trade heavily, so the gap is usually tiny.']] },
    { slug: 'strong-weak', title: 'Strong and weak in a group', visual: <M.Leaders />, points: [
      ['Shares move in families', 'Banks often move together, and so do IT or metal companies.'],
      ['Spot the leader', 'If you want to buy, the strongest in a rising group is often the better pick.'],
      ['Spot the laggard', 'One that can\'t rise with its group is showing weakness.']] },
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
