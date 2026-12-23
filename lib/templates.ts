
export const CLIP_KINDS = {
  wall: { name: "Wall of text", idea: "One person, no talking. The words arrive a few at a time and carry the whole story.", slots: 3, max: 90 },
  line: { name: "One-liner", idea: "A face people recognise and a single line above it.", slots: 1, max: 110 },
  green: { name: "Green screen", idea: "A reaction cut out and dropped into a place where it’s funnier.", slots: 1, max: 100 },
  slides: { name: "Slideshow", idea: "Four phone photos people swipe through and save.", slots: 4, max: 95 },
  hook: { name: "Hook, then product", idea: "Two seconds of a person, then hands opening the parcel.", slots: 2, max: 80 },
  post: { name: "Deadpan post", idea: "A straight face, a made-up profile and one dry line. The photo never reacts, which is the joke.", slots: 1, max: 120 },
  versus: { name: "No, then yes", idea: "The same person refuses one thing and approves the other.", slots: 2, max: 60 },
  chat: { name: "Family chat", idea: "Four messages between you and someone who has opinions.", slots: 4, max: 70 },
} as const;
export type ClipKind = keyof typeof CLIP_KINDS;

/** People and animals made with AI. Each file is a 2 by 2 sheet of frames from one take. */
export const CAST = {
  a1: "Woman in an auto, Chennai", a2: "Late night at the office, Bengaluru", a3: "In the parked car", a4: "Hostel bunk", a5: "Home kitchen, morning",
  a6: "Mumbai local", a7: "Rooftop, Kolkata", a8: "Under an umbrella, Kerala", a10: "Irani cafe, Hyderabad", a11: "Dad on the sofa", a12: "Momo stall, evening", a13: "Kirana counter",
  c1: "Nani", c2: "Laughing uncle", c3: "Chai break", c4: "Aunty on the phone", c5: "Baraat dancer", c6: "Delivery rider", c7: "Street interview", c8: "Full plate", c9: "Indie dog", c10: "Wedding guest",
  a14: "Laughing over chai", a15: "Watchman, not impressed", a16: "Friends and one phone",
  r1: "Man in a kurta, refusing then approving", r2: "Aunty in a saree, refusing then approving",
  u10: "Uncle Seedhi Baat", u11: "Nani Online", u12: "Bunty Serious", u13: "Miss Attendance",
} as const;
export type CastId = keyof typeof CAST;
/** Each kind of clip uses people photographed for it: c is cut out, u is a profile picture, r refuses and approves. */
export const castFor = (k: ClipKind): CastId[] => { const p = k === "green" ? "c" : k === "post" || k === "chat" ? "u" : k === "versus" ? "r" : "a"; return (Object.keys(CAST) as CastId[]).filter((c) => c[0] === p); };
export const PLACES = { b10: "Marina beach", b11: "Sea road in the rain", b12: "Office at night", b13: "Wedding hall", b20: "Tea-garden road", b21: "Railway platform", b22: "Kirana aisle", b23: "Living room" } as const;
export type PlaceId = keyof typeof PLACES;
export const PHOTOS = { p1: "Kitchen", p2: "Desk", p3: "Dressing table", p4: "Small business", p5: "Train journey", p6: "Opening a parcel" } as const;
export type PhotoId = keyof typeof PHOTOS;

export type Template = {
  id: string; name: string; kind: ClipKind; cast?: CastId; place?: PlaceId; photos?: PhotoId;
  /** How it is built, in words. This is what the AI follows. */
  shape: string; why: string; lines: string[]; lang?: string;
  /** Set when it was learnt from a real ad. Only the structure is kept. */
  learned?: { from: string; days?: number; note: string; ended?: boolean };
};

const t = (kind: ClipKind, id: string, name: string, art: Pick<Template, "cast" | "place" | "photos">, shape: string, why: string, ...lines: string[]): Template => ({ id, name, kind, ...art, shape, why, lines });

/** Example lines use made-up brands. */
export const TEMPLATES: Template[] = [
  t("wall", "eleven-pm", "Eleven at night", { cast: "a2" }, "Set an exact time and list three small true details. Then name what is really needed. End on the product in five words.", "Specific details make people check whether it’s about them.", "it’s 11 pm.\nthe sprint ends tomorrow.\ndinner was two biscuits.", "you don’t need motivation.\nyou need a proper dabba.", "Dabba Bajra.\nsix packs, ₹180."),
  t("green", "nani-knows", "Nana already knows", { cast: "c1", place: "b22" }, "POV of someone caught by an elder who has standards. The product is what finally passes.", "Everyone has been judged by this exact face.", "POV: you told nani you made\nthe sauce yourself"),
  t("line", "local-tiffin", "Compartment envy", { cast: "a6" }, "POV with an exact clock time in a crowded place. The product quietly wins.", "The place does half the work. The line only has to land once.", "POV: 9:12 am and your tiffin smells\nbetter than the whole train"),
  t("slides", "monsoon-list", "Save this for later", { photos: "p2" }, "Slide 1 is a promise worth saving. Slides 2 and 3 give one useful tip each. Slide 4 brings in the product as the easy version.", "Useful lists get saved, and saves bring people back.", "a slower morning,\nin three small steps", "put the phone in another room.\nit will survive.", "do the hardest thing\nbefore the first call.", "then coffee.\nSixam Kaapi, ready in 4 minutes"),
  t("green", "salary-day", "Payday exit", { cast: "c5", place: "b13" }, "“Me when” plus a small win from ordinary life, far too much celebration.", "The gap between a small win and a big dance is the joke.", "me leaving the office\non payday"),
  t("hook", "box-truth", "Wait for the box", { cast: "a4", photos: "p6" }, "Line 1 says the doubt people have about ordering online. Line 2 lands as the parcel opens and answers it plainly.", "It says the doubt out loud before the viewer does.", "“it never looks\nlike the photo”", "okay. it does.\nChapalo, ₹599"),
  t("wall", "tuesday-saree", "The good one", { cast: "a7" }, "Admit something people do but never say. Let it sit. Turn it with one short permission.", "A small shared secret feels like a friend talking.", "nobody says this,", "but the good dress has waited\nthree years for\n“a proper occasion”.", "tuesday is an occasion."),
  t("green", "five-pm-call", "The 5 pm call", { cast: "c3", place: "b12" }, "“When someone says” plus a phrase everyone at work dreads.", "Office workers send this one to each other.", "when someone says\n“just a quick call at 5”"),
  t("line", "dad-price", "Dad asks the price", { cast: "a11" }, "Two-line chat. Someone states the price. The other person’s face is the reply, so leave their line empty.", "His face finishes the sentence, and the price gets said for free.", "me: it was ₹599\ndad:"),
  t("green", "last-bite", "Last bite", { cast: "c9", place: "b10" }, "“When you say” plus a tiny broken promise, answered by the dog.", "Dogs stop thumbs. One line is enough.", "when you said “last bite”\nfour bites ago"),
  t("slides", "how-made", "How it’s really made", { photos: "p4" }, "Slide 1 opens the door to a small business. Slides 2 and 3 show honest work with one number each. Slide 4 says what the buyer gets.", "Showing the work earns the price.", "what happens after\nyou press “order”", "someone cuts it.\nby hand, two at a time.", "someone checks it\nand writes your name on it.", "then it leaves for your home.\nLoomvati"),
  t("line", "kirana-secret", "The shopkeeper’s tip", { cast: "a13" }, "An insider tells you quietly to pick the other one. Never name a rival.", "People trust the person behind the counter.", "“not that one.\ntake this.”"),
  t("green", "aunty-hotline", "The hotline", { cast: "c4", place: "b23" }, "Gossip about the buyer, where the scandal is how good the price was.", "Turns a price into news.", "she just heard the dress\nwas ₹1,999 and not ₹9,999"),
  t("wall", "auto-thoughts", "Thoughts in traffic", { cast: "a1" }, "A thought you’d only have in traffic. Then the small fix. Then the product, no pressure.", "It sounds like a note to self, so it doesn’t read as an ad.", "forty minutes. three signals.\none podcast about discipline.", "your skin has been outside\nfor all of it.", "Neemly.\nwash your face, that’s all."),
  t("green", "parcel-shake", "What’s in the box", { cast: "c6", place: "b20" }, "POV of a delivery where the surprise is that nothing went wrong.", "It turns a real delivery worry into the punchline.", "POV: the parcel is exactly\nwhat the photo showed"),
  t("line", "rain-score", "Rain score", { cast: "a8" }, "Weather, then a scoreline between two things. The product’s side wins.", "A score is the shortest story there is.", "first rain of the year.\nsandals 1, shoes 0"),
  t("green", "street-answer", "Street answer", { cast: "c7", place: "b21" }, "Q and A. A serious question gets a very small, very certain answer that belongs to the product’s world.", "A question holds people until the answer.", "Q: your five-year plan?\nA: lunch on time."),
  t("hook", "dad-unbox", "Convinced, slowly", { cast: "a11", photos: "p6" }, "Line 1 is a doubtful elder’s remark. Line 2 is the product with its plainest fact.", "Watching someone change their mind is satisfying.", "“sauce? from\nthe internet?”", "small batch. glass jar.\nNanajar, ₹199"),
  t("slides", "train-list", "Window seat list", { photos: "p5" }, "Slide 1 sets up a journey. Slides 2 and 3 are things you only know if you’ve done it. Slide 4 is what to pack.", "Memories first, product last.", "rules for a good\ntrain journey", "window seat.\nnon-negotiable.", "tea at every station,\neven the bad one.", "banana chips.\nKela Kendra, two packets"),
  t("green", "your-turn", "“When is your turn?”", { cast: "c10", place: "b13" }, "A question every wedding guest gets, then a side remark that points at the product.", "It lets the guest win for once.", "“so, when is your turn?”\n(the earrings are from Jhumkee)"),
  t("line", "momo-stop", "Mid-bite", { cast: "a12" }, "A thought that interrupts a good moment, solved in the same line.", "Interrupted joy is easy to recognise.", "me, remembering there’s\na better chutney at home"),
  t("wall", "kitchen-quit", "Things this kitchen quit", { cast: "a5" }, "Announce a list of things given up. Make the last item a joke. End with the one thing that stayed.", "A list with a joke at the end gets read to the end.", "things this kitchen\nstopped buying:", "a new pan every year\nsponges by the dozen\nexcuses", "one iron tawa stayed.\nTawaji"),
  t("green", "uncle-laughs", "He laughs last", { cast: "c2", place: "b11" }, "“When X hears Y”, where two objects have feelings.", "Laughing is catching, and the loop never stops.", "your old mattress hearing you say\n“i’ll sleep early tonight”"),
  t("slides", "shelf-less", "Less on the shelf", { photos: "p3" }, "Slide 1 is a calm claim about needing less. Slides 2 and 3 remove one thing each. Slide 4 is what stays.", "Permission to stop buying makes the one thing left feel chosen.", "your shelf doesn’t need\neleven bottles", "toner? water did that.", "the third serum?\nyou forgot its name.", "one stays.\nNeemly, ₹399"),
  t("line", "car-talk", "Parked-car talk", { cast: "a3" }, "Someone says one thing they’ve worked out, as if telling a friend in the next seat.", "The car makes it feel private.", "can i say something?\nskipping breakfast is not a personality"),
  t("green", "one-more", "One more helping", { cast: "c8", place: "b23" }, "“Me” plus a promise about eating, already broken.", "Nobody has ever kept this promise.", "me after saying\n“just a little, thanks”"),
  t("line", "cafe-lean", "Lean in", { cast: "a10" }, "A line that sounds like gossip and turns out to be about something harmless.", "The pause before the point keeps people watching.", "don’t look now but\nsomeone here makes better coffee at home"),
  t("slides", "tiffin-week", "Lunchbox that comes back empty", { photos: "p1" }, "Slide 1 names a parent’s daily problem. Slides 2 and 3 are quick fixes. Slide 4 is the product in the same box.", "It solves tomorrow morning.", "how to get the lunchbox\nback empty", "cut everything\nsmaller than you think.", "one crunchy thing.\nalways.", "this is the crunchy thing.\nDabba Bajra"),
  t("line", "chai-laugh", "Laughing into the tea", { cast: "a14" }, "“When someone says” plus something so unlikely that only laughing makes sense. The laugh is the reply, so never explain it.", "You start laughing before you’ve finished reading.", "when the seller says\n“last one left, i promise”"),
  t("post", "uncle-discipline", "A word of advice", { cast: "u10" }, "A flat statement of fact in the first sentence. The second sentence ruins it. No emoji, no exclamation mark.", "The face never moves, so the line has to do everything.", "I told my mattress we need to talk.\nIt said, sleep on it."),
  t("versus", "delivery-yes", "Not this, that", { cast: "r1" }, "Line 1 is the common annoying way. Line 2 is the better way with the product in it. Same sentence shape both times.", "You understand it before you’ve read it.", "“delivery in 7 to 10\nworking days”", "at the door\nbefore the coffee is cold"),
  t("chat", "mummy-order", "Family group chat", { cast: "u11" }, "Message 1 is an elder’s doubt. 2 is your weak defence. 3 is a sharper remark. 4 is the elder giving in without admitting it.", "Everyone has lost this exact argument.", "what is this parcel", "chilli sauce, nana", "i make chilli sauce", "order two next time"),
  t("post", "nani-review", "Nana’s verdict", { cast: "u11" }, "An elder reviews modern life in one line and gives one thing grudging approval.", "Praise from someone who never praises.", "Everything is new these days.\nOnly this tastes old. Good."),
  t("line", "watchman-stare", "Not impressed", { cast: "a15" }, "“Me when” plus an over-the-top claim from somewhere else. The blank stare is the answer.", "A blank face says it better than an argument.", "me when the box says\n“now 200% more natural”"),
  t("versus", "aunty-approves", "She approves", { cast: "r2" }, "Line 1 is what people do to look modern. Line 2 is the simple thing she always knew.", "Her approval is hard to win.", "eleven-step skincare", "wash. moisturise.\nsleep on time."),
  t("line", "three-one-phone", "Show us what’s so funny", { cast: "a16" }, "“The group when” plus one friend’s harmless purchase. Friends reacting is the whole clip.", "It makes people tag the friend it’s about.", "the group when he finally shows\nthe sandals he won’t stop talking about"),
  t("post", "bunty-rules", "A life lesson", { cast: "u12" }, "A grand life lesson that turns out to be about something tiny.", "Big voice, small problem.", "Trust takes years to build.\nOne empty lunchbox breaks it."),
  t("chat", "attendance-chat", "Miss is checking", { cast: "u13" }, "A strict person asks a short question. You give a weak answer. They reject it, then order you to have the product, with its plainest fact.", "Short messages pull people to the last one.", "did you eat breakfast", "biscuits, miss", "that is not breakfast", "poha. 4 minutes. go."),
];

export const byId = (id: string) => TEMPLATES.find((x) => x.id === id)!;

export type Clip = { id: string; template: Template; cast?: CastId; place?: PlaceId; photos?: PhotoId; lines: string[]; lang: string; caption: string; english: string; state: "new" | "kept" | "skipped" };

/** A learnt or built-in template with its art filled in, so it can always be drawn. */
export function withArt(x: Template): Template {
  const n = [...x.id].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  const pick = <T,>(l: T[]) => l[n % l.length];
  const people = castFor(x.kind);
  return { ...x,
    cast: x.kind === "slides" ? undefined : x.cast && people.includes(x.cast) ? x.cast : pick(people),
    place: x.kind === "green" ? x.place ?? pick(Object.keys(PLACES) as PlaceId[]) : undefined,
    photos: x.kind === "hook" ? "p6" : x.kind === "slides" ? x.photos ?? pick((Object.keys(PHOTOS) as PhotoId[]).filter((p) => p !== "p6")) : undefined };
}

/** Orders templates by what we know: how long the source ad ran, and what this brand kept or skipped. */
export function rank(list: Template[], clips: Pick<Clip, "template" | "state">[]) {
  const rate = (match: (c: Pick<Clip, "template">) => boolean) => {
    const seen = clips.filter((c) => c.state !== "new" && match(c));
    return (seen.filter((c) => c.state === "kept").length + 1) / (seen.length + 2);
  };
  const score = (x: Template) => rate((c) => c.template.id === x.id) * 2 + rate((c) => c.template.kind === x.kind) + (x.learned ? 0.3 + (Math.min(x.learned.days ?? 0, 180) / 180) * (x.learned.ended ? 0.5 : 1) : 0) - clips.filter((c) => c.template.id === x.id).length * 0.35;
  return list.map((x, i) => ({ x, s: score(x), i })).sort((a, b) => b.s - a.s || a.i - b.i).map(({ x }) => x);
}

/** The next few to make: best first, but never the same kind three times running. */
export function nextUp(list: Template[], clips: Pick<Clip, "template" | "state">[], n: number) {
  const pool = rank(list, clips), out: Template[] = [];
  while (out.length < n && pool.length) {
    const [a, b] = out.slice(-2), i = pool.findIndex((x) => !(a && b && a.kind === b.kind && x.kind === a.kind));
    out.push(...pool.splice(i < 0 ? 0 : i, 1));
  }
  return out;
}

