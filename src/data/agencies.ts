import {
  BadgeCheck,
  CalendarClock,
  Hotel,
  Plane,
  ShieldAlert,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { Journey } from "@/components/journey/journey-toggle";

export interface PackageTier {
  id: string;
  name: string;
  priceFromPKR: number;
  priceToPKR?: number;
  duration: string;
  departures: string;
  makkah: string;
  madinah: string;
  meals: string;
  transport: string;
  guide: string;
  inclusions: string[];
  note?: string;
}

export interface TravelAgency {
  id: string;
  name: string;
  city: string;
  established: number;
  licence: string;
  rating: number;
  reviews: number;
  phone: string;
  whatsapp: string;
  email: string;
  website: string;
  badges: string[];
  summary: string;
  hajj: PackageTier[];
  umrah: PackageTier[];
}

export const AGENCIES: TravelAgency[] = [
  {
    id: "noor-e-haram",
    name: "Noor-e-Haram Travel & Tours",
    city: "Lahore",
    established: 2009,
    licence: "MoR / Hajj & Umrah — licence no. H-1187",
    rating: 4.7,
    reviews: 412,
    phone: "+92 42 3577 1187",
    whatsapp: "923001112187",
    email: "booking@nooreharam.example.pk",
    website: "nooreharam.example.pk",
    badges: ["Government quota", "Direct Makkah office", "Family groups"],
    summary:
      "The largest allocation of this list and the most group departures. Strongest if you want to travel with people from your own city, because the majority of their groups assemble in Lahore and Rawalpindi.",
    hajj: [
      {
        id: "neh-h1",
        name: "Economy",
        priceFromPKR: 685000,
        priceToPKR: 790000,
        duration: "24 days",
        departures: "Expected departures: May–July, dates announced on quota allocation",
        makkah: "3-star, 900 m from the Haram",
        madinah: "3-star, 700 m from Masjid an-Nabawi",
        meals: "Breakfast and dinner daily",
        transport: "Shared coach throughout, with an AC bus for the Haram transfers",
        guide: "One Pakistani muallim per 40 pilgrims",
        inclusions: [
          "Umrah visa and Hajj permit",
          "Return economy airfare via Istanbul or Doha",
          "Makkah and Madinah hotels with daily buffet",
          "Full ground transport in Saudi Arabia",
          "Ziarat of Madinah",
          "Ihram, a prayer mat and a guide booklet",
        ],
        note: "Quota dates are not guaranteed until the lottery and allocation are published.",
      },
      {
        id: "neh-h2",
        name: "Comfort",
        priceFromPKR: 895000,
        priceToPKR: 1080000,
        duration: "26 days",
        departures: "Expected departures: May–June",
        makkah: "4-star, 500 m from the Haram",
        madinah: "4-star, 400 m from Masjid an-Nabawi",
        meals: "Breakfast, lunch and dinner",
        transport: "Comfortable coach, smaller groups of 25",
        guide: "One Pakistani muallim per 25 pilgrims",
        inclusions: [
          "Everything in Economy",
          "Closer hotel distances",
          "Three daily meals",
          "Laundry during the stay in Mina",
          "Dedicated group leader from Pakistan",
        ],
      },
      {
        id: "neh-h3",
        name: "Premium",
        priceFromPKR: 1350000,
        priceToPKR: 1850000,
        duration: "28 days",
        departures: "Expected departures: late May–June",
        makkah: "5-star, 150 m from the Haram",
        madinah: "5-star, 250 m from Masjid an-Nabawi",
        meals: "All meals, including options at the Mina camp",
        transport: "Private coach, groups of 15",
        guide: "One muallim per 15 pilgrims",
        inclusions: [
          "Everything in Comfort",
          "Hotel within walking distance of the Haram",
          "Private transport throughout",
          "Villa or tent upgrade in Mina",
          "Direct-airfare option on selected carriers",
        ],
      },
    ],
    umrah: [
      {
        id: "neh-u1",
        name: "Short Umrah",
        priceFromPKR: 165000,
        priceToPKR: 225000,
        duration: "7 days",
        departures: "Weekly, every Thursday from Lahore",
        makkah: "3-star, 900 m from the Haram",
        madinah: "3-star, ziarat included",
        meals: "Breakfast and dinner",
        transport: "Shared coach",
        guide: "One Urdu-speaking guide",
        inclusions: [
          "Umrah visa and insurance",
          "Return airfare",
          "Hotels in Makkah and Madinah",
          "Ziarat of Madinah",
        ],
      },
      {
        id: "neh-u2",
        name: "Ramadan Umrah",
        priceFromPKR: 340000,
        priceToPKR: 425000,
        duration: "12 days",
        departures: "Departures through Ramadan, filling fast",
        makkah: "4-star, 400 m from the Haram",
        madinah: "4-star, 350 m from Masjid an-Nabawi",
        meals: "Breakfast, lunch and dinner",
        transport: "Comfortable coach, groups of 30",
        guide: "One muallim per 30 pilgrims",
        inclusions: [
          "Everything in Short Umrah",
          "Hotel inside the Umrah season dates",
          "Iftar arrangement on request",
          "Laundry and daily breakfast in Makkah",
        ],
        note: "An Umrah in the last ten nights of Ramadan is worth planning a year ahead.",
      },
    ],
  },
  {
    id: "makkah-travel",
    name: "Makkah Travel International",
    city: "Karachi",
    established: 1998,
    licence: "MoR / Hajj & Umrah — licence no. H-0932",
    rating: 4.5,
    reviews: 638,
    phone: "+92 21 3455 0932",
    whatsapp: "923003220932",
    email: "info@makkahtravel.example.pk",
    website: "makkahtravel.example.pk",
    badges: ["Since 1998", "Karachi departures", "Large group operator"],
    summary:
      "One of the older operators in Pakistan with an office in Makkah itself, which matters when something needs fixing at 2am on the eighth of Dhul Hijjah.",
    hajj: [
      {
        id: "mti-h1",
        name: "Standard",
        priceFromPKR: 715000,
        priceToPKR: 850000,
        duration: "24 days",
        departures: "Expected departures: May–July",
        makkah: "3-star, 800 m from the Haram",
        madinah: "3-star, 600 m from Masjid an-Nabawi",
        meals: "Breakfast and dinner",
        transport: "Shared coach",
        guide: "One muallim per 45 pilgrims",
        inclusions: [
          "Umrah visa and Hajj permit",
          "Return airfare via a Gulf hub",
          "Hotels in both cities",
          "Ground transport and ziarat",
        ],
      },
      {
        id: "mti-h2",
        name: "Executive",
        priceFromPKR: 1120000,
        priceToPKR: 1420000,
        duration: "27 days",
        departures: "Expected departures: May–June",
        makkah: "4-star, 350 m from the Haram",
        madinah: "4-star, 300 m from Masjid an-Nabawi",
        meals: "All meals",
        transport: "Semi-deluxe coach, groups of 30",
        guide: "One muallim per 30 pilgrims",
        inclusions: [
          "Everything in Standard",
          "Closer hotels and three meals",
          "On-ground Makkah office",
          "Emergency medical support",
        ],
      },
      {
        id: "mti-h3",
        name: "Executive Plus",
        priceFromPKR: 1680000,
        duration: "28 days",
        departures: "Expected departures: late May",
        makkah: "5-star, 100 m from the Haram",
        madinah: "5-star, 200 m from Masjid an-Nabawi",
        meals: "All meals, premium Mina camp",
        transport: "Private coach, groups of 12",
        guide: "One muallim per 12 pilgrims",
        inclusions: [
          "Everything in Executive",
          "Hotel with a view of the Haram",
          "Private transport",
          "Deluxe Mina camp",
        ],
      },
    ],
    umrah: [
      {
        id: "mti-u1",
        name: "Economy Umrah",
        priceFromPKR: 148000,
        priceToPKR: 195000,
        duration: "7 days",
        departures: "Every week from Karachi",
        makkah: "3-star, 800 m from the Haram",
        madinah: "3-star, ziarat included",
        meals: "Breakfast",
        transport: "Shared coach",
        guide: "One guide",
        inclusions: ["Visa and insurance", "Return airfare", "Both hotels", "Ziarat"],
      },
      {
        id: "mti-u2",
        name: "Ramadan Umrah",
        priceFromPKR: 385000,
        priceToPKR: 480000,
        duration: "11 days",
        departures: "Multiple Ramadan departures",
        makkah: "4-star, 250 m from the Haram",
        madinah: "4-star, 300 m from Masjid an-Nabawi",
        meals: "Breakfast and dinner",
        transport: "Semi-deluxe coach",
        guide: "One muallim per 35 pilgrims",
        inclusions: [
          "Economy Umrah plus",
          "Hotel within 250 m of the Haram",
          "On-ground Makkah office",
          "Laundry in Makkah",
        ],
      },
    ],
  },
  {
    id: "al-haram-tours",
    name: "Al-Haram Tours Pakistan",
    city: "Islamabad & Rawalpindi",
    established: 2014,
    licence: "MoR / Hajj & Umrah — licence no. H-1446",
    rating: 4.6,
    reviews: 289,
    phone: "+92 51 2345 1446",
    whatsapp: "923005551446",
    email: "hello@alharamtours.example.pk",
    website: "alharamtours.example.pk",
    badges: ["Twin-city office", "Younger groups", "WhatsApp support"],
    summary:
      "The most digitally run of this list, and the easiest to deal with over WhatsApp. Better suited to individuals and small families than to a forty-person coach.",
    hajj: [
      {
        id: "aht-h1",
        name: "Value Hajj",
        priceFromPKR: 655000,
        priceToPKR: 745000,
        duration: "23 days",
        departures: "Expected departures: May–July",
        makkah: "3-star, 1 km from the Haram",
        madinah: "3-star, 800 m from Masjid an-Nabawi",
        meals: "Breakfast and dinner",
        transport: "Shared coach",
        guide: "One muallim per 40 pilgrims",
        inclusions: [
          "Umrah visa and Hajj permit",
          "Return airfare",
          "Hotels and daily buffet",
          "Ziarat and ground transport",
        ],
        note: "The lowest figure in this comparison, and the one where hotel distance matters most.",
      },
      {
        id: "aht-h2",
        name: "Family Hajj",
        priceFromPKR: 1020000,
        priceToPKR: 1240000,
        duration: "26 days",
        departures: "Expected departures: May–June",
        makkah: "4-star, 400 m from the Haram",
        madinah: "4-star, 350 m from Masjid an-Nabawi",
        meals: "All meals",
        transport: "Coach, groups of 20",
        guide: "One muallim per 20 pilgrims",
        inclusions: [
          "Everything in Value Hajj",
          "Closer hotels and three meals",
          "Smaller groups",
          "Family rooms where available",
        ],
      },
    ],
    umrah: [
      {
        id: "aht-u1",
        name: "Basic Umrah",
        priceFromPKR: 135000,
        priceToPKR: 180000,
        duration: "6 days",
        departures: "Weekly from Islamabad and Rawalpindi",
        makkah: "3-star, 1 km from the Haram",
        madinah: "3-star",
        meals: "Breakfast",
        transport: "Shared coach",
        guide: "One guide",
        inclusions: ["Visa and insurance", "Return airfare", "Hotels", "Ziarat"],
      },
      {
        id: "aht-u2",
        name: "Couples Umrah",
        priceFromPKR: 295000,
        priceToPKR: 380000,
        duration: "9 days",
        departures: "Weekly, plus Ramadan departures",
        makkah: "4-star, 350 m from the Haram",
        madinah: "4-star, 300 m from Masjid an-Nabawi",
        meals: "Breakfast and dinner",
        transport: "Semi-deluxe coach, groups of 20",
        guide: "One muallim per 20 pilgrims",
        inclusions: [
          "Basic Umrah plus",
          "Closer hotels",
          "Two meals",
          "Airport pickup in twin cities",
        ],
      },
    ],
  },
  {
    id: "madinah-pilgrimage",
    name: "Madinah Pilgrimage Services",
    city: "Multan",
    established: 2001,
    licence: "MoR / Hajj & Umrah — licence no. H-0764",
    rating: 4.4,
    reviews: 351,
    phone: "+92 61 4510 764",
    whatsapp: "923006610764",
    email: "info@mpspilgrimage.example.pk",
    website: "mpspilgrimage.example.pk",
    badges: ["Government quota", "Southern Punjab", "Direct airline contracts"],
    summary:
      "Long-standing government-quota operator from Multan. A good fit if you are applying through the official scheme and want a well-established group rather than a new one.",
    hajj: [
      {
        id: "mps-h1",
        name: "Quota Scheme",
        priceFromPKR: 640000,
        priceToPKR: 760000,
        duration: "23 days",
        departures: "On allocation from the government",
        makkah: "3-star, 900 m from the Haram",
        madinah: "3-star, 700 m from Masjid an-Nabawi",
        meals: "Breakfast and dinner",
        transport: "Shared coach",
        guide: "One muallim per 40 pilgrims",
        inclusions: [
          "Official Hajj permit under the government scheme",
          "Return airfare",
          "Hotels in both cities",
          "Ziarat and transport",
        ],
      },
      {
        id: "mps-h2",
        name: "Quota Plus",
        priceFromPKR: 880000,
        priceToPKR: 1010000,
        duration: "25 days",
        departures: "On allocation from the government",
        makkah: "4-star, 450 m from the Haram",
        madinah: "4-star, 400 m from Masjid an-Nabawi",
        meals: "Breakfast, lunch and dinner",
        transport: "Comfortable coach, groups of 30",
        guide: "One muallim per 30 pilgrims",
        inclusions: [
          "Quota Scheme plus",
          "Closer hotels and three meals",
          "Smaller group size",
        ],
      },
    ],
    umrah: [
      {
        id: "mps-u1",
        name: "Standard Umrah",
        priceFromPKR: 140000,
        priceToPKR: 185000,
        duration: "7 days",
        departures: "Fortnightly from Multan",
        makkah: "3-star, 900 m from the Haram",
        madinah: "3-star",
        meals: "Breakfast",
        transport: "Shared coach",
        guide: "One guide",
        inclusions: ["Visa and insurance", "Return airfare", "Hotels", "Ziarat"],
      },
      {
        id: "mps-u2",
        name: "Ramadan Umrah",
        priceFromPKR: 330000,
        priceToPKR: 395000,
        duration: "10 days",
        departures: "Ramadan departures from Multan and Karachi",
        makkah: "4-star, 500 m from the Haram",
        madinah: "4-star, 400 m from Masjid an-Nabawi",
        meals: "Breakfast and dinner",
        transport: "Semi-deluxe coach",
        guide: "One muallim per 35 pilgrims",
        inclusions: ["Standard Umrah plus", "Closer hotels", "Two meals"],
      },
    ],
  },
  {
    id: "dar-al-kashmir",
    name: "Dar Al-Kashmir Tours",
    city: "Peshawar",
    established: 2016,
    licence: "MoR / Hajj & Umrah — licence no. H-1602",
    rating: 4.3,
    reviews: 176,
    phone: "+92 91 5560 602",
    whatsapp: "923009910602",
    email: "book@darkashmir.example.pk",
    website: "darkashmir.example.pk",
    badges: ["Small groups", "Women-friendly groups", "North-West departures"],
    summary:
      "Runs small, women-only and family groups, which most of the large operators do not. Departures from Peshawar and Islamabad.",
    hajj: [
      {
        id: "dak-h1",
        name: "Compact Hajj",
        priceFromPKR: 745000,
        priceToPKR: 890000,
        duration: "24 days",
        departures: "Expected departures: May–June",
        makkah: "3-star, 800 m from the Haram",
        madinah: "3-star, 600 m from Masjid an-Nabawi",
        meals: "Breakfast and dinner",
        transport: "Coach, groups of 25",
        guide: "One muallim per 25 pilgrims",
        inclusions: [
          "Umrah visa and Hajj permit",
          "Return airfare via a Gulf hub",
          "Hotels in both cities",
          "Ground transport and ziarat",
        ],
      },
      {
        id: "dak-h2",
        name: "Compact Plus",
        priceFromPKR: 1080000,
        duration: "26 days",
        departures: "Expected departures: May",
        makkah: "4-star, 400 m from the Haram",
        madinah: "4-star, 350 m from Masjid an-Nabawi",
        meals: "All meals",
        transport: "Coach, groups of 20",
        guide: "One muallim per 20 pilgrims",
        inclusions: [
          "Compact Hajj plus",
          "Closer hotels and three meals",
          "Women-only and family group options",
        ],
      },
    ],
    umrah: [
      {
        id: "dak-u1",
        name: "Group Umrah",
        priceFromPKR: 155000,
        priceToPKR: 205000,
        duration: "7 days",
        departures: "Weekly from Peshawar",
        makkah: "3-star, 800 m from the Haram",
        madinah: "3-star",
        meals: "Breakfast",
        transport: "Shared coach, groups of 25",
        guide: "One guide",
        inclusions: ["Visa and insurance", "Return airfare", "Hotels", "Ziarat"],
      },
      {
        id: "dak-u2",
        name: "Ladies Umrah",
        priceFromPKR: 265000,
        priceToPKR: 340000,
        duration: "9 days",
        departures: "Monthly ladies-only departures",
        makkah: "4-star, 400 m from the Haram",
        madinah: "4-star, 400 m from Masjid an-Nabawi",
        meals: "Breakfast and dinner",
        transport: "Semi-deluxe coach",
        guide: "One female muallim per 20 pilgrims",
        inclusions: [
          "Group Umrah plus",
          "Closer hotels and two meals",
          "Ladies-only group and female guide",
        ],
      },
    ],
  },
  {
    id: "bait-ul-mujeed",
    name: "Bait-ul-Mujeed Travel",
    city: "Faisalabad",
    established: 2005,
    licence: "MoR / Hajj & Umrah — licence no. H-0688",
    rating: 4.8,
    reviews: 224,
    phone: "+92 41 8550 688",
    whatsapp: "923004460688",
    email: "concierge@baitulmujeed.example.pk",
    website: "baitulmujeed.example.pk",
    badges: ["Premium only", "Small groups", "Concierge support"],
    summary:
      "Premium-priced and deliberately small. If you are travelling with elderly parents or a disabled family member, the flexibility is the product.",
    hajj: [
      {
        id: "bm-h1",
        name: "Signature",
        priceFromPKR: 1450000,
        priceToPKR: 1950000,
        duration: "28 days",
        departures: "Expected departures: late May–June",
        makkah: "5-star, 120 m from the Haram",
        madinah: "5-star, 200 m from Masjid an-Nabawi",
        meals: "All meals",
        transport: "Private coach, groups of 12",
        guide: "One muallim per 12 pilgrims",
        inclusions: [
          "Umrah visa and Hajj permit",
          "Business-class sector airfare option",
          "Hotels within walking distance of both masjid",
          "Wheelchair and mobility support on request",
          "Attendant for elderly pilgrims",
        ],
        note: "The only option on this list with dedicated mobility support.",
      },
    ],
    umrah: [
      {
        id: "bm-u1",
        name: "Signature Umrah",
        priceFromPKR: 420000,
        priceToPKR: 620000,
        duration: "10 days",
        departures: "Weekly from Faisalabad and Lahore",
        makkah: "5-star, 100 m from the Haram",
        madinah: "5-star, 250 m from Masjid an-Nabawi",
        meals: "All meals",
        transport: "Private coach, groups of 15",
        guide: "One muallim per 15 pilgrims",
        inclusions: [
          "Visa, insurance and airfare",
          "Hotels within walking distance",
          "All meals",
          "Private transport and concierge support",
        ],
      },
      {
        id: "bm-u2",
        name: "Ramadan Signature",
        priceFromPKR: 780000,
        duration: "13 days",
        departures: "Limited Ramadan departures",
        makkah: "5-star, inside the Umrah season dates",
        madinah: "5-star, 200 m from Masjid an-Nabawi",
        meals: "All meals",
        transport: "Private coach",
        guide: "One muallim per 15 pilgrims",
        inclusions: [
          "Signature Umrah plus",
          "Hotel held inside Umrah season",
          "Iftar and Taraweeh arranged",
        ],
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Comparison + verification                                           */
/* ------------------------------------------------------------------ */

export interface TierSummary {
  name: string;
  range: string;
  audience: string;
  pros: string[];
  cons: string[];
}

export const TIER_SUMMARY: Record<Journey, TierSummary[]> = {
  hajj: [
    {
      name: "Economy",
      range: "PKR 640,000 – 790,000",
      audience: "First Hajj, budget-constrained households, government quota applicants.",
      pros: [
        "Lowest credible cost, and the quota route is the fairest way to access it",
        "Shared coaches mean a large group, which is genuinely safer in the crowd",
      ],
      cons: [
        "Hotel distance from the Haram is often 800 m to 1 km — that is a long walk at 2am",
        "Forty people per muallim is thin for a group this size",
        "Departure dates cannot be fixed until quota allocation is published",
      ],
    },
    {
      name: "Comfort",
      range: "PKR 880,000 – 1,240,000",
      audience: "Families who want shorter hotel distances without going premium.",
      pros: [
        "400–500 m from the Haram is the difference between easy and difficult",
        "Three meals a day in the heat of Mina is not a luxury",
        "Groups of 20 to 30 are manageable",
      ],
      cons: [
        "The extra cost is often mostly the hotel distance, and that is exactly what you are paying for",
        "Mina camp quality varies more than the brochure admits",
      ],
    },
    {
      name: "Premium",
      range: "PKR 1,350,000 – 1,950,000",
      audience: "Elderly parents, disabled pilgrims, or anyone who will physically struggle.",
      pros: [
        "150 m or less from the Haram removes the single hardest physical task of Hajj",
        "Private transport and 12 pilgrims per muallim",
        "Mobility support and attendants",
      ],
      cons: [
        "Expensive, and the premium is concentrated in hotels and transport rather than in the rites",
        "Still a large crowd at the jamrah regardless of tier",
      ],
    },
  ],
  umrah: [
    {
      name: "Economy",
      range: "PKR 135,000 – 205,000",
      audience: "A first Umrah, and anyone who wants to go more than once.",
      pros: [
        "Roughly the cost of a modest local holiday, which is the point",
        "Seven days is enough to build the habit",
      ],
      cons: [
        "800 m to 1 km from the Haram is hard in July",
        "One meal a day leaves you managing around the clock",
      ],
    },
    {
      name: "Comfort",
      range: "PKR 265,000 – 425,000",
      audience: "Ramadan Umrah, and anyone taking elderly parents.",
      pros: [
        "400 m or closer, three meals during Ramadan",
        "Most Ramadan packages include iftar arrangements",
      ],
      cons: ["Ramadan inventory sells out months ahead"],
    },
    {
      name: "Premium",
      range: "PKR 420,000 – 780,000",
      audience: "Comfort-focused Umrah, hotel held inside the Umrah season dates.",
      pros: [
        "100 m from the Haram and a hotel room held for Ramadan itself",
        "Private transport, small groups, concierge support",
      ],
      cons: [
        "For most people the extra money is better saved toward Hajj",
      ],
    },
  ],
};

export interface VerifyCheck {
  icon: LucideIcon;
  title: string;
  body: string;
}

export const VERIFY_CHECKS: VerifyCheck[] = [
  {
    icon: BadgeCheck,
    title: "Check the licence number before you pay anything",
    body: "Every legitimate operator appears on the Ministry of Religious Affairs list with a Hajj and Umrah licence number. If a broker cannot produce one, stop. A deposit paid to an unlicensed agent is not recoverable.",
  },
  {
    icon: CalendarClock,
    title: "Ask which departure you are actually on",
    body: "Hajj packages say \u201cMay to July\u201d. That is a window, not a date. Get the specific departure in writing, and understand that quota-based departures can only be confirmed on allocation.",
  },
  {
    icon: ShieldAlert,
    title: "Ask who the muallim is, by name",
    body: "The group leader is the person who will actually stand with you at the jamrah. Ask for their name and their phone number, and ask to speak to them before you travel.",
  },
  {
    icon: Hotel,
    title: "Convert the hotel distance into steps",
    body: "A brochure saying \u201cnear the Haram\u201d can mean 150 metres or 1 kilometre. Ask for the hotel name, look it up, and count the minutes on foot to the Haram gate. Do this for both Makkah and Madinah.",
  },
  {
    icon: Users,
    title: "Count how many pilgrims share one muallim",
    body: "One muallim per forty is a crowd. One per twenty is workable. One per twelve is genuinely supervised. In a crisis at the jamrah, this number decides how quickly your group is found.",
  },
  {
    icon: Plane,
    title: "Confirm the airfare is direct or via which hub",
    body: "Transit routing changes your total travel time by up to a day, and it changes your connection risk. A one-day buffer on the return is worth more than a cheaper fare.",
  },
];

export const AGENCY_NOTE =
  "The agencies and prices on this page are sample listings used to show how to compare packages. Verify every licence, date and price directly with the operator and with the Ministry of Religious Affairs before you pay.";

export const GOVT_SCHEME = {
  title: "The Government of Pakistan quota scheme",
  body: "A fixed number of Hajj and Umrah departures are allocated to Pakistan each year through the Ministry of Religious Affairs, and seats are filled by lottery rather than by whoever pays first. Applications usually open early in the calendar year and close after a published deadline.",
  points: [
    "Seats are allocated by lottery, so there is no advantage to applying early through an agent",
    "The government contribution is subsidised, which is why quota packages are the cheapest legitimate option",
    "Departure dates are set by allocation and cannot be chosen",
    "Always apply through a licensed operator or the official channels — never through an informal broker",
  ],
  costNote:
    "Indicative government-scheme contribution is in the PKR 600,000–750,000 range for Hajj and PKR 150,000–250,000 for Umrah. Confirm the current figure with the Ministry, because it is revised each season.",
};