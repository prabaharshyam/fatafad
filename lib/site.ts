export type Demo = { img: string; brand: string; what: string; lang: string; code: string; line: string; en: string; cta: string; bg: string; fg: string; format: string };
const d = (img: string, brand: string, what: string, lang: string, code: string, line: string, en: string, cta: string, bg: string, fg: string, format: string): Demo => ({ img, brand, what, lang, code, line, en, cta, bg, fg, format });
const W = "#ffffff", K = "#15120f";

/** Every brand here is made up. */
export const ADS: Demo[] = [
  d("kaapi", "Sixam Kaapi", "Filter coffee", "Tamil", "ta", "காலை ஆறு மணி. முதல் டம்ளர்.", "Six in the morning. The first tumbler.", "₹249", "#042d15", W, "The 4 pm moment"),
  d("pickle", "Nanijar", "Mango pickle", "Hinglish", "en", "Nani ka nuskha, ab jar mein.", "Grandma's recipe, now in a jar.", "₹199", "#fdd718", K, "Made here"),
  d("saree", "Loomvati", "Silk sarees", "Hindi", "hi", "शादी उसकी, नज़रें आप पर।", "Her wedding. All eyes on you.", "₹4,999", "#f3b313", K, "Wedding season"),
  d("tawa", "Tawaji", "Cast iron", "English", "en", "Same tawa. 400 dosas.", "", "₹1,299", "#0148bf", W, "The long test"),
  d("sandal", "Chapalo", "Rain sandals", "Marathi", "mr", "पहिल्या पावसाला तयार.", "Ready for the first rain.", "₹599", "#058591", W, "First rain"),
  d("neem", "Neemly", "Face serum", "English", "en", "Nothing to hide.", "", "₹399", "#d3e6d0", K, "Turn the pack around"),
  d("jhumka", "Jhumkee", "Jewellery", "Bengali", "bn", "পুজোর সাজ, এক জোড়াতেই।", "Your Puja look, in one pair.", "₹899", "#5e0104", W, "Festival box"),
  d("mattress", "Sojaa", "Mattresses", "Hinglish", "en", "Sorry, old mattress. We tried.", "", "₹8,999", "#b0a7cd", K, "Apology note"),
  d("chips", "Kela Kendra", "Banana chips", "Malayalam", "ml", "ഓണത്തിന് മാത്രമല്ല, എന്നും.", "Not just for Onam. Every day.", "₹120", "#365221", W, "Festival box"),
  d("dog", "Barkoo", "Dog food", "English", "en", "He reads the label now.", "", "₹449", "#6dbeed", K, "Label close-up"),
  d("chai", "Kulhadi", "Tea", "Gujarati", "gu", "ચા વગર સવાર અધૂરી.", "Morning is incomplete without tea.", "₹175", "#ca4d09", W, "Shelf at home"),
  d("cycle", "Pedalu", "Kids’ cycles", "Kannada", "kn", "ಮೊದಲ ಸವಾರಿ, ದೊಡ್ಡ ನಗು.", "First ride, big smile.", "₹5,499", "#fdeb92", K, "One feature, very close"),
  d("dhoop", "Dhoopli", "Incense", "Telugu", "te", "సాయంత్రం ఇంటికి ఒక సువాసన.", "A fragrance for the evening at home.", "₹99", "#381b40", W, "The 4 pm moment"),
];

/** Made-up rival ads paired with ads the Fatafad app really made for a made-up brand. */
export const PAIRS = [
  { rival: { brand: "Chatak Makhana", line: "4 baje ki bhookh? Isko do.", cta: "Trial pack ₹149", bg: "#f0197e", fg: "#fff" }, ours: "/ads/four-hinglish.webp", alt: "Dabba Bajra ad in Hinglish: 4 baje, bajra bula raha hai",
    days: 118, copies: 11, power: 100, kind: "Problem and solution", hook: "Question", hookMark: 8, offer: "Trial pack ₹149", offerMark: 7, cta: "Try it", risk: "Low",
    keep: "The 4 pm hunger moment, and a small first order.", change: "Our own words, our own product facts, and one clear price for six packs." },
  { rival: { brand: "Nutty Gully", line: "Turn the pack around.", cta: "See the list", bg: "#f58a1f", fg: "#15120f" }, ours: "/ads/protein-hinglish.webp", alt: "Dabba Bajra ad in Hinglish: 60 g pack mein 6 g protein",
    days: 63, copies: 5, power: 90, kind: "Proof", hook: "Claim", hookMark: 7, offer: "None", offerMark: 0, cta: "See the list", risk: "Medium",
    keep: "Letting the label do the talking.", change: "A number printed on our own pack, plus the offer their ad was missing." },
  { rival: { brand: "Chatak Makhana", line: "Not sure which flavour? Get all five.", cta: "₹149, delivered", bg: "#7a2fc0", fg: "#fff" }, ours: "/ads/mood-hinglish.webp", alt: "Dabba Bajra ad in Hinglish: 4 baje ka mood, kaunsa flavour?",
    days: 74, copies: 6, power: 94, kind: "Offer", hook: "Question", hookMark: 7, offer: "Five small packs ₹149", offerMark: 8, cta: "Get all five", risk: "Low",
    keep: "Making the choice of flavour the fun part.", change: "Asked by mood, in Hinglish, with free delivery up front." },
];

export const ERAS = [
  { when: "Painted walls", img: "wall", title: "One wall, one village", text: "A brand’s name went up in paint and stayed for years. The whole job was being seen.", won: "Being there" },
  { when: "Doordarshan", img: "tv", title: "Everyone watched the same thing", text: "One channel, one evening, one family around the set. A good jingle could reach the whole country.", won: "The jingle" },
  { when: "Cable", img: "cable", title: "A hundred channels", text: "More languages, more shows, more slots to buy. Big budgets repeated one film until you knew it by heart.", won: "The budget" },
  { when: "The feed", img: "feed", title: "Everyone sees something different", text: "Small brands could finally reach buyers directly. Targeting did the clever work and one good ad could last for months.", won: "The targeting" },
  { when: "Now", img: "now", title: "The ad does the targeting", text: "The platforms find the audience. What you give them to show is the part you control, and it wears out fast. You need more ideas, in more languages, every week.", won: "Fresh, good ads" },
];

export const PLANS = [
  { name: "Brand", price: "₹4,999", per: "a month + GST", who: "One brand running its own ads.", cta: "Start with Brand", list: ["1 brand", "60 finished image ads a month", "5 rivals to study", "Ad X-ray on every rival ad you add", "Ten languages, four sizes", "Claim and copycat checks"] },
  { name: "Agency", price: "₹12,499", per: "a month + GST", who: "Small agencies and brand houses.", cta: "Start with Agency", hot: true, list: ["5 brands", "300 finished image ads a month", "5 rivals for each brand", "Everything in Brand", "A separate workspace per client", "Client approval links (coming next)"] },
  { name: "Done for you", price: "₹39,999", per: "a month + GST", who: "Teams who want ads, not another tool.", cta: "Talk to us", list: ["20 finished ads a month", "We study your rivals and write the brief", "A native speaker checks every line", "Files named and ready to upload", "One call a month to plan the next set"] },
];

export const FAQ: [string, string][] = [
  ["Do you copy my rivals’ ads?", "No. We learn why an ad lasted: its hook, its offer, the order it says things. Then we write a new one from your own facts. Every ad is checked for shared wording and rival names before you can approve it."],
  ["How do you know an ad is winning?", "Nobody outside the brand knows for certain. Ad libraries in India don’t show spend, clicks or sales for ordinary ads. We use what is public: how many days an ad has run, how many copies are live, and whether it is still running. Brands rarely keep paying for ads that lose money, so it’s a strong clue. It isn’t proof."],
  ["Where do the rival ads come from?", "From Meta’s Ad Library and Google’s Ads Transparency Center, which anyone can open. You add screenshots and we read the text, dates and number of copies. Google ads can also be looked up by brand name where that is switched on."],
  ["Which languages can you make ads in?", "Hindi, Hinglish, Marathi, Tamil, Telugu, Kannada, Malayalam, Bengali, Gujarati and English. Ads are written fresh in each language, with an English version beside them so you know what you’re approving. In the Done for you plan, a native speaker checks every line."],
  ["Do you publish to my Meta account?", "Today you download a folder with every size, caption and headline, and upload it yourself. Direct launch to Meta, always after your approval, is being built."],
  ["Do you make video?", "Not yet. We make still ads for feed, stories, square and wide placements. Video comes after stills are working well for our first customers."],
  ["Is this right for a very small shop?", "Probably not yet. Fatafad pays off when you already spend on Meta or Google each month and need new ads every week. If you’re starting out, use the free tools first."],
];

export const NAV = [["/how-it-works", "How it works"], ["/formats", "Ad formats"], ["/tools", "Free tools"], ["/pricing", "Pricing"], ["/agencies", "Agencies"]] as const;
export const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://fatafad.com";
