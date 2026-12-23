import { EMPTY, type Ad, type Project } from "./types";

const ago = (d: number) => new Date(Date.now() - d * 86_400_000).toISOString().slice(0, 10);
const ad = (id: string, advertiser: string, start: number, a: Partial<Ad>): Ad => ({
  id, advertiser, platform: "meta", text: "", headline: "", format: "image", language: "English", active: true, picked: true, firstSeen: ago(start), ...a });

/** Every brand and ad here is made up. */
export const sample = (): Project => ({
  ...EMPTY, sample: true,
  brand: {
    ...EMPTY.brand, name: "Dabba Bajra",
    product: "Roasted bajra (pearl millet) puffs in three flavours: pudina, peri peri, and jeera. 60 g packs, ₹40 each. Roasted, not fried. No maida.",
    audience: "Office workers and parents of school kids in metros who snack around 4 pm and feel guilty about chips",
    offer: "Pack of 6 for ₹199, free delivery", proof: "Roasted, not fried. No maida. 6 g protein per 60 g pack (printed on label).",
    tone: "Warm, a little cheeky, never preachy", url: "https://example.com/bajra", panel: "#0b5d4e", accent: "#ffc91f",
  },
  ads: [
    ad("s1", "Chatak Makhana", 118, { headline: "4 baje ki bhookh? Isko do.", text: "Office mein chips khaya, phir guilt? Roasted makhana try karo. 5 flavours. Trial pack ₹149.", variants: 11, language: "Hinglish", format: "video" }),
    ad("s2", "Chatak Makhana", 74, { headline: "Trial pack ₹149", text: "Not sure which flavour? Get all five small packs for ₹149. Delivery included.", variants: 6 }),
    ad("s3", "Nutty Gully", 9, { headline: "The snack revolution is here", text: "Reimagining snacking for the modern generation. Discover the future of flavour.", variants: 1 }),
    ad("s4", "Nutty Gully", 63, { headline: "Turn the pack around", text: "We put our ingredients on the front. Peanuts, jaggery, salt. That's the list.", variants: 5, format: "carousel" }),
    ad("s5", "Tiffin Tribe", 52, { headline: "Tiffin wapas khaali aayega", text: "Bachcha tiffin wapas laata hai? Ragi chips daal ke dekho. Box of 10 for ₹299.", variants: 4, language: "Hinglish", format: "video" }),
    ad("s6", "Tiffin Tribe", 40, { headline: "Premium. Artisanal. Yours.", text: "Handcrafted ragi crisps for those who appreciate the finer things.", active: false, lastSeen: ago(33), variants: 1 }),
    ad("s7", "Crunch Mandi", 21, { headline: "Chips vs us", text: "Fried in oil, or roasted in a kadhai. You pick. 10 packs, ₹349.", variants: 2, platform: "google" }),
    ad("s8", "Crunch Mandi", 95, { headline: "Diwali box", text: "Festive gifting box of eight snacks. Bulk orders open.", active: false, lastSeen: ago(84), variants: 3 }),
  ],
});
