/** Orders that stay sold after cash-on-delivery returns. */
export function deliveredRoas(i: { spend: number; orders: number; value: number; rto: number; margin: number; returnCost: number }) {
  const back = i.orders * Math.min(100, Math.max(0, i.rto)) / 100, kept = i.orders - back;
  const sales = i.orders * i.value, keptSales = kept * i.value;
  const profit = keptSales * i.margin / 100 - back * i.returnCost - i.spend;
  return { shown: i.spend ? sales / i.spend : 0, real: i.spend ? keptSales / i.spend : 0, costPerOrder: kept ? i.spend / kept : 0, back, kept, profit };
}

/** Compares a recent week with the ad's best week. Thresholds are rules of thumb. */
export function fatigue(i: { ctrThen: number; ctrNow: number; cpaThen: number; cpaNow: number; freq: number }) {
  const ctr = i.ctrThen > 0 ? (1 - i.ctrNow / i.ctrThen) * 100 : 0, cpa = i.cpaThen > 0 ? (i.cpaNow / i.cpaThen - 1) * 100 : 0;
  const points = (ctr >= 30 ? 2 : ctr >= 15 ? 1 : 0) + (cpa >= 40 ? 2 : cpa >= 20 ? 1 : 0) + (i.freq >= 4 ? 2 : i.freq >= 2.5 ? 1 : 0);
  const state = points >= 4 ? "Worn out" : points >= 2 ? "Getting tired" : "Still fresh";
  return { ctr, cpa, points, state } as const;
}

export const SPOTS = [
  { id: "feed", name: "Feed, 4:5", w: 1080, h: 1350, top: 0, bottom: 0, side: 0 },
  { id: "square", name: "Square, 1:1", w: 1080, h: 1080, top: 0, bottom: 0, side: 0 },
  { id: "story", name: "Stories and Reels, 9:16", w: 1080, h: 1920, top: 14, bottom: 35, side: 6 },
  { id: "wide", name: "Wide, 1.91:1", w: 1200, h: 628, top: 0, bottom: 0, side: 0 },
];
/** Finds the placement a picture suits, and what is wrong with its size. */
export function fitSpot(w: number, h: number) {
  const r = w / h;
  const spot = SPOTS.reduce((a, b) => (Math.abs(Math.log(r / (b.w / b.h))) < Math.abs(Math.log(r / (a.w / a.h))) ? b : a));
  const off = Math.abs(r / (spot.w / spot.h) - 1);
  return { spot, shape: off <= 0.02, sharp: w >= spot.w && h >= spot.h * 0.98 };
}

export const HOOK_FIELDS = { product: "bajra puffs", problem: "4 pm hunger", moment: "office break", price: "₹199" };
export type HookInput = typeof HOOK_FIELDS;
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
export const HOOKS: { kind: string; make: (i: HookInput) => string }[] = [
  { kind: "Question", make: (i) => `${cap(i.problem)} again?` },
  { kind: "Question", make: (i) => `What does your ${i.moment} look like without ${i.product}?` },
  { kind: "Hinglish", make: (i) => `${cap(i.problem)}? Ab ${i.product} hai na.` },
  { kind: "Hinglish", make: (i) => `${cap(i.moment)} aa gaya. ${cap(i.product)} kahan hai?` },
  { kind: "Price", make: (i) => `${cap(i.product)}. ${i.price}. That's the ad.` },
  { kind: "Price", make: (i) => `You spent more than ${i.price} on worse ideas this week.` },
  { kind: "Missing poster", make: (i) => `MISSING: one ${i.moment} without ${i.problem}.` },
  { kind: "Apology", make: (i) => `Sorry, ${i.problem}. It's over.` },
  { kind: "Story", make: (i) => `It started with ${i.problem}. It ended with ${i.product}.` },
  { kind: "Plain", make: (i) => `${cap(i.product)}, for your ${i.moment}.` },
  { kind: "Notice", make: (i) => `WANTED: people tired of ${i.problem}.` },
  { kind: "Comparison", make: (i) => `${cap(i.problem)}, or ${i.product}. You pick.` },
];

/** 2027 dates, checked against published calendars in December 2026. Moon-sighted and regional dates can shift by a day. */
export const FESTIVALS = [
  { date: "2027-01-15", name: "Pongal and Makar Sankranti", where: "Across India, biggest in Tamil Nadu, Gujarat, Karnataka", idea: "New clothes, kitchenware and harvest food. Bhogi, the day before, is about clearing out the old." },
  { date: "2027-01-26", name: "Republic Day", where: "All India", idea: "Sales are everywhere. A useful offer beats another tricolour." },
  { date: "2027-03-22", name: "Holi", where: "North, West and East India", idea: "Skin and hair care before, cleaning after, snacks all day." },
  { date: "2027-04-07", name: "Ugadi and Gudi Padwa", where: "Karnataka, Andhra Pradesh, Telangana, Maharashtra", idea: "New year, new purchases. Home, gold and clothing do well as themes." },
  { date: "2027-08-15", name: "Independence Day", where: "All India", idea: "Made-in-India stories, if they are true and you can show the place." },
  { date: "2027-08-17", name: "Raksha Bandhan", where: "North, West and Central India", idea: "Gifts sent to another city. Delivery date is the real message." },
  { date: "2027-09-04", name: "Ganesh Chaturthi", where: "Maharashtra, Karnataka, Telangana, Goa", idea: "Sweets, decor and home visits. Plan Marathi and Kannada versions." },
  { date: "2027-09-30", name: "Navratri begins", where: "Gujarat, North and East India", idea: "Nine nights of outfits. A new look each night is a ready-made series." },
  { date: "2027-10-09", name: "Dussehra", where: "All India", idea: "Big purchases and vehicles. In Bengal, Durga Puja shopping starts weeks earlier." },
  { date: "2027-10-28", name: "Deepavali in Tamil Nadu", where: "Tamil Nadu", idea: "A day before the north. Send Tamil ads on their own timetable." },
  { date: "2027-10-29", name: "Diwali", where: "All India", idea: "Gift boxes and home. Start early: delivery cut-offs matter more than the date." },
  { date: "2027-12-25", name: "Christmas", where: "All India, strong in Kerala, Goa and the North East", idea: "Cakes, gifts and year-end clear-outs." },
];

export const TOOLS = [
  { slug: "ad-score", name: "Rival ad score", short: "Is that rival ad worth learning from?", intro: "Enter what an ad library shows you and get a staying-power score out of 100.", how: ["Open the ad in Meta’s Ad Library or Google’s Ads Transparency Center.", "Copy its start date, how many ads use the same creative, and whether it’s still running.", "Read the score. Above 80 is worth taking apart."], faq: [["What is the score made of?", "Up to 70 points for days run, with full marks at 90 days. Up to 20 for copies running at once, with full marks at eight. Ten more if it’s still live."], ["Does a high score mean the ad makes money?", "It means someone kept paying for it, which is a good sign and not proof. Large brands sometimes leave weak ads running."]] },
  { slug: "delivered-roas", name: "ROAS after returns", short: "What your ads really earned once COD parcels came back.", intro: "Ads Manager counts an order when it’s placed. This counts it when it stays delivered.", how: ["Enter one ad’s spend, orders and average order value.", "Add your share of orders returned to origin, your margin and what each return costs you.", "Compare the two numbers. Do it for two ads and the winner may change."], faq: [["What is RTO?", "Return to origin: a parcel that was sent but refused, or couldn’t be delivered, and came back. It’s most common with cash on delivery."], ["Where do I find RTO by ad?", "Pass the ad’s name into your store through UTM tags, then match orders with your courier’s delivery report."]] },
  { slug: "safe-zone-checker", name: "Safe zone checker", short: "See what the app buttons will cover.", intro: "Drop in your ad. We’ll check its size and show the parts that Stories and Reels cover up.", how: ["Choose your picture. It stays in your browser and isn’t uploaded.", "See which placement it fits and whether it’s sharp enough.", "Move any words or logos out of the shaded area."], faq: [["Which safe zone do you use?", "For 9:16 ads we shade the top 14%, bottom 35% and 6% at each side. That is the stricter figure widely reported for Stories and Reels together. Confirm it in Ads Manager’s preview, because Meta changes it."], ["Do feed ads have a safe zone?", "Nothing sits on top of a feed ad, but a 4:5 picture may be cropped to a square in some places. Keep words away from the top and bottom edges."]] },
  { slug: "claim-checker", name: "Claim checker", short: "Catch risky words before a regulator or rival does.", intro: "Paste your ad copy in English or Hindi. We’ll point out the claims that need proof or a rewrite.", how: ["Paste the full ad, including the caption.", "Read each flag and decide: prove it, soften it or remove it.", "Keep the proof in a folder with the ad’s name."], faq: [["Is this legal advice?", "No. It catches common wording that causes trouble. For health, finance, food and children’s products, ask a lawyer too."], ["Which languages does it read?", "It knows common risky phrases in English, Hindi and Hinglish. It won’t catch them in other Indian languages yet."]] },
  { slug: "fatigue-checker", name: "Ad fatigue checker", short: "Is your best ad tired, or just having a bad week?", intro: "Compare your ad’s best week with this week.", how: ["In Ads Manager, find the ad’s best full week.", "Enter its click rate and cost per order, then this week’s.", "Add frequency for the last seven days."], faq: [["What counts as tired?", "Clicks down 15% or more, cost per order up 20% or more, or people seeing it more than 2.5 times a week. Two of those together is a warning. These are rules of thumb, not platform limits."], ["What do I do with a tired ad?", "Keep the idea and change the opening: new first line, new picture, another language. If that fails too, the idea is finished."]] },
  { slug: "hook-ideas", name: "Hook ideas", short: "Twelve first lines for your product.", intro: "Fill in four words and get twelve ways to open the ad.", how: ["Say what you sell, the problem, the moment and the price.", "Read the lines out loud. Keep the ones that make you smile.", "Rewrite your favourite in your own voice before you use it."], faq: [["Is this AI?", "No. These are patterns we like, filled in with your words. The full app writes from your brand facts and your rivals’ ads."]] },
  { slug: "festival-calendar", name: "Festival ad calendar 2027", short: "When to brief, make and launch for each festival.", intro: "Dates for 2027, with the day to start work on each one.", how: ["Pick the festivals that matter where your customers live.", "Start the brief six weeks before, and launch about three weeks before.", "Stop promising delivery once your courier can’t make it."], faq: [["Why are Eid and Onam missing?", "We only list dates we could check. Eid depends on the moon, and we didn’t have a confirmed date for Onam. Please check a local calendar for both."], ["Why does Tamil Nadu have its own Deepavali date?", "Tamil Nadu celebrates on Naraka Chaturdashi, which falls a day before Lakshmi Puja in 2027."]] },
  { slug: "ad-sizes", name: "Ad size guide", short: "The four sizes that cover nearly everything.", intro: "Make these four and you’re ready for Meta and Google’s most common image placements.", how: ["Design the 4:5 feed ad first. It takes the most screen in the feed.", "Rebuild for 9:16 instead of stretching it.", "Export as JPG or PNG, then check it on a real phone."], faq: [["Can I use one picture everywhere?", "You can, but the platforms will crop it. Four proper sizes keep your words in the picture."]] },
] as const satisfies readonly { slug: string; name: string; short: string; intro: string; how: readonly string[]; faq: readonly (readonly [string, string])[] }[];
