export const ERAS = [
  { when: "Painted walls", img: "e1", title: "One wall, one village", text: "A brand’s name went up in paint and stayed for years. The whole job was being seen.", won: "Being there" },
  { when: "Doordarshan", img: "e2", title: "Everyone watched the same thing", text: "One channel, one evening, one family around the set. A good jingle could reach the whole country.", won: "The jingle" },
  { when: "Cable", img: "e3", title: "A hundred channels", text: "More languages, more shows, more slots to buy. Big budgets repeated one film until you knew it by heart.", won: "The budget" },
  { when: "The feed", img: "e4", title: "Everyone sees something different", text: "Small brands could finally reach buyers directly. Targeting did the clever work and one good ad could last for months.", won: "The targeting" },
  { when: "Now", img: "e5", title: "The ad does the targeting", text: "The platforms find the audience. What you give them to show is the part you control, and it wears out fast. You need more ideas, in more languages, every week.", won: "Fresh, good ads" },
];

export const PLANS = [
  { name: "Brand", price: "₹4,999", per: "a month + GST", who: "One brand running its own ads.", cta: "Start with Brand", list: ["1 brand", "60 finished clips and image ads a month", "5 rivals to study", "Ad X-ray on every rival ad you add", "Every template, plus the ones you teach it", "Claim and copycat checks"] },
  { name: "Agency", price: "₹12,499", per: "a month + GST", who: "Small agencies and brand houses.", cta: "Start with Agency", list: ["5 brands", "300 finished clips and image ads a month", "5 rivals for each brand", "Everything in Brand", "A separate workspace per client", "Client approval links (coming next)"] },
  { name: "Done for you", price: "₹39,999", per: "a month + GST", who: "Teams who want ads, not another tool.", cta: "Talk to us", list: ["20 finished ads a month", "We study your rivals and write the brief", "A native speaker checks every line", "Files named and ready to upload", "One call a month to plan the next set"] },
];


export const NAV = [["/how-it-works", "How it works"], ["/templates", "Templates"], ["/formats", "Ad formats"], ["/tools", "Free tools"], ["/pricing", "Pricing"], ["/agencies", "Agencies"]] as const;
export const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://fatafad.com";
