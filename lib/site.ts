export const ERAS = [
  { when: "Painted walls", img: "e1", title: "One wall, one village", text: "A brand’s name went up in paint and stayed for years. The whole job was being seen.", won: "Being there" },
  { when: "Doordarshan", img: "e2", title: "Everyone watched the same thing", text: "One channel, one evening, one family around the set. A good jingle could reach the whole country.", won: "The jingle" },
  { when: "Cable", img: "e3", title: "A hundred channels", text: "More languages, more shows, more slots to buy. Big budgets repeated one film until you knew it by heart.", won: "The budget" },
  { when: "The feed", img: "e4", title: "Everyone sees something different", text: "Small brands could finally reach buyers directly. Targeting did the clever work and one good ad could last for months.", won: "The targeting" },
  { when: "Now", img: "e5", title: "The ad does the targeting", text: "The platforms find the audience. What you give them to show is the part you control, and it wears out fast. You need more ideas, in more languages, every week.", won: "Fresh, good ads" },
];

export const PLANS = [
  { name: "Brand", price: "₹4,999", per: "a month + GST", who: "One brand running its own ads.", cta: "Start with Brand", list: ["1 brand", "60 finished clips and image ads a month", "5 rivals to study", "Ad X-ray on every rival ad you add", "Every template, plus the ones you teach it", "Claim and copycat checks"] },
  { name: "Agency", price: "₹12,499", per: "a month + GST", who: "Small agencies and brand houses.", cta: "Start with Agency", hot: true, list: ["5 brands", "300 finished clips and image ads a month", "5 rivals for each brand", "Everything in Brand", "A separate workspace per client", "Client approval links (coming next)"] },
  { name: "Done for you", price: "₹39,999", per: "a month + GST", who: "Teams who want ads, not another tool.", cta: "Talk to us", list: ["20 finished ads a month", "We study your rivals and write the brief", "A native speaker checks every line", "Files named and ready to upload", "One call a month to plan the next set"] },
];

export const FAQ: [string, string][] = [
  ["Do you copy my rivals’ ads?", "No. We learn why an ad lasted: its hook, its offer, the order it says things. Then we write a new one from your own facts. Every ad is checked for shared wording and rival names before you can approve it."],
  ["How do you know an ad is winning?", "Nobody outside the brand knows for certain. Ad libraries in India don’t show spend, clicks or sales for ordinary ads. We use what is public: how many days an ad has run, how many copies are live, and whether it is still running. Brands rarely keep paying for ads that lose money, so it’s a strong clue. It isn’t proof."],
  ["Where do the rival ads come from?", "From Meta’s Ad Library and Google’s Ads Transparency Center, which anyone can open. You add screenshots and we read the text, dates and number of copies. Google ads can also be looked up by brand name where that is switched on."],
  ["Which languages can you make ads in?", "Hindi, Hinglish, Marathi, Tamil, Telugu, Kannada, Malayalam, Bengali, Gujarati and English. Ads are written fresh in each language, with an English version beside them so you know what you’re approving. In the Done for you plan, a native speaker checks every line."],
  ["Do you publish to my Meta account?", "Today you download a folder with every size, caption and headline, and upload it yourself. Direct launch to Meta, always after your approval, is being built."],
  ["Do you make video?", "Yes, short ones. Each clip runs 5 to 10 seconds, is made from a template and downloads as a vertical video or a GIF. The people in them are made with AI and every clip says so. There’s no sound or talking yet, so add a track when you post."],
  ["Is this right for a very small shop?", "Probably not yet. Fatafad pays off when you already spend on Meta or Google each month and need new ads every week. If you’re starting out, use the free tools first."],
];

export const NAV = [["/how-it-works", "How it works"], ["/templates", "Templates"], ["/formats", "Ad formats"], ["/tools", "Free tools"], ["/pricing", "Pricing"], ["/agencies", "Agencies"]] as const;
export const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://fatafad.com";
