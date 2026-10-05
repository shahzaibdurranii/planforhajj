import type { LucideIcon } from "lucide-react";
import {
  Compass,
  Flame,
  Handshake,
  Star,
} from "lucide-react";

export type Basis = "Qur'an" | "Hadith" | "Accounts of the Salaf";

export interface StoryChapter {
  id: string;
  index: string;
  kicker: string;
  title: string;
  basis: Basis;
  /** A second source, rendered as "Qur'an & Hadith". */
  basisAlso?: Basis;
  image: string;
  alt: string;
  arabic?: string;
  paragraphs: string[];
  pullQuote?: { text: string; source: string };
}

export function basisLabel(chapter: StoryChapter) {
  return chapter.basisAlso ? `${chapter.basis} & ${chapter.basisAlso}` : chapter.basis;
}

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: "call",
    index: "I",
    kicker: "The command",
    title: "A call with no address on it",
    basis: "Qur'an",
    image: "/images/kaaba-hajj.jpg",
    alt: "Pilgrims moving around the Kaaba",
    arabic:
      "وَأَذِّن فِي النَّاسِ بِالْحَجِّ يَأْتُوكَ رِجَالًا وَعَلَىٰ كُلِّ ضَامِرٍ يَأْتِينَ مِن كُلِّ فَجٍّ عَمِيقٍ",
    paragraphs: [
      "Some commands shrink as they travel. This one grew. In the seventh century of the common era, in a cave outside a town nobody outside the Arabian peninsula had heard of, a man was told to stand on a mountain and shout one word to whoever might hear it: Hajj.",
      "The revelation gave him no audience, no hall, no postal network. \u201cAnd proclaim Hajj among mankind,\u201d it said — and then told him who would actually come. Not an army. Not a court. \u201cThey will come to you on foot and on every lean camel; they will come from every distant pass.\u201d",
      "It was a description of the future, written in the past tense. Fourteen centuries later, on the ninth day of the twelfth month of the Islamic year, that same valley would hold more human beings than any place on earth had ever held. And they would have come on foot, on lean camels, and on aircraft — from every distant pass.",
      "The command is worth sitting with. It was not addressed to a nation, a language or a century. It was addressed to mankind, in the imperative, with no expiry date.",
    ],
    pullQuote: {
      text: "And proclaim Hajj among mankind. They will come to you on foot and on every lean camel.",
      source: "Surah Al-Hajj 22:27",
    },
  },
  {
    id: "house",
    index: "II",
    kicker: "The House",
    title: "A shrine on a ridge that nobody owns",
    basis: "Qur'an",
    image: "/images/kaaba-close.jpg",
    alt: "The Kaaba seen up close",
    arabic: "وَإِذْ بَنَىٰ إِبْرَاهِيمُ وَإِسْمَاعِيلُ رَبَّ الْبَيْتِ",
    paragraphs: [
      "Every pilgrimage needs a place it points toward. For Islam that place is a low black cube in a valley that has no river, no sea, no farm and, in summer, no shade for forty degrees.",
      "When Ibrahim and his son Isma'il raised it, they did not build it for themselves. They raised it while working for wages that belonged to someone else, in a place where the nearest settlement was a tent of traders. Then they asked for the only thing they actually wanted.",
      "\u201cOur Lord, accept this from us. Indeed, You are the Hearing, the Knowing.\u201d",
      "The building was the easy part. What they handed forward was a direction. A point on the globe that anybody, anywhere, could stand in front of, and the direction they would face for the rest of their life. The House does not belong to a person. It does not even belong to a nation — it belongs to whoever turns toward it.",
    ],
    pullQuote: {
      text: "Our Lord, accept this from us. Indeed, You are the Hearing, the Knowing.",
      source: "Surah Al-Ibrahim 14:40",
    },
  },
  {
    id: "hajar",
    index: "III",
    kicker: "The valley",
    title: "A mother, a baby, and a mountain that answered",
    basis: "Accounts of the Salaf",
    basisAlso: "Qur'an",
    image: "/images/madinah-dome.jpg",
    alt: "The green dome of the Prophet's Mosque in Madinah",
    paragraphs: [
      "Leave the two hills of Safa and Marwa and you find the story the whole rite is built on. A woman had been left in a valley with an infant, no water and no caravan. She did not choose the spot. She was abandoned in it.",
      "And then she ran.",
      "Between those two hills — the same two you will walk seven times — Hajar searched, at a pace between walking and running, until the sand wore through her heels. She was not looking for water for herself. She was looking for her son.",
      "Between her feet and the ground, Allah gave her a spring. Jabal al-Rahmah — the Mountain of Mercy — is called that because of what happened in its shadow. And because the answer came out of the ground under her, the well that opened there was given a name that means both mercy and an emotion: Zamzam.",
      "Every time you drink from Zamzam, you are drinking at the answer to a question asked by a desperate woman. That is why the water is free, and why it is free for everyone.",
    ],
    pullQuote: {
      text:
        "Run between the two hills, as you ran before, O Hajar — the run of one seeking water in the valley.",
      source: "Sahih al-Bukhari 3190",
    },
  },
  {
    id: "empty",
    index: "IV",
    kicker: "The years between",
    title: "The lighthouse nobody tended",
    basis: "Accounts of the Salaf",
    image: "/images/islamic-tiles.jpg",
    alt: "Islamic geometric tile patterns",
    paragraphs: [
      "Isma'il grew up, married, and had twelve sons. The Quraysh of later Makkah descend from his youngest, Adnan. For a while, the valley had a family in it and a House on the ridge and a spring at the bottom. That was the whole arrangement, and it worked.",
      "Then the numbers moved. Other tribes came through — Jurhum among them — and the arrangement broke down. Isma'il's descendants were pushed out of Makkah, the spring of Zamzam was sealed over with rubble, and the House was left standing but empty.",
      "And then it stood empty for centuries.",
      "Think about that. It stood empty for centuries. A building with no roof, no doors, no caretaker and no congregation, in a valley that floods. The Qur'an describes the penalty for the people of the valley in the harshest terms — but the structure itself was never described as abandoned to ruin. It was kept. Held open. Left as a marker on a hill, pointing at something, for a nation that did not exist yet.",
      "The building was not the worship. The building was the invitation.",
    ],
    pullQuote: {
      text: "They sought to extinguish the light of Allah with their mouths, while Allah was completing His light.",
      source: "Surah At-Tahrim 66:8",
    },
  },
  {
    id: "hira",
    index: "V",
    kicker: "The mountain",
    title: "Sixty thousand messengers, one valley",
    basis: "Hadith",
    basisAlso: "Qur'an",
    image: "/images/hajj-flight.jpg",
    alt: "Passengers travelling to Saudi Arabia for Hajj",
    paragraphs: [
      "By the time the Prophet ﷺ was forty, he had spent years in a cave on Jabal al-Nur, alone, negotiating on behalf of everyone. In the month of Ramadan, in one of the last ten nights of that year, an angel woke him and put a tablet in front of him. Read. He said I cannot read. It happened three times.",
      "\u201cRead, in the name of your Lord who created. He created man from a hanging clot. Read, and your Lord is the most generous — He taught man by the pen, taught man what he did not know.\u201d",
      "The pen is the technology of his era. He was given the pen. Everything else in the revelation — the law, the mercy, the arithmetic of inheritance — flows from a man who had just learned how to write.",
      "And in the same breath, the command. Hajj. The Prophet ﷺ never performed it as a tourist. He performed it as the man who had been told what it was for.",
    ],
    pullQuote: {
      text:
        "Read, in the name of your Lord who created. He created man from a hanging clot.",
      source: "Surah Al-Alaq 96:1–2",
    },
  },
  {
    id: "rebuild",
    index: "VI",
    kicker: "The rebuild",
    title: "He lifted the Kaaba with his own two hands",
    basis: "Hadith",
    image: "/images/kaaba-hero.jpg",
    alt: "Tawaf around the Kaaba at night",
    paragraphs: [
      "When the Quraysh came to rebuild the Kaaba, they nearly went to war over who would place the cornerstone. The clans each wanted the honour. The tie was broken by asking the next man to walk in blindfolded and place the stone — and the Prophet ﷺ walked in blindfolded, and did it. His hand stayed over the stone until he had laid it.",
      "Then they raised the walls together, standing shoulder to shoulder, building the House of Allah as one body. Ibrahim and Isma'il had done the same, and their supplication had been the acceptance of the work, not the credit for it.",
      "Somewhere in that same era, on the night the Prophet ﷺ told them about the Night of Power, the Kaaba was raised four hundred fathoms into the air and then returned exactly where it stood. Ibrahim slept through the night and woke up to find it back in place. The Muslims of Makkah came to him and told him what they had seen.",
      "He answered them with one sentence, and it is the reason the whole pilgrimage exists: \u201cYes, it was Allah's doing.\u201d",
    ],
    pullQuote: {
      text:
        "\u201cIndeed, it was Allah's doing.\u201d And He did not destroy the House after they rebuilt it — He lifted it.",
      source: "Sahih al-Bukhari 3199",
    },
  },
  {
    id: "mina",
    index: "VII",
    kicker: "The camp",
    title: "A city that assembles itself once a year",
    basis: "Hadith",
    image: "/images/masjid-al-haram-night.jpg",
    alt: "Masjid al-Haram lit up at night",
    paragraphs: [
      "There is no permanent address for most of the people who will live in Mina during Hajj. They arrive in buses, in hired cars, in convoys. They carry tents, mats, water bottles and a cooler of food, and they choose a patch of sand in a valley and call it theirs for five nights.",
      "For those five nights, Mina is the largest temporary settlement on the planet. Languages that have nothing to do with each other share one valley. The noise is constant. And the Prophet ﷺ told his companions to be gentle with one another in it, because not everybody there is a believer yet.",
      "He also made the days of Tashriq long on purpose. After the pressure of Arafah and the stoning and the sacrifice, he gave his community three days with no pillar, no obligation and no count. Just dhikr, and dua, and time.",
      "That is the shape of the whole thing, in miniature: a hard act of obedience, and then a gift of unscheduled days.",
    ],
    pullQuote: {
      text: "Every believer, on the Day of Arafah, is forgiven; and the believer between today and tomorrow is also forgiven.",
      source: "Sunan at-Tirmidhi",
    },
  },
  {
    id: "arafa",
    index: "VIII",
    kicker: "The day",
    title: "The largest congregation that has ever stood in one place",
    basis: "Hadith",
    image: "/images/haram-night.jpg",
    alt: "Pilgrims standing in prayer around Masjid al-Haram",
    paragraphs: [
      "On the ninth of Dhul Hijjah, after the midday prayer, two or three million people stand in the same stretch of ground facing the same direction. Some of them are seventy years old. Some of them are eighteen. Some of them travelled twenty-eight hours in a bus. Most of them will not meet another person in that crowd and will never know who stood next to them.",
      "And all of them are doing the same thing at the same time: asking.",
      "The Prophet ﷺ said that the supplication of the Day of Arafah is the best supplication of any day of the year. He stood there until the sun was about to touch the horizon, and he repeated his own supplication — asking Allah for forgiveness by name, and mercy by name, because a man who has spent a lifetime asking for small things does not suddenly become eloquent in the biggest moment of his life.",
      "Then, as the sun sets, they move. Two or three million people stand up and walk to the same next place, in the same direction, in the same silence, at the same time. On the Day of Resurrection they will be resurrected in that order, walking behind one another into Paradise.",
    ],
    pullQuote: {
      text:
        "On the Day of Resurrection they will be resurrected in that order — walking behind one another into Paradise.",
      source: "Sahih al-Bukhari 3296",
    },
  },
  {
    id: "always",
    index: "IX",
    kicker: "Why it still runs",
    title: "The labels changed. The shape did not.",
    basis: "Qur'an",
    image: "/images/masjid-an-nabawi.jpg",
    alt: "The Prophet's Mosque in Madinah",
    paragraphs: [
      "Pilgrims no longer come on lean camels. They come on chartered aircraft, in hotel lifts, in electric buses with air conditioning and water bottles handed out at the gate. The tent is a tent. The jamrah has a barrier around it. There is a hospital within walking distance of the jamrah in Mina, and it treats tens of thousands of people a day.",
      "None of that is an argument against the rite. It is the answer to it. The whole point of a rite is that it survives the century it was given in.",
      "What has not changed is the shape of the thing: one valley, one direction, one day, and the same question asked by millions of people who have never met and will not meet.",
      "It can be performed in two hours, it can be repeated as often as you like, and it does not require a scholarship to understand. Every instruction in it was given once, in plain speech, to a community that was mostly poor and mostly illiterate — which is the strongest argument anyone has ever made for doing exactly what it says.",
    ],
    pullQuote: {
      text:
        "Hajj is Arafah.",
      source: "Jami' at-Tirmidhi — three words that contain the whole pilgrimage",
    },
  },
];

export interface StoryTimelineEntry {
  icon: LucideIcon;
  era: string;
  title: string;
  body: string;
}

/**
 * A short "what this means on the ground" note per chapter, so the same
 * narrative can be read through the lens of Hajj or Umrah.
 */
export const STORY_PRACTICE: Record<
  string,
  Record<"hajj" | "umrah", string>
> = {
  call: {
    hajj: "The call goes out roughly a year ahead, and in Pakistan the government scheme, the lottery and the departure schedule are all built around it. Everything you do between now and then is preparation for a fixed date.",
    umrah: "There is no lottery and no fixed date. The call is open now, and it stays open all year — which is exactly why most people begin with Umrah long before they think of Hajj.",
  },
  house: {
    hajj: "You will stand in front of this building on the tenth, the twelfth and the thirteenth of Dhul Hijjah at minimum. Learn to recognise its shape now, because you will be too far away and too crowded to appreciate it later.",
    umrah: "Two hours is all it takes to walk the perimeter of the same building. Most pilgrims see the Kaaba up close for the first time and realise they have been looking at a photograph of a wall in their own living room.",
  },
  hajar: {
    hajj: "The sa'i is optional after the eighth in the Hanafi position, but performing it before Hajj is a fiercely followed sunnah that empties your ihram and gives you a clean pilgrimage.",
    umrah: "These two hills are where you will spend forty-five minutes of your Umrah. Walk them slowly. You are retracing a woman who ran for her son.",
  },
  empty: {
    hajj: "The years between the emptying of the House and the arrival of the Prophet ﷺ are the years you are living through now — between deciding and departing. Fill them the way they were filled: with intention, saving, and learning.",
    umrah: "If your House has been standing empty for years, so has the habit. A short Umrah is the cheapest way to restart it.",
  },
  hira: {
    hajj: "He learned to write at forty, and then carried a whole community's law. What he did with it is the reason the rites you are about to perform are recorded in plain language instead of being left to memory.",
    umrah: "Because the rites are plain language, you can learn all of them in an afternoon. Read them once more before you travel, then stop reading and start doing.",
  },
  rebuild: {
    hajj: "Mina is a tent city on sand. Whatever your hotel in Makkah looks like, it is not where you will be sleeping for five of the six nights.",
    umrah: "Mina and Arafah are irrelevant to you — but the same discipline of rebuilding applies: a House that stood empty for centuries did not fill itself.",
  },
  mina: {
    hajj: "Carried as lightly as possible. Five nights of sleeping on the ground with a bag that holds everything you own for the trip.",
    umrah: "Two or three hours on your feet in a crowd. Comfortable shoes matter more than any other single item in your bag.",
  },
  arafa: {
    hajj: "This is the day the whole calendar is built around. Ask Allah for what you actually want, not for the trip.",
    umrah: "Arafah is not part of your Umrah. But the dua that is answered there — Allahumma inni zalamtu nafsi zulman kathira — belongs to you whenever you say it.",
  },
  always: {
    hajj: "Rituals that have survived fourteen centuries have survived fourteen reforms of everything around them. That is a very strong argument for following them exactly as they are.",
    umrah: "Perform one Umrah before you attempt Hajj. Almost every seasoned pilgrim says the same thing: they wish they had done the short one first.",
  },
};

export const STORY_TIMELINE: StoryTimelineEntry[] = [
  {
    icon: Star,
    era: "The first revelation",
    title: "610 CE",
    body: "In the cave of Hira, the Prophet ﷺ is given the pen, and with it the command to proclaim Hajj among mankind.",
  },
  {
    icon: Handshake,
    era: "The cornerstone",
    title: "c. 605 CE",
    body: "The Quraysh rebuild the Kaaba. The Prophet ﷺ places the Black Stone, and the House goes up as one body's work.",
  },
  {
    icon: Flame,
    era: "The first Hajj",
    title: "632 CE",
    body: "The Prophet ﷺ performs Hajj as the leader of a community of just over a hundred thousand people. He delivers the sermon, teaches the rites, and sends the Companions out as teachers.",
  },
  {
    icon: Compass,
    era: "The route opens",
    title: "Modern era",
    body: "Hundreds of thousands make the road each year. The same five pillars, the same three days of Tashriq, the same day at Arafah.",
  },
];

export const STORY_QUICK_FACTS = [
  { value: "1", label: "House of Allah" },
  { value: "7", label: "Circuits of tawaf" },
  { value: "53", label: "Pebbles in Hajj" },
  { value: "1", label: "Day at Arafah" },
];