import {
  Backpack,
  FileText,
  HeartPulse,
  Luggage,
  MoonStar,
  Shirt,
  TentTree,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { Journey } from "@/components/journey/journey-toggle";

export interface PackingItem {
  id: string;
  label: string;
  note?: string;
  /** Missing this on the ground is genuinely painful. */
  essential?: boolean;
  journeys: Journey[];
}

export interface PackingCategory {
  id: string;
  title: string;
  kicker: string;
  icon: LucideIcon;
  intro: string;
  items: PackingItem[];
}

export const PACKING_CATEGORIES: PackingCategory[] = [
  {
    id: "documents",
    title: "Documents & money",
    kicker: "Get this wrong, and you do not fly",
    icon: FileText,
    intro:
      "Everything here is checked repeatedly — at the airline, at the border, at the Haram. Carry the originals in your hand luggage, never in the hold.",
    items: [
      {
        id: "passport",
        label: "Passport valid for 8+ months",
        note: "Saudi Arabia requires six months beyond your return date, plus blank pages.",
        essential: true,
        journeys: ["hajj", "umrah"],
      },
      {
        id: "visa",
        label: "Umrah or Hajj visa",
        note: "Arrange through an authorised agent. Government-scheme pilgrims use the official quota route.",
        essential: true,
        journeys: ["hajj", "umrah"],
      },
      {
        id: "vaccines",
        label: "Meningitis, polio and seasonal vaccination certificates",
        note: "Required at immigration. Check the current Saudi health requirements a month before you fly — they are updated.",
        essential: true,
        journeys: ["hajj", "umrah"],
      },
      {
        id: "copies",
        label: "Two photocopy sets of every document",
        note: "One in your hand luggage, one in the bag you ship or leave at home. A WhatsApp photo of each page is your backup.",
        essential: true,
        journeys: ["hajj", "umrah"],
      },
      {
        id: "insurance",
        label: "Travel insurance with medical cover",
        note: "Not optional in practice. Hajj season has the busiest emergency rooms on earth. Declare pre-existing conditions.",
        essential: true,
        journeys: ["hajj", "umrah"],
      },
      {
        id: "sar-cash",
        label: "Saudi Riyals in cash",
        note: "Small denominations. Food, water, phone credit and pharmacy items are cash.",
        essential: true,
        journeys: ["hajj", "umrah"],
      },
      {
        id: "cards",
        label: "Two cards on two different banks",
        note: "Keep them in two separate places. A single blocked card in the Haram is a bad afternoon.",
        journeys: ["hajj", "umrah"],
      },
      {
        id: "currency-pkr",
        label: "Pakistani Rupees for the return",
        note: "ATMs on the Saudi side frequently decline foreign cards. Get what you need before you land in Jeddah.",
        journeys: ["hajj", "umrah"],
      },
      {
        id: "agent-contact",
        label: "Your group leader's number, saved offline",
        note: "Also the number of your hotel in Makkah, your airline, and the Saudi emergency number 911.",
        essential: true,
        journeys: ["hajj", "umrah"],
      },
      {
        id: "zamzam-bottle",
        label: "A durable Zamzam bottle",
        note: "The Prophet ﷺ drank Zamzam. Bring a proper bottle rather than buying a plastic one from a street vendor.",
        journeys: ["hajj", "umrah"],
      },
    ],
  },
  {
    id: "ihram",
    title: "Ihram & clothing",
    kicker: "Nothing stitched, nothing scented",
    icon: Shirt,
    intro:
      "Pack more white than you think you need. You will want a dry sheet for the tawaf and a clean one for the days in Mina.",
    items: [
      {
        id: "ihram-sheets",
        label: "Two unstitched white cotton sheets",
        note: "One to travel in, one spare. Cotton dries fast; polyester does not.",
        essential: true,
        journeys: ["hajj", "umrah"],
      },
      {
        id: "ihram-cloak",
        label: "Unstitched head-cloth or turban",
        note: "A headband is permitted because it involves no stitching. A knitted cap is not.",
        journeys: ["hajj", "umrah"],
      },
      {
        id: "spare-ihram",
        label: "A spare sheet for Hajj",
        note: "In Mina, five days in one sheet becomes a problem. Bring a second and change daily.",
        essential: true,
        journeys: ["hajj"],
      },
      {
        id: "sleepwear",
        label: "Night clothes for after the haircut",
        note: "Your ihram ends, your normal clothes begin. Pack them separately so you can find them fast.",
        essential: true,
        journeys: ["hajj", "umrah"],
      },
      {
        id: "abaya",
        label: "Women: an abaya or long outer layer for tawaf",
        note: "Modest dress is required outside the Haram as well. A headscarf is required; the face stays uncovered.",
        essential: true,
        journeys: ["hajj", "umrah"],
      },
      {
        id: "sandals",
        label: "Sandals that slip on and off without hands",
        note: "In the tawaf and sa'i your hands are busy with your phone, your Qur'an and your water. Elastic or Velcro straps save you.",
        essential: true,
        journeys: ["hajj", "umrah"],
      },
      {
        id: "warm-layer",
        label: "A warm layer for Mina at night",
        note: "December to February nights in Mina drop close to freezing, and the tents do not insulate.",
        essential: true,
        journeys: ["hajj"],
      },
      {
        id: "sun-hat",
        label: "A wide-brimmed hat or cap for the sun",
        note: "Anything with no brim on it. No stitched brim, no ribbons.",
        journeys: ["hajj", "umrah"],
      },
      {
        id: "prayer-mat",
        label: "A compact prayer mat",
        note: "You will pray in the open air on sand, on rock, and on the shoulder of a jamrah.",
        essential: true,
        journeys: ["hajj", "umrah"],
      },
    ],
  },
  {
    id: "health",
    title: "Health & medication",
    kicker: "The single most common regret",
    icon: HeartPulse,
    intro:
      "Two million people arrive with the same three ailments. Almost all of it is preventable with what is on this list.",
    items: [
      {
        id: "prescriptions",
        label: "All prescriptions, plus double the days",
        note: "Bring the original boxes, not loose tablets. Pharmacy names abroad are unrecognisable.",
        essential: true,
        journeys: ["hajj", "umrah"],
      },
      {
        id: "ors",
        label: "Oral rehydration salts",
        note: "Dehydration and food poisoning account for most of the illness in Mina. One sachet in every bottle.",
        essential: true,
        journeys: ["hajj", "umrah"],
      },
      {
        id: "paracetamol",
        label: "Paracetamol and an antacid",
        note: "For the headaches that come from heat, sleep loss and standing in the sun for eleven hours.",
        essential: true,
        journeys: ["hajj", "umrah"],
      },
      {
        id: "antidiarrheal",
        label: "Anti-diarrhoeal and anti-sickness tablets",
        note: "Pack them even if you never need them. Untreated diarrhoea in the heat is a medical emergency.",
        journeys: ["hajj", "umrah"],
      },
      {
        id: "plasters",
        label: "Plasters, blister pads and antiseptic wipes",
        note: "The sa'i path is 2.5 km of hot pavement walked five or more times.",
        journeys: ["hajj", "umrah"],
      },
      {
        id: "sanitiser",
        label: "Hand sanitiser",
        note: "Alcohol-based, small bottle. You cannot wash before every wudu in a crowd.",
        journeys: ["hajj", "umrah"],
      },
      {
        id: "sunscreen",
        label: "High-factor sunscreen and a hat",
        note: "The Arabian sun in June will burn exposed skin in twenty minutes.",
        essential: true,
        journeys: ["hajj", "umrah"],
      },
      {
        id: "insect-repellent",
        label: "Insect repellent",
        note: "Mosquitoes are aggressive in Mina in the humid weeks. Citronella patches work better than spray.",
        journeys: ["hajj", "umrah"],
      },
      {
        id: "knee-support",
        label: "Knee or ankle support",
        note: "Ramp, crowd and long distance on concrete. Not worth the risk for someone with weak knees.",
        journeys: ["hajj", "umrah"],
      },
      {
        id: "contact-lenses",
        label: "Glasses, spare contact lenses and solution",
        note: "Dust in the Jamrah is constant. Most people who wear contacts wish they had not.",
        journeys: ["hajj", "umrah"],
      },
      {
        id: "water-bottle",
        label: "Refillable bottle with a straw",
        note: "You will drink Zamzam from it and your own water from it for six days.",
        essential: true,
        journeys: ["hajj", "umrah"],
      },
      {
        id: "period-supplies",
        label: "Menstrual supplies",
        note: "Women who menstruate do not perform tawaf or sa'i until ghusl. Plan for that, and you will need more than you expect.",
        journeys: ["hajj", "umrah"],
      },
    ],
  },
  {
    id: "rites",
    title: "For the rites themselves",
    kicker: "Small things that get missed",
    icon: MoonStar,
    intro:
      "The smallest items on the whole list, and the ones most pilgrims leave behind.",
    items: [
      {
        id: "clippers",
        label: "Small clippers — not a razor",
        note: "You need this for the haircut at the end. A razor in a crowd is a needless risk of cutting someone.",
        essential: true,
        journeys: ["hajj", "umrah"],
      },
      {
        id: "mirror",
        label: "A small hand mirror",
        note: "For the haircut, and for checking your ihram is correct before you begin.",
        journeys: ["hajj", "umrah"],
      },
      {
        id: "shoe-bag",
        label: "A bag for your shoes",
        note: "You carry them through the whole tawaf and sa'i. A plastic shoe bag with a drawstring is the standard solution.",
        essential: true,
        journeys: ["hajj", "umrah"],
      },
      {
        id: "plastic-bags",
        label: "Heavy-duty plastic bags",
        note: "To keep soiled clothes away from the clean ones in a rucksack, and to carry purchases.",
        journeys: ["hajj", "umrah"],
      },
      {
        id: "quran",
        label: "A small Qur'an",
        note: "The one you will read in the shade of the Kaaba between circuits.",
        essential: true,
        journeys: ["hajj", "umrah"],
      },
      {
        id: "tasbih",
        label: "Tasbih for the tawaf dhikr",
        note: "Thirty-three times after every seven circuits. A finger counter works too.",
        journeys: ["hajj", "umrah"],
      },
      {
        id: "notebook",
        label: "A notebook and pen",
        note: "Names, phone numbers, standing instructions for your group. You will lose your phone at least once.",
        journeys: ["hajj", "umrah"],
      },
      {
        id: "pebble-bag",
        label: "A small bag for pebbles",
        note: "For collecting them from Muzdalifah, and for keeping count across three days.",
        journeys: ["hajj"],
      },
      {
        id: "mats-mina",
        label: "Sleeping mat or ground sheet",
        note: "Arafah and Muzdalifah are slept on bare ground. Bring something more substantial than a bedsheet.",
        essential: true,
        journeys: ["hajj"],
      },
      {
        id: "headphones",
        label: "Headphones",
        note: "For the Quran recitation and adhkar you will want to hear while walking the last two kilometres of the sa'i.",
        journeys: ["hajj", "umrah"],
      },
    ],
  },
  {
    id: "mina",
    title: "Life in Mina",
    kicker: "Hajj only — five nights on sand",
    icon: TentTree,
    intro:
      "Mina is a temporary city built for two to three million people. Pack as if you are moving house for a week, because you are.",
    items: [
      {
        id: "sleeping-bag",
        label: "A lightweight sleeping bag",
        note: "Better than sheets, which blow away in the wind across the valley floor.",
        essential: true,
        journeys: ["hajj"],
      },
      {
        id: "stool",
        label: "A folding stool",
        note: "Sitting on the sand is how you get a spine-shaped ache by day three.",
        journeys: ["hajj"],
      },
      {
        id: "water-reserve",
        label: "Three refillable bottles",
        note: "You will not find a Zamzam station closer than a ten-minute walk in some parts of Mina.",
        essential: true,
        journeys: ["hajj"],
      },
      {
        id: "hand-fan",
        label: "A small hand fan or battery fan",
        note: "Portable fans are permitted in the tent and are the single most-sought item in Mina.",
        essential: true,
        journeys: ["hajj"],
      },
      {
        id: "snacks",
        label: "Dates, nuts, biscuits and electrolyte sachets",
        note: "Eat light. The stomach trouble that ruins Mina days is nearly always self-inflicted.",
        essential: true,
        journeys: ["hajj"],
      },
      {
        id: "earplugs",
        label: "Earplugs and an eye mask",
        note: "Five nights in a tent next to two million people. This is the sleep upgrade.",
        journeys: ["hajj"],
      },
      {
        id: "rucksack",
        label: "A day rucksack with straps",
        note: "Not a shoulder bag. Both shoulders, both hands free, and it closes over your chest.",
        essential: true,
        journeys: ["hajj"],
      },
      {
        id: "cooler",
        label: "A small cooler with ice packs",
        note: "Also carries your qurbani meat back to your tent if you have room in the fridge.",
        journeys: ["hajj"],
      },
      {
        id: "detergent",
        label: "Laundry soap sheets or a small bar",
        note: "Mina has no dry cleaner and no laundrette. Wash clothes in the sink at night.",
        journeys: ["hajj"],
      },
      {
        id: "medicines-mina",
        label: "Extra supplies for foot and skin care",
        note: "Cold sores, chafing and blisters all peak on days three and four. Antiseptic and a spare pair of socks fix most of it.",
        journeys: ["hajj"],
      },
    ],
  },
  {
    id: "power",
    title: "Phones, power & staying connected",
    kicker: "The Haram has 2,500 cell towers. You will still get lost.",
    icon: Zap,
    intro:
      "Your phone is your map, your ticket home and your link to the people you promised to keep up with. Protect it.",
    items: [
      {
        id: "powerbank",
        label: "Power bank under 100Wh",
        note: "Larger ones are confiscated at security. Carry it in your hand luggage, never in the hold.",
        essential: true,
        journeys: ["hajj", "umrah"],
      },
      {
        id: "cables",
        label: "Two charging cables and an adapter",
        note: "Saudi Arabia uses Type G, the same as the UK and Pakistan. A multi-adapter covers everything.",
        essential: true,
        journeys: ["hajj", "umrah"],
      },
      {
        id: "waterproof-pouch",
        label: "A waterproof phone pouch",
        note: "For Arafah and Muzdalifah, where there is no shelter if it turns.",
        journeys: ["hajj", "umrah"],
      },
      {
        id: "esim",
        label: "eSIM or local SIM arranged in advance",
        note: "Buying a SIM at the airport works but costs more and eats an hour. Know your data plan before you fly.",
        essential: true,
        journeys: ["hajj", "umrah"],
      },
      {
        id: "offline-maps",
        label: "Offline maps of Makkah and Mina",
        note: "Download them before you fly. The routes inside Mina are not on most maps.",
        essential: true,
        journeys: ["hajj", "umrah"],
      },
      {
        id: "group-chat",
        label: "One shared group chat and one meeting point",
        note: "Agree a landmark and a time before you go in. The single most useful sentence of the whole trip.",
        essential: true,
        journeys: ["hajj", "umrah"],
      },
      {
        id: "second-phone",
        label: "A second, cheap phone for Hajj",
        note: "Cheap relative to losing your only phone in three million people. Keep a note of your IMEI.",
        journeys: ["hajj"],
      },
    ],
  },
  {
    id: "hygiene",
    title: "Toiletries & hygiene",
    kicker: "Unscented, and in small bottles",
    icon: Luggage,
    intro:
      "Scented products are prohibited while you are in ihram, and a shared bathroom on Hajj has no room for anything large.",
    items: [
      {
        id: "unscented",
        label: "Unscented soap and shampoo",
        note: "Fragrance is prohibited in the state of ihram. Unscented removes the entire question.",
        essential: true,
        journeys: ["hajj", "umrah"],
      },
      {
        id: "shower-cap",
        label: "Shower cap",
        note: "Long hair plus a shared shower is a bad evening. It also keeps your hair dry for the tawaf.",
        journeys: ["hajj", "umrah"],
      },
      {
        id: "towel",
        label: "One quick-dry towel",
        note: "A full bath towel is dead weight in a rucksack.",
        journeys: ["hajj", "umrah"],
      },
      {
        id: "wipes",
        label: "Wet wipes",
        note: "The Haram and Mina have thousands of them. Also useful for wudu when there is no time to find a tap.",
        essential: true,
        journeys: ["hajj", "umrah"],
      },
      {
        id: "toothbrush",
        label: "Toothbrush and a dry miswak",
        note: "Use the miswak dry, before wudu, for the sunnah. Do not overthink this one.",
        journeys: ["hajj", "umrah"],
      },
      {
        id: "nail-clipper",
        label: "Nail clipper in your hand luggage",
        note: "You may not cut nails or hair while in ihram, and the airport is not the place to be without one.",
        journeys: ["hajj", "umrah"],
      },
      {
        id: "first-aid",
        label: "A small first-aid kit",
        note: "Plasters, antiseptic, antihistamine, a crepe bandage and any personal remedy you swear by.",
        journeys: ["hajj", "umrah"],
      },
      {
        id: "spare-contact",
        label: "A spare pair of underwear and socks per day",
        note: "Sweating through the day in a Haram is unavoidable. Socks matter more than you expect.",
        journeys: ["hajj", "umrah"],
      },
    ],
  },
  {
    id: "after",
    title: "Coming home",
    kicker: "The part nobody thinks about",
    icon: Backpack,
    intro:
      "You will land tired, sunburnt and unable to sleep. Decide now what you want to walk into.",
    items: [
      {
        id: "eid-outfit",
        label: "An Eid outfit",
        note: "Pakistani families will be celebrating at home. Land in something you are glad to be seen in.",
        journeys: ["hajj"],
      },
      {
        id: "gifts",
        label: "Small gifts from Makkah",
        note: "Dates, Zamzam, oud, a prayer mat. Cheaper there than anywhere and the reason people go twice.",
        journeys: ["hajj", "umrah"],
      },
      {
        id: "zamzam-home",
        label: "A plan for the Zamzam you bring back",
        note: "Distribute it. It is sunnah to share it with your family and neighbours, and storing it for years is not the spirit of it.",
        journeys: ["hajj", "umrah"],
      },
      {
        id: "rest-plan",
        label: "Two clear days at home with no schedule",
        note: "The tiredness after Arafah is real and physical. Do not plan a wedding on your return day.",
        journeys: ["hajj"],
      },
      {
        id: "savings-review",
        label: "The next savings target",
        note: "This is the moment to set the next goal while the intention is still warm.",
        journeys: ["hajj", "umrah"],
      },
    ],
  },
];

export const PACKING_INTRO: Record<
  Journey,
  { headline: string; intro: string; stats: { value: string; label: string }[] }
> = {
  hajj: {
    headline: "What goes in the bag for Hajj",
    intro:
      "Five nights in a tent on sand, 2.5 km of sa'i walked five times, and two to three million people. This is the list that survives that. Tick items off as you pack — your progress is saved on this device.",
    stats: [
      { value: "6", label: "Nights away" },
      { value: "5", label: "Nights on the ground" },
      { value: "2.5", label: "km of sa'i" },
      { value: "53", label: "Pebbles thrown" },
    ],
  },
  umrah: {
    headline: "What goes in the bag for Umrah",
    intro:
      "Three hours of rites in a crowd the size of a city, and a journey on top. Pack light and pack it all — you will not want to buy a clippers in the Haram. Your progress is saved on this device.",
    stats: [
      { value: "3", label: "Rites to perform" },
      { value: "2–3", label: "Hours standing" },
      { value: "2.5", label: "km of sa'i" },
      { value: "7", label: "Circuits of tawaf" },
    ],
  },
};

export const PACKING_LABELS: Record<Journey, string> = {
  hajj: "Hajj packing list",
  umrah: "Umrah packing list",
};