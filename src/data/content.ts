import {
  AlarmClock,
  Baby,
  CalendarClock,
  Feather,
  Landmark,
  Moon,
  Scissors,
  ShieldCheck,
  Sparkles,
  Star,
  Sunrise,
  Timer,
  Users,
  type LucideIcon,
} from "lucide-react";

export type VirtueGroup = "hereafter" | "world";

export interface Virtue {
  index: string;
  group: VirtueGroup;
  icon: LucideIcon;
  title: string;
  hadith: string;
  urdu: string;
  source: string;
  body: string;
}

export const VIRTUES: Virtue[] = [
  {
    index: "01",
    group: "hereafter",
    icon: Sparkles,
    title: "The Ultimate Reward",
    hadith: "And Hajj to the House is a duty owed to Allah by those who can afford the journey.",
    urdu: "اور اللہ کے گھر (کعبہ) کا حج ان کے لیے فرض ہے جن کے پاس اس کی صلاحیت ہو۔",
    source: "Surah Aal-e-Imran 3:97",
    body: "The Prophet ﷺ said: \u201cAn accepted Hajj has no reward other than Paradise.\u201d Hajj Mabrur is the one deed whose reward is never diminished \u2014 a lifetime of saving is a small price for it.",
  },
  {
    index: "02",
    group: "hereafter",
    icon: AlarmClock,
    title: "Answering the Call",
    hadith: "\u201cHasten to perform Hajj, for none of you knows whether you will fall ill later.\u201d",
    urdu: "\u201cحج عجلہ سے کرو، تم میں سے کسی کو معلوم نہیں کہ وہ بعد میں بیمار تو نہ ہو جائے۔\u201d",
    source: "Sunan an-Nasa\u02bci",
    body: "Standing at the Kaaba is not a holiday \u2014 it is an invitation. The earlier you answer it, the more years you carry its light, and the more time you have to plan it with calm and dignity.",
  },
  {
    index: "03",
    group: "hereafter",
    icon: Feather,
    title: "The Past, Erased",
    hadith: "\u201cIslam erases what came before it, and Hajj erases what came before it.\u201d",
    urdu: "\u201cاسلام پہلے کی باتوں کو مٹا دیتا ہے، اور حج (بھی) پہلے (گناہوں) کو مٹا دیتا ہے۔\u201d",
    source: "Sahih Muslim",
    body: "Hajj is not one more good deed added to your record \u2014 it is an eraser. The Prophet ﷺ placed it beside Islam itself: one wipes the page clean, the other wipes the years clean. Whatever you have been carrying into those ten days can be left there.",
  },
  {
    index: "04",
    group: "hereafter",
    icon: Baby,
    title: "Born Again",
    hadith: "\u201cWhoever performs Hajj for the sake of Allah and commits no obscenity or transgression shall return as on the day his mother bore him.\u201d",
    urdu: "\u201cجو شخص اللہ کے لیے حج کرے، فحش اور ستم سے دور رہے، تو وہ اپنی ماں کے جنم دیے گئے دن کی طرح پاک ہو کر لوٹے گا۔\u201d",
    source: "Sahih al-Bukhari & Sahih Muslim",
    body: "Not improved. Not partly forgiven \u2014 returned to the exact state of the day you were born, with all of life ahead of you again. The accepted Hajj is a second birth: the first one your mother gave you, the second one you choose.",
  },
  {
    index: "05",
    group: "hereafter",
    icon: Sunrise,
    title: "The Day of Forgiveness",
    hadith: "\u201cThere is no day on which Allah frees His servants from the Fire more than the Day of Arafah. He draws near and boasts of them to the angels: \u2018What do these people want?\u2019\u201d",
    urdu: "\u201cاس دن سے زیادہ جس دن اللہ اپنے بندوں کو آگ سے آزاد کرتا ہے، وہ عرفہ کا دن نہیں۔ اللہ قریب آ کر فرشتوں پر فخر کرتا ہے اور فرماتا ہے: یہ لوگ کیا چاہتے ہیں؟\u201d",
    source: "Sahih Muslim",
    body: "The Prophet ﷺ compressed the entire pilgrimage into three words: \u201cHajj is Arafah\u201d (Sunan at-Tirmidhi). One plain, one day \u2014 and on it Allah frees more people from the Fire than on any other day of the year.",
  },
  {
    index: "06",
    group: "hereafter",
    icon: Star,
    title: "The Best Dua of the Year",
    hadith: "\u201cThe best supplication is the supplication of the Day of Arafah.\u201d",
    urdu: "\u201cعرفہ کے دن کی دعا سے بہتر کوئی دعا نہیں۔\u201d",
    source: "Sunan at-Tirmidhi",
    body: "One day each year carries more weight in dua than the other 364. The one who cannot reach it this year does two things at once \u2014 he begins asking today, and he begins filling the box today, because a dua without a plan is only a wish.",
  },
  {
    index: "07",
    group: "hereafter",
    icon: Moon,
    title: "Rewards Multiplied",
    hadith: "\u201cAn Umrah during Ramadan is equal to Hajj with me.\u201d",
    urdu: "\u201cرمضان میں ایک عمرہ میرے ساتھ حج کے برابر ہے۔\u201d",
    source: "Sahih al-Bukhari",
    body: "Allah sets the exchange rates of ajr: a smaller act, in the right season, reaches the weight of the greatest. The same mercy stretches what you put aside \u2014 spare change today, priced in Paradise tomorrow.",
  },
  {
    index: "08",
    group: "world",
    icon: Timer,
    title: "The Power of Daily Niyyah",
    hadith: "\u201cThe deeds most loved by Allah are those done consistently, even if they are small.\u201d",
    urdu: "\u201cاللہ کے نزدیک اعمال میں سے سب سے پسندیدہ وہ ہیں جو مسلسل کیے جائیں، چاہے کم ہی ہوں۔\u201d",
    source: "Sahih al-Bukhari 6464",
    body: "A few rupees placed with intention every single day becomes Barakah that compounds. Discipline turns a distant dream into a date on the calendar.",
  },
  {
    index: "09",
    group: "world",
    icon: ShieldCheck,
    title: "Guests of the Most Merciful",
    hadith: "\u201cThe pilgrims and the Umrah performers are the guests of Allah: when they ask Him He gives them, and when they seek His protection He grants it.\u201d",
    urdu: "\u201cحاج اور عمرے والے اللہ کے مہمان ہیں: جب وہ سوال کریں تو اللہ دیتا ہے، اور جب پناہ مانگیں تو اللہ پناہ دیتا ہے۔\u201d",
    source: "Sunan Ibn Majah",
    body: "Guest status is a worldly privilege as much as a spiritual one: your provision is watched on the road, your duas are answered, your return is protected \u2014 and if you ask for forgiveness, He forgives.",
  },
  {
    index: "10",
    group: "world",
    icon: Landmark,
    title: "A House of Blessing",
    hadith: "\u201cAnd that the House which is a place of settlement for them is a blessing and a guidance for the worlds.\u201d",
    urdu: "\u201cاور (یاد رہے) وہ گھر (کعبہ) جو ان کے لیے قیام و آبادی ہے — برکت ہے اور ہدایت ہے تمام جہانوں کے لیے۔\u201d",
    source: "Surah Al-Ankabut 29:67",
    body: "Barakah is the difference between money that lasts and money that leaks. Allah attached blessing to a direction \u2014 point your savings at the House, and the journey starts blessing the very years that fund it.",
  },
  {
    index: "11",
    group: "world",
    icon: Users,
    title: "A Family That Asks Together",
    hadith: "\u201cMy Lord, make me an establisher of prayer and [many] from my descendants. Our Lord, and accept my supplication.\u201d",
    urdu: "\u201cمیرے پروردگار! مجھے نماز قائم رکھنے والا بنا اور میری آنگ سے بھی (نماز والے بندے پیدا کر)۔ اے ہمارے پروردگار! میری دعا قبول فرما۔\u201d",
    source: "Surah Ibrahim 14:40",
    body: "Standing beside the newly raised House, Ibrahim did not ask for wealth for his children \u2014 he asked for prayer and accepted dua. A family that plans Hajj together inherits that dua: children who watch their parents save for worship save for it themselves one day.",
  },
];

export interface Verse {
  arabic: string;
  translation: string;
  urdu: string;
  source: string;
}

export const VERSES: Record<string, Verse> = {
  tawaf: {
    arabic:
      "وَأَذِّن فِي النَّاسِ بِالْحَجِّ يَأْتُوكَ رِجَالًا وَعَلَىٰ كُلِّ ضَامِرٍ يَأْتِينَ مِن كُلِّ فَجٍّ عَمِيقٍ",
    translation:
      "\u201cAnd proclaim Hajj among mankind. They will come to you on foot and on every lean camel; they will come from every distant pass.\u201d",
    urdu:
      "\u201cاور لوگوں میں حج کا پیغام پہنچاؤ کہ وہ تیرے پاس پیدل اور ہر چاغر اونٹ پر سوار ہو کر، ہر دور دراز راہ سے آئیں گے۔\u201d",
    source: "Surah Al-Hajj \u00b7 22:27",
  },
  benefits: {
    arabic:
      "يَشْهَدُونَ مَنَافِعَ لَهُمْ وَيَذْكُرُوا اسْمَ اللَّهِ فِي أَيَّامٍ مَّعْلُومَاتٍ عَلَىٰ مَا رَزَقَهُم مِّن بَهِيمَةِ الْأَنْعَامِ ۖ فَكُلُوا مِنْهَا وَأَطْعِمُوا الْبَائِسَ الْفَقِيرَ",
    translation:
      "\u201cThat they may witness benefits for themselves and mention the name of Allah on appointed days over what He has provided them of sacrificial animals. So eat from it and feed the poor and the needy.\u201d",
    urdu:
      "\u201cتاکہ وہ اپنے لیے منافع دیکھیں اور مقررہ دنوں میں اللہ کا ذکر کریں ان چاروں جانوروں پر جن سے انہیں رزق دیا ہے، پس ان میں سے کھاؤ اور مسکین اور فقیر کو کھلاؤ۔\u201d",
    source: "Surah Al-Hajj \u00b7 22:28",
  },
};

export interface FrameworkStep {
  title: string;
  body: string;
}

export interface FrameworkTab {
  id: string;
  label: string;
  icon: LucideIcon;
  heading: string;
  intro: string;
  steps: FrameworkStep[];
  tip: string;
}

export const FRAMEWORK_TABS: FrameworkTab[] = [
  {
    id: "automate",
    label: "Automate it",
    icon: CalendarClock,
    heading: "Automate your monthly transfer",
    intro:
      "Willpower is a terrible savings plan. Move the money before you ever see it, so the Hajj fund funds itself.",
    steps: [
      {
        title: "Fix a salary-day standing instruction",
        body: "Set an auto transfer with your bank or wallet for the morning of payday \u2014 before rent, groceries, or lifestyle spending begins.",
      },
      {
        title: "Treat it like a non-negotiable bill",
        body: "If your calculation says PKR 14,400 per month, that amount is as fixed as your utility bill. Adjust the plan, not the payment.",
      },
      {
        title: "Raise the amount with every raise",
        body: "When income grows, grow the contribution instead of your expenses. The Box milestone grid makes this visible.",
      },
      {
        title: "Track it weekly on the Box",
        body: "Mark each completed week on the printed grid. Visible progress is the cheapest motivation you will ever buy.",
      },
    ],
    tip: "Pro tip: keep the Hajj account in a separate bank so you never blend it with daily spending.",
  },
  {
    id: "micro",
    label: "Cut micro-expenses",
    icon: Scissors,
    heading: "Cut micro-expenses & feed the Box",
    intro:
      "Small, invisible spending is the largest leak in most households. Reclaimed, it quietly pays for the journey.",
    steps: [
      {
        title: "Audit 14 days of spending",
        body: "Write down every non-essential rupee for two weeks. The pattern will be obvious \u2014 and uncomfortable.",
      },
      {
        title: "Set a daily micro-cap",
        body: "Give yourself a small, honest allowance for tea, delivery, and treats. Whatever is left at night goes into the Box.",
      },
      {
        title: "Round up every transaction",
        body: "Round each purchase up to the nearest 100 and transfer the difference. It feels like nothing and adds up to months.",
      },
      {
        title: "Redirect one subscription",
        body: "Cancel a single unused subscription and route the exact amount into the savings plan for the full year.",
      },
    ],
    tip: "Pro tip: keep a small envelope beside the Box for loose cash \u2014 digital discipline plus physical ritual sticks best.",
  },
  {
    id: "halal",
    label: "Halal savings",
    icon: ShieldCheck,
    heading: "Halal savings & wealth preservation",
    intro:
      "Saving for worship should never compromise the integrity of the wealth you are saving.",
    steps: [
      {
        title: "Only halal sources",
        body: "Keep the Hajj fund sourced from halal income and free of riba. If you hold interest-bearing accounts, route them into Shariah-compliant options.",
      },
      {
        title: "Prefer profit-and-loss sharing",
        body: "Use Islamic banks, Mudarabah/Musharakah deposits, or Shariah-compliant money-market funds for the portion you hold in cash.",
      },
      {
        title: "Protect purchasing power",
        body: "Hajj costs inflate. Review your target once a year and nudge it upward so the goal you set today still means the same thing in five years.",
      },
      {
        title: "Never risk the principal",
        body: "This is a sacred, dated goal \u2014 avoid speculative markets with your Hajj capital. Certainty of arrival beats the chance of a higher return.",
      },
    ],
    tip: "Pro tip: ask a qualified scholar or Islamic finance adviser before moving large sums \u2014 a five-minute check protects years of saving.",
  },
];
