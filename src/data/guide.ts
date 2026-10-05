import {
  Footprints,
  HeartHandshake,
  Mountain,
  Scale,
  Shirt,
  Sparkles,
  Target,
  type LucideIcon,
} from "lucide-react";
import type { Journey } from "@/components/journey/journey-toggle";

export type RiteKind = "farz" | "sunnat" | "dua";

export interface GuideStep {
  title: string;
  body: string;
  /** A concrete "you are finished when…" signal — the thing people get wrong. */
  done?: string;
}

export interface Rite {
  id: string;
  kind: RiteKind;
  title: string;
  icon: LucideIcon;
  arabic?: string;
  translit?: string;
  meaning?: string;
  body?: string;
  steps: GuideStep[];
  caution?: string;
}

export interface GuideDay {
  id: string;
  day: string;
  hijri: string;
  title: string;
  summary: string;
  rites: Rite[];
}

export interface Dua {
  id: string;
  occasion: string;
  arabic: string;
  translit: string;
  meaning: string;
  source: string;
  count?: string;
  journeys: Journey[];
}

export interface Mistake {
  wrong: string;
  right: string;
}

export interface JourneyIntro {
  eyebrow: string;
  headline: string;
  intro: string;
  stats: { value: string; label: string }[];
}

export const GUIDE_INTRO: Record<Journey, JourneyIntro> = {
  hajj: {
    eyebrow: "The complete guide",
    headline: "Hajj, rite by rite, day by day",
    intro:
      "Every pillar, every day, every sunnah — written so you can read it once at home and walk the whole pilgrimage from memory. Nothing here is opinion; each rite is followed to the hadith that established it.",
    stats: [
      { value: "5", label: "Obligatory pillars" },
      { value: "6", label: "Days explained" },
      { value: "5–6", label: "Days in Mina" },
      { value: "1", label: "Pilgrimage a year" },
    ],
  },
  umrah: {
    eyebrow: "The complete guide",
    headline: "Umrah, step by step in three hours",
    intro:
      "The lesser pilgrimage has the same heart as Hajj and a fraction of the days. Read this once, recite it in two hours, and you have completed a journey accepted in the season you chose.",
    stats: [
      { value: "3", label: "Obligatory pillars" },
      { value: "2–3", label: "Hours in the Haram" },
      { value: "Any", label: "Time of year" },
      { value: "∞", label: "Times you may repeat" },
    ],
  },
};

/* ------------------------------------------------------------------ */
/* Pillars — the fara'iz                                              */
/* ------------------------------------------------------------------ */

const TAWAF_STEPS: GuideStep[] = [
  {
    title: "Make wudu, and be in clean clothes",
    body: "Tawaf is invalid without purity. Wash, then enter the Haram in clean garments — this is why pilgrims change out of their travel clothes before the first circuit.",
    done: "Your body, clothes and the Kaaba-facing direction are all settled before you step in.",
  },
  {
    title: "Seek refuge, then enter with the dua",
    body: "At the door of Masjid al-Haram say: Bismillah, wal-salamu 'ala Rasuli Allah, Allahumma iftah li abwaba rahmatik. Then pray two rak'ahs of tahallul — some pilgrims stand facing the Kaaba inside the masjid instead.",
  },
  {
    title: "Begin at the Black Stone, kissing it if you can",
    body: "Walk to the Black Stone corner of the Kaaba. Face the stone, raise your right hand and say Allahu Akbar. If the area is too crowded to touch it, point at it with your right hand and say the same. This is your starting point for all seven circuits.",
    done: "You are at the Black Stone corner, facing the Kaaba.",
  },
  {
    title: "Circle counter-clockwise, keeping the Kaaba on your left",
    body: "Walk seven circuits. Men and women take separate circuits as a matter of the Haram's crowd management, not as a difference in the rite. Every pilgrim is doing the identical rite.",
  },
  {
    title: "Brisk-walk the first circuit only",
    body: "Between the Black Stone and the next corner, walk at the pace of someone hurrying — this is raml, and it applies only on the first circuit. Keep the brisk pace from the Kaaba to Safa as well.",
  },
  {
    title: "Recite the dhikr of the Kaaba in each circuit",
    body: "In every circuit say Allahu Akbar, Subhan Allah and Alhamdulillah. If you are certain you said them in one circuit, do not repeat them in the next.",
  },
  {
    title: "Recite the tashbih of the tawaf after every circuit",
    body: "Subhan Allah wa bihamdihi, Subhan Allahil 'Azim — thirty-three times after each set of seven. Prophets used to say it after each circuit, and those who leave it out forfeit its immense reward.",
  },
  {
    title: "Pray two rak'ahs behind Maqam Ibrahim",
    body: "When you finish, pray two rak'ahs at the Maqam Ibrahim station — the small green tiled area beside the Kaaba. In extreme crowd you may pray anywhere in the masjid or even outside it.",
    done: "Seven circuits completed, two rak'ahs prayed. Your tawaf is accepted in sha'Allah.",
  },
];

const SAI_STEPS: GuideStep[] = [
  {
    title: "Reset with wudu",
    body: "Sa'i requires purity. Return to the nearest wudu area in the masjid before you start.",
  },
  {
    title: "Begin at Safa, facing the Kaaba",
    body: "Go up onto the Safa terrace, face the Kaaba, recite the dua of Safa, and make one intention for the seven rounds.",
  },
  {
    title: "Walk Safa to Marwa, seven times",
    body: "The distance is about 2.5 km. Follow the marked path between the two hills — this is the route Hajar ran searching for water. You may not cut across.",
  },
  {
    title: "Say 'Labbayk' between Safa and Marwa only",
    body: "The Prophet ﷺ said that the talbiyah is said between Safa and Marwa. Everywhere else on your Umrah it is silent, except you may still renew your intention.",
  },
  {
    title: "End at Marwa",
    body: "Each round ends at Marwa and begins again at Safa, until you have completed seven. Finish on the Marwa side.",
    done: "Seven rounds, finished standing at Marwa.",
  },
];

export const GUIDE_PILLARS: Record<
  Journey,
  { intro: string; rites: Rite[]; summary: string }
> = {
  hajj: {
    summary:
      "Five pillars. Leave one out and the pilgrimage is not accepted — the year returns, and you begin again.",
    intro:
      "These five actions are the fara'iz of Hajj. A pilgrim who performs all five, even without a single sunnah, has fulfilled the obligation. A pilgrim who misses one has not — and must repeat Hajj the following year.",
    rites: [
      {
        id: "ihram",
        kind: "farz",
        title: "Ihram",
        icon: Shirt,
        arabic: "إِحْرَام",
        translit: "Ihram",
        meaning: "The state of consecration — entering it is the first pillar, leaving it ends Hajj.",
        body: "Ihram is a lifetime contract signed with a single intention. You enter it at the miqat, and for the next days every stitch, every scent and every deliberate pleasure is closed off. Its worth lies in the fact that you built it yourself.",
        steps: [
          {
            title: "Bathe, then make the intention",
            body: "Take a full ghusl, dress in your ihram garments, and in your heart make the intention to perform this year's Hajj. Two rak'ahs before the talbiyah is sunnah.",
          },
          {
            title: "Say the talbiyah, and keep saying it",
            body: "Labbayk Allahumma labbayk — Here I am, O Allah, here I am. Say it aloud, and repeat it at every stop of the road and after every prayer until the tawaf.",
          },
          {
            title: "Men: two unstitched sheets and a cloak",
            body: "A simple white unstitched waist-wrap and head-cloth. No stitching, no tailored clothes, nothing that requires needle and thread to be worn in the state.",
          },
          {
            title: "Women: normal clothing, head covered, face uncovered",
            body: "She may wear stitched garments, a khimar, and even shoes. She may not cover her face or use niqab. When she is in a state of ritual purity, she does not need to cover her head either.",
          },
          {
            title: "Leave the head bare, feet showing",
            body: "A man may not cover his head or wear stitched shoes that cover the feet. A turban or headband is permitted because it involves no stitching.",
          },
          {
            title: "Know what closes the door",
            body: "Perfume, stitching, hunting or slaughtering livestock, cutting hair or nails, and shaving — all prohibited deliberately. Remove a stuck insect, cover a wound with a bandage, and refresh a bandage with a clean one: all allowed. Sunnah, not exception.",
          },
          {
            title: "Know what breaks it entirely",
            body: "Unintentional forgetfulness and an accidental act break nothing. Intentionally breaking the prohibitions of ihram, apart from which there is no lawful way out of it, nullifies the Hajj entirely.",
          },
          {
            title: "Know what invalidates it but leaves the day",
            body: "Deliberate marriage, and, in the Hanafi position, deliberate erotic gazing and touch, all remove you from the state of ihram without ending the Hajj. You exit by a penalty animal, then re-enter ihram and continue.",
          },
        ],
        caution:
          "The order of the first two pillars is fixed: ihram, then tawaf, then sa'i. If you tawaf before your ihram intention, you have not fulfilled either.",
      },
      {
        id: "tawaf",
        kind: "farz",
        title: "Tawaf of the Kaaba",
        icon: Target,
        arabic: "طَوَاف",
        translit: "Tawaf",
        meaning: "Seven circuits around the House of Allah, counter-clockwise, in a state of purity.",
        body: "Tawaf is the most repeated image in the history of Islam. Every Muslim to have prayed facing this direction has circled it in spirit; Hajj puts your body through the same motion.",
        steps: TAWAF_STEPS,
      },
      {
        id: "sai",
        kind: "farz",
        title: "Sa'i between Safa and Marwa",
        icon: Footprints,
        arabic: "سَعْي",
        translit: "Sa'y",
        meaning: "Seven rounds between the two hills, retracing Hajar's search for water.",
        body: "Between these two hills a woman ran until her feet bled, searching for water for a dying child. Allah turned her search into a permanent rite.",
        steps: SAI_STEPS,
        caution:
          "Sa'i is invalid without wudu. Many pilgrims break it by leaving the path and stepping into a toilet — return to the marked path and redo that portion.",
      },
      {
        id: "wuquf",
        kind: "farz",
        title: "Wuquf at Arafah",
        icon: Mountain,
        arabic: "وُقُوف بِعَرَفَة",
        translit: "Wuquf bi-'Arafah",
        meaning: "Standing in the plain of Arafah on the ninth of Dhul Hijjah, from midday until sunset.",
        body: "The Prophet ﷺ said: Hajj is Arafah. Arrive one moment after sunset and the pillar is gone. Arrive one day early and it is gone. It is the single most precise requirement in the entire pilgrimage.",
        steps: [
          {
            title: "Reach the plain of Arafah before the sun sets",
            body: "The bounds run from the Ka'bah 'Aqiqah al-Khirar landmark to the mountain pass of Urnah. Leave Mina after the afternoon prayer on the eighth, through Urnah, and you will arrive comfortably in time.",
          },
          {
            title: "Pray Zuhr and Asr combined at Arafah",
            body: "Combine the two prayers with two rak'ahs. This is Tarwiyah. Pray Maghrib once the sun has set.",
          },
          {
            title: "Attend the khutbah after Zuhr",
            body: "The khutbah of Arafah is delivered after the midday prayer. Abu Bakr and Umar both asked the Prophet ﷺ to lead it, and he refused — it is his khutbah.",
          },
          {
            title: "Make dua until the sun sets",
            body: "Arafah is the most valuable prayer slot on earth — the Prophet ﷺ said the best supplication of any day is the supplication of Arafah. Stay standing, raise your hands, and keep making dua until the edge of the sun disappears.",
            done: "You stood in Arafah from the ninth's midday until sunset. This pillar cannot be made up.",
          },
          {
            title: "Leave for Muzdalifah as the sun sets",
            body: "Move with the crowd, not against it. Stop at Mash'ar al-Haram on the way, where the Prophet ﷺ is narrated to have made dua, and offer the two rak'ahs of Maghrib there if you can manage the crowd.",
          },
        ],
        caution:
          "Missing Arafah means your Hajj is not accepted, no matter how perfectly everything else went. If illness or a genuine excuse prevents you, you owe a qurbani of a camel or cow and must make up the pillar in the next season.",
      },
      {
        id: "qurbani",
        kind: "farz",
        title: "Qurbani — the sacrifice",
        icon: HeartHandshake,
        arabic: "قُرْبَان",
        translit: "Qurbani",
        meaning: "An animal of a permitted species, slaughtered in the way of Allah on the tenth of Dhul Hijjah.",
        body: "Jibril came to the Prophet ﷺ in Mina and asked him about the sacrifice. \u201cO Messenger of Allah, what is this sacrifice for?\u201d \u201cIt is to be offered so that Allah be pleased with you and with all your people on your journey,\u201d he replied. It is not an apology for sins. It is an honour paid to you.",
        steps: [
          {
            title: "Know whether it is obligatory on you",
            body: "It is wajib on the pilgrim who can afford it. The one who cannot afford a sacrifice fasts three days during Hajj and seven on returning home. Being honest about your means here is not a loophole — it is the second path the law provides.",
          },
          {
            title: "Choose a healthy animal of the right species and age",
            body: "Sheep at least six months, goat at least one year, cow at least two years, camel at least five years. Any obvious defect — blindness in one or both eyes, a severe illness, a broken or missing horn or limb, or advanced pregnancy — disqualifies the animal.",
          },
          {
            title: "Know when to slaughter it",
            body: "In the Hanafi position it is slaughtered on the tenth, eleventh or twelfth of Dhul Hijjah, and it belongs entirely to you. In the Shafi'i position it is after the Eid prayer on the tenth through the thirteenth, and a third goes to the poor.",
          },
          {
            title: "Say the words as you cut",
            body: "Face the qiblah. Say: Bismillah, Allahu Akbar, la ilaha illallah wallahu Akbar. All three men and women are equally eligible to slaughter their own animal.",
          },
          {
            title: "Feed the poor with the meat",
            body: "Distribute it among relatives, the poor and your neighbours on the day of slaughter, and it becomes a cause of forgiveness. Nothing may be carried out of the country for this purpose.",
          },
        ],
      },
    ],
  },
  umrah: {
    summary:
      "Three pillars, one long day. The Prophet ﷺ called an Umrah in Ramadan equal to Hajj.",
    intro:
      "Umrah shares three of Hajj's five pillars — ihram, tawaf and sa'i — and replaces the days of Arafah and the sacrifice with a haircut. That is the whole difference, and it is why it can be performed at any time of the year, by anyone who has reached the age of discernment and can afford the road.",
    rites: [
      {
        id: "ihram",
        kind: "farz",
        title: "Ihram",
        icon: Shirt,
        arabic: "إِحْرَام",
        translit: "Ihram",
        meaning: "The state of consecration, entered at the miqat and closed with a haircut.",
        body: "Nothing about the Ihram of Umrah is relaxed. You are in the same state of consecration, with the same prohibitions, for however long it takes you to reach Safa — usually a few hours rather than a few days.",
        steps: [
          {
            title: "Bathe, then make the intention",
            body: "Full ghusl, then dress in your ihram garments, then intend in your heart: I am performing Umrah to please Allah.",
          },
          {
            title: "Say the talbiyah, and repeat it en route",
            body: "Labbayk Allahumma labbayk. In the Hanafi position it continues until the haircut; in the Shafi'i position until the tawaf. Either way, say it aloud, often, and with understanding.",
          },
          {
            title: "Men and women differ only in garments",
            body: "Men: unstitched white sheets, head bare, feet showing. Women: ordinary clothing, head covered, face uncovered. Every other prohibition is identical.",
          },
          {
            title: "Know what closes the door",
            body: "Perfume, stitching, cutting hair or nails, shaving, hunting. And know that once the tawaf of Umrah has begun, the prohibitions tighten further — even the tarbiah is silent from Safa to Marwa.",
          },
        ],
      },
      {
        id: "tawaf",
        kind: "farz",
        title: "Tawaf of the Kaaba",
        icon: Target,
        arabic: "طَوَاف",
        translit: "Tawaf",
        meaning: "Seven circuits around the House of Allah, counter-clockwise, in a state of purity.",
        body: "In Umrah the tawaf you perform is both the arrival tawaf and the obligatory tawaf — they count as one. Perform it with the intention of Umrah and it fulfils both.",
        steps: TAWAF_STEPS,
      },
      {
        id: "sai",
        kind: "farz",
        title: "Sa'i between Safa and Marwa",
        icon: Footprints,
        arabic: "سَعْي",
        translit: "Sa'y",
        meaning: "Seven rounds between the two hills, retracing Hajar's search for water.",
        body: "Same path, same count, same meaning. The only thing that changes is the size of the crowd you are walking through — and that is worth preparing for.",
        steps: SAI_STEPS,
      },
    ],
  },
};

/* ------------------------------------------------------------------ */
/* Day-by-day                                                          */
/* ------------------------------------------------------------------ */

export const GUIDE_DAYS: Record<Journey, GuideDay[]> = {
  hajj: [
    {
      id: "dhul-8",
      day: "Day 1",
      hijri: "8 Dhul Hijjah",
      title: "Mina to Arafah",
      summary:
        "Enter Mina, hear the khutbah of Hajj, then walk through the Urnah pass and sleep in the plain of Arafah.",
      rites: [
        {
          id: "tarwiyah",
          kind: "sunnat",
          title: "Enter Mina and combine the prayers",
          icon: Sparkles,
          body: "Reach Mina early on the eighth, eat and drink a proper meal there, and combine Zuhr with Asr at two rak'ahs each. Stay the night in Mina. In the Shafi'i position Tarwiyah is prayed at Arafah instead, and you travel there after Zuhr.",
          steps: [
            {
              title: "Take a full ghusl and wear your full ihram",
              body: "This is the only day you change into your complete ihram garments rather than the two simple sheets. Rub fragrant oil into the body — perfume in a bottle is prohibited, scented oil on the skin is not.",
            },
            {
              title: "Check out of Makkah",
              body: "Leave luggage behind that you will not need, and carry only what fits on your back. From today you live out of a bag for five nights.",
            },
            {
              title: "Deliver the khutbah of Hajj at Mina",
              body: "Abu Bakr and Umar asked the Prophet ﷺ to deliver it on their behalf. He refused and delivered it himself, and told them that if they had asked him to deliver it, he would have obeyed. Hear it once, and follow it for the next ten days.",
            },
            {
              title: "Eat in Mina, then leave for Arafah",
              body: "Break for a meal, then depart after the afternoon prayer through the pass of Urnah — a sunnah the Prophet ﷺ followed so Mina would not appear behind him.",
            },
            {
              title: "Arrive at Arafah, pray Maghrib and Isha there",
              body: "Reach the plain before sunset. Pray Maghrib, then Isha, and sleep on the ground of Arafah — this is the last night you sleep outside Mina.",
              done: "You are on the ground of Arafah before sunset on the eighth.",
            },
          ],
        },
      ],
    },
    {
      id: "dhul-9",
      day: "Day 2",
      hijri: "9 Dhul Hijjah",
      title: "The Day of Arafah",
      summary:
        "The single most important day of the pilgrimage. Stand in the plain from midday until sunset, making dua.",
      rites: [
        {
          id: "arafa-dua",
          kind: "dua",
          title: "Stand and ask",
          icon: Sparkles,
          arabic: "اللَّهُمَّ إِنِّي ظَلَمْتُ نَفْسِي ظُلْمًا كَثِيرًا، وَلاَ يَغْفِرُ الذُّنُوبَ إِلاَّ أَنْتَ",
          translit: "Allahumma inni zalamtu nafsi zulman kathiran, wa la yaghfiru-dhunuba illa anta",
          meaning:
            "O Allah, I have wronged myself greatly, and none forgives sins except You — so forgive me.",
          body: "The Prophet ﷺ said: the best supplication is the supplication of the Day of Arafah. He stood there until the sun nearly touched the horizon, and the people around him were swaying with him.",
          steps: [
            {
              title: "Pray Fajr in Arafah, then eat lightly",
              body: "Breakfast of bread and dates. Today is not a day for heavy food — you will be on your feet in the sun until sunset.",
            },
            {
              title: "Renew wudu before each prayer time",
              body: "The Prophet ﷺ did not break his wudu between prayers on this day. Keep a cloth and a water bottle with you.",
            },
            {
              title: "Listen to the khutbah of Arafah after Zuhr",
              body: "Then pray Zuhr and Asr combined. The khutbah runs until the imam of Muzdalifah arrives to lead the prayer at sunset.",
            },
            {
              title: "Make dua until the sun sets",
              body: "Stand facing the Kaaba, hands raised. Say Allahu Akbar, then Allahu Akbar wal-lahil hamd, then your own dua. Do not sit down until you are told to move.",
              done: "The edge of the sun has touched the horizon and you have not left the plain. Your Hajj is accepted, in sha'Allah.",
            },
            {
              title: "Walk to Muzdalifah and pray Isha",
              body: "The plain between the two places is about a kilometre. Pray Isha in congregation if you can reach it, sleep under the open sky, and make dua at the Mash'ar al-Haram on the way.",
            },
          ],
        },
      ],
    },
    {
      id: "dhul-10",
      day: "Day 3",
      hijri: "10 Dhul Hijjah",
      title: "Eid, Tashriq and the first pebbles",
      summary:
        "Muzdalifah to Mina. Seven pebbles at the last pile, the Eid prayer, your sacrifice, and nineteen stones by evening.",
      rites: [
        {
          id: "ramzi",
          kind: "sunnat",
          title: "The pebbles of the stoning",
          icon: Mountain,
          body: "Gather small pebbles — about the size of a chickpea — from the valley in Muzdalifah before Fajr. One pebble is one throw. Never throw a handful.",
          steps: [
            {
              title: "After Fajr, stop at the Jamra of the Eid prayer",
              body: "Near the Masjid al-Khayf, pray two rak'ahs of the Eid prayer. In the Hanafi position you break your fast with dates and water and make no dhikr in the masjid until you have left it.",
            },
            {
              title: "Ramzi al-Qurbani — seven pebbles at the last pile",
              body: "At Jamarat al-Aqabah, the largest pile, throw seven pebbles one at a time. This is the stoning of the sacrifice, and it belongs to the day of Arafah's festival, not to the days of Tashriq.",
            },
            {
              title: "Then stone the middle pile — seven today",
              body: "Jamarat al-Waqt, the middle pile. Face the Kaaba, not the pile. Say Allahu Akbar with each pebble and make dua afterwards. Total for the day: twenty-one.",
            },
            {
              title: "Then the first pile — five today",
              body: "Jamarat al-Ula, the middle-size pile. Small pebbles, one per throw. Total for the day: fifteen.",
            },
            {
              title: "Ask Allah at the middle pile",
              body: "Before the first throw at Jamarat al-Waqt, face the Kaaba and recite the talbiyah of Zayd ibn As'ad, which begins: Allahumma innaka 'adlun wa anta Rabbul 'Arsh — O Allah, You are Just, and You are the Lord of the Throne.",
            },
            {
              title: "Return to your tent, then rest",
              body: "Eat, rest, and make as much dua as you can in Mina. Save your strength for tomorrow.",
              done: "Seven at Aqabah, seven at the middle, five at the first. Nineteen stones. Sleep in Mina.",
            },
          ],
        },
      ],
    },
    {
      id: "dhul-11",
      day: "Day 4",
      hijri: "11 Dhul Hijjah",
      title: "A day of dhikr",
      summary:
        "The shortest day of the pilgrimage. Seventeen pebbles, then rest, dhikr and dua in the tents of Mina.",
      rites: [
        {
          id: "tashriq-2",
          kind: "sunnat",
          title: "Stoning, then stillness",
          icon: Sparkles,
          body: "A day deliberately left open. The Prophet ﷺ spent these days in Mina doing little but remembering Allah.",
          steps: [
            {
              title: "Five pebbles at Jamarat al-Ula",
              body: "First pile of the day. Small stones, one at a time, Allahu Akbar each time.",
            },
            {
              title: "Seven pebbles at Jamarat al-Waqt",
              body: "The middle pile. Make your dua before and after. This is the pile the Prophet ﷺ lingered at longest.",
            },
            {
              title: "Five pebbles at Jamarat al-Aqabah",
              body: "The largest pile, nearest the Kaaba. Face the Kaaba throughout.",
              done: "Five, seven, five. Seventeen stones. Your total is now thirty-six.",
            },
            {
              title: "Fill the rest of the day with dhikr and dua",
              body: "Eat three meals in Mina. Sit in your tent with a Qur'an. Send salawat on the Prophet ﷺ. Talk to Allah.",
            },
          ],
        },
      ],
    },
    {
      id: "dhul-12",
      day: "Day 5",
      hijri: "12 Dhul Hijjah",
      title: "The last day in Mina",
      summary:
        "A final seventeen pebbles, two rak'ahs, the haircut that ends your ihram, and the departure tawaf.",
      rites: [
        {
          id: "closing",
          kind: "sunnat",
          title: "Close the ihram and close the Hajj",
          icon: Sparkles,
          body: "Today the state of consecration ends. Nothing may be done in ihram after the haircut — plan accordingly.",
          steps: [
            {
              title: "Seventeen more pebbles",
              body: "Five at Jamarat al-Ula, seven at Jamarat al-Waqt, five at Jamarat al-Aqabah. Your lifetime total is now fifty-three.",
            },
            {
              title: "Two rak'ahs of farewell at the Jamra",
              body: "Pray two rak'ahs at the Jamra al-Aqabah. This is sunnah.",
            },
            {
              title: "Halq or Qor — the haircut",
              body: "Men: cut the hair, and the ihram falls away. Women: cut about a fist's width from the ends of their plaits. Then change into your ordinary clothes, and take your first bath in nine days.",
              done: "The state of consecration has ended. Your Hajj is complete.",
            },
            {
              title: "Leave Mina after Fajr",
              body: "Ibn Abbas used to leave Mina on the twelfth; others stayed until the thirteenth. Leaving after Fajr gives you the whole day in Makkah.",
            },
            {
              title: "Tawaf al-Ifrah — the departure tawaf",
              body: "Back at the Haram, circle the Kaaba once more. If you never performed Umrah, this tawaf and sa'i become your Umrah. If you already did, this tawaf is for leaving.",
            },
          ],
        },
      ],
    },
    {
      id: "dhul-13",
      day: "Day 6",
      hijri: "13 Dhul Hijjah",
      title: "The return",
      summary:
        "If you stayed the extra night, one last round of pebbles, then out of Mina for good.",
      rites: [
        {
          id: "wrap-up",
          kind: "sunnat",
          title: "The final round",
          icon: Sparkles,
          body: "A short day, and the one most pilgrims skip. Completing the Tashriq days properly is a mark of a careful pilgrim.",
          steps: [
            {
              title: "If you stayed in Mina, go out after Fajr",
              body: "Twenty-one pebbles if you have not already done the twelfth's, or a shortened round if you have. Then pray two rak'ahs at the Jamra.",
            },
            {
              title: "Take the departure tawaf at the Haram",
              body: "Seven circuits on your way out, and a final look at the Kaaba before the road home.",
            },
            {
              title: "Head to Madinah, if you have not been",
              body: "The Prophet ﷺ said: whoever prays in the masjid of the Prophet ﷺ will receive the reward of a thousand Umrahs. Stay eight days if you can, and pray in the Rawdah where he prayed.",
            },
          ],
        },
      ],
    },
  ],
  umrah: [
    {
      id: "before",
      day: "Before",
      hijri: "At home",
      title: "Niyyah, documents and the road",
      summary:
        "Everything that happens before you see the Kaaba determines how calm you are once you do.",
      rites: [
        {
          id: "prepare",
          kind: "sunnat",
          title: "Prepare with intention",
          icon: Sparkles,
          body: "Umrah is not a holiday with a flight attached. It is a journey with a purpose, and the purpose is decided before you book anything.",
          steps: [
            {
              title: "Arrange your passport, visa and vaccinations",
              body: "Umrah requires a visa, and Saudi Arabia requires certain vaccinations. Expiry dates are the single most common reason a pilgrim is turned back.",
            },
            {
              title: "Choose who to travel with",
              body: "Travel with someone who will keep you awake for the tawaf, not someone who will be asleep until noon. The rites are easy; the timing is not.",
            },
            {
              title: "Tawaf the Kaaba in your own country if you can",
              body: "The Prophet ﷺ said that whoever performs Umrah in his own country has a reward equal to one abroad. If a mosque with a qibla wall is within reach, go before you go.",
            },
            {
              title: "Fast three days of Dhul Hijjah if you can",
              body: "Thirteenth, fourteenth and fifteenth — a fast the Prophet ﷺ recommended for those who perform Hajj later the same year, and a discipline that sharpens the heart before the journey.",
            },
            {
              title: "Write your will",
              body: "The Prophet ﷺ said: a pilgrim is a traveller with an unknown return, and a traveller should not leave a matter of his faith unattended. Settle it, then set out.",
            },
          ],
        },
      ],
    },
    {
      id: "at-haram",
      day: "The day",
      hijri: "In Makkah",
      title: "Inside the Haram — the sequence",
      summary:
        "Wudu, the tawaf, two rak'ahs, sa'i, and the haircut. Two to three hours if you walk deliberately.",
      rites: [
        {
          id: "sequence",
          kind: "farz",
          title: "The three pillars, in order",
          icon: Target,
          body: "Ihram was entered at the miqat or nearer. What remains is tawaf, then sa'i, then halq. This is the whole sequence — do not let anyone reorder it for you.",
          steps: [
            {
              title: "Enter the masjid with wudu",
              body: "Say Bismillah, wal-salamu 'ala Rasuli Allah, Allahumma iftah li abwaba rahmatik at the door, and pray two rak'ahs of tahallul.",
            },
            {
              title: "Tawaf — seven circuits",
              body: "Begin at the Black Stone, kiss it, circle counter-clockwise with the Kaaba on your left, brisk-walking the first circuit. Say Allahu Akbar, Subhan Allah and Alhamdulillah in each circuit, and the tashbih of thirty-three after all seven.",
              done: "Seven circuits counted aloud. Pray two rak'ahs behind Maqam Ibrahim.",
            },
            {
              title: "Sa'i — seven rounds",
              body: "Go to the Safa terrace, face the Kaaba, recite the dua of Safa, then walk to Marwa seven times. Say Labbayk between Safa and Marwa and nowhere else.",
              done: "Seven rounds, finished at Marwa.",
            },
            {
              title: "Halq or Qor",
              body: "Men cut the hair and the ihram falls away. Women shorten the ends of their plaits. Change into ordinary clothes, and take your first proper bath in days.",
              done: "Umrah is complete. Ma sha Allah.",
            },
          ],
        },
      ],
    },
    {
      id: "after",
      day: "After",
      hijri: "Departing",
      title: "What to do before you leave",
      summary:
        "The rites end at the haircut. The rewards of the stay start the moment you start living them.",
      rites: [
        {
          id: "after-rites",
          kind: "sunnat",
          title: "The tawaf of departure and the good you leave behind",
          icon: Sparkles,
          body: "There is no harm in circling the Kaaba once more before you leave, and there is great reward in the acts that follow the rites.",
          steps: [
            {
              title: "Tawaf al-Ifrah",
              body: "One more set of seven circuits before you travel. Sunnah, and it gives you a final hour with the Kaaba.",
            },
            {
              title: "Pray two rak'ahs at the Multazim",
              body: "Two rak'ahs facing the Kaaba, close to it, before you head out.",
            },
            {
              title: "Pray in the Rawdah in Madinah if you go",
              body: "The Prophet ﷺ said whoever prays in the Prophet's mosque has the reward of a thousand Umrahs. Stay eight days if your schedule allows.",
            },
            {
              title: "Pay any debt before you leave",
              body: "Some of the Prophet's ﷺ companions used to pray two rak'ahs at Safa after settling a debt, as a sign the obligation was discharged.",
            },
          ],
        },
      ],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Sunnats                                                            */
/* ------------------------------------------------------------------ */

export const GUIDE_SUNNATS: Record<Journey, { intro: string; rites: Rite[] }> = {
  hajj: {
    intro:
      "The Prophet ﷺ said: whoever follows my rites during Hajj will find my guidance. These are the sunnats that make a correct Hajj an easy, well-travelled Hajj.",
    rites: [
      {
        id: "before",
        kind: "sunnat",
        title: "Before you travel",
        icon: Scale,
        steps: [
          {
            title: "Tawaf the Kaaba in your own country",
            body: "Reported as an intense virtue of the rite before departure. Allah accepts from a worshipper as soon as he draws near, and this is the nearest you will ever be.",
          },
          {
            title: "Hurry to Hajj",
            body: "\u201cHasten to perform Hajj, for none of you knows whether you will fall ill later.\u201d Delay is the enemy of intention.",
          },
          {
            title: "Fast three days of Dhul Hijjah",
            body: "On the thirteenth, fourteenth and fifteenth, intending them as part of the pilgrimage. In the Hanafi position, that intention is carried into the fast of Arafa.",
          },
          {
            title: "Fast the day of Arafa for a non-pilgrim",
            body: "For the traveller and the resident who is not on Hajj, the Prophet ﷺ recommended the fast of Arafa and the two days of Tashriq. The moral fast — restraining from sin — is the greater fast.",
          },
        ],
      },
      {
        id: "days",
        kind: "sunnat",
        title: "During the pilgrimage",
        icon: Sparkles,
        steps: [
          {
            title: "Enter Mina through the Urnah pass",
            body: "The Prophet ﷺ entered Mina from the side of the Kaaba and left it from the side of Aqabah, so that Mina would never stand behind him.",
          },
          {
            title: "Combine prayers and shorten them — two rak'ahs",
            body: "For four days in Mina, prayers are combined and shortened. Carry your own prayer mat for the open-air congregations.",
          },
          {
            title: "Enter Muzdalifah on foot and leave it on foot",
            body: "The Prophet ﷺ walked it, and combined Maghrib with Isha there. Sleep under the sky, not in a tent, if the crowd allows.",
          },
          {
            title: "Tawaf al-Wuldah — the arrival tawaf",
            body: "On the eighth, before setting out for Arafah, circle the Kaaba seven times. It is a fiercely sunnah rite and it takes an hour you will be glad you spent.",
          },
          {
            title: "Perform Umrah before Hajj if you have not",
            body: "The Prophet ﷺ and his companions made Umrah before Hajj so that their Hajj would be pure from ihram, and he called it Umratun Qurbanah — the Umrah that stands in place of the sacrifice.",
          },
        ],
      },
      {
        id: "jamarat",
        kind: "sunnat",
        title: "The manners of the stoning",
        icon: Mountain,
        steps: [
          {
            title: "Use small pebbles, one per throw",
            body: "A throw that carries several pebbles still counts as one. Take a fresh handful each time you visit the piles.",
          },
          {
            title: "Face the Kaaba, not the pile",
            body: "Do not turn your back on the House to hit stone. Say Allahu Akbar with every pebble.",
          },
          {
            title: "Do not strike or push the people around the piles",
            body: "The crowd is the point of the jamrah, not an obstacle to it. Leave the pile the moment your count is done.",
          },
        ],
      },
    ],
  },
  umrah: {
    intro:
      "Umrah keeps the Prophet's ﷺ manners intact, and every one of them costs you nothing but attention.",
    rites: [
      {
        id: "manners",
        kind: "sunnat",
        title: "The manners of the Prophet ﷺ",
        icon: Sparkles,
        steps: [
          {
            title: "Tawaf the Kaaba before you travel",
            body: "Whoever performs Umrah in his own country has the reward of an Umrah abroad. It also removes the awkwardness of learning the crowd on your first attempt.",
          },
          {
            title: "Enter from Safa, leave from Marwa",
            body: "The Prophet ﷺ entered the Haram from Safa and exited from Marwa, walking backwards out of the masjid and facing the Kaaba.",
          },
          {
            title: "Kuss and daf and na'la with confidence",
            body: "He cleansed himself privately, walked briskly, and smiled more than he spoke. Do the same.",
          },
          {
            title: "Perfume only if you are under ihram with no perfume",
            body: "Use unscented oil if you like, but never perfume. Applying scented oil to the body is different from wearing perfume, and the difference is debated — follow the safe path.",
          },
          {
            title: "Ask Allah for the three Umrahs",
            body: "The tawaf, the sa'i and the haircut. He asked His Lord to make them correct Umrahs, and a correct Umrah is forgiven of whatever came before it.",
          },
        ],
      },
    ],
  },
};

/* ------------------------------------------------------------------ */
/* Duas & dhikr                                                        */
/* ------------------------------------------------------------------ */

export const GUIDE_DUAS: Dua[] = [
  {
    id: "talbiyah",
    occasion: "On entering ihram, and after every prayer",
    arabic:
      "لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لاَ شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّيْمَةَ لَكَ وَالْمُلْكَ، لاَ إِلَهَ غَيْرَكَ",
    translit:
      "Labbayk Allahumma labbayk. Labbayk la sharika laka labbayk. Innalaha hamdu wan-ni'matu laka walmulk, la ilaha ghayruk.",
    meaning:
      "Here I am, O Allah, here I am. Here I am, You have no partner, here I am. All praise and favour are Yours, and the kingdom — there is no god but You.",
    source: "Sahih al-Bukhari & Sahih Muslim",
    journeys: ["hajj", "umrah"],
  },
  {
    id: "istighfar",
    occasion: "Standing at the Black Stone, before the first tawaf",
    arabic:
      "اللَّهُمَّ أَنْتَ رَبِّي لاَ إِلَهَ إِلاَّ أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي، وَمِنْ سُوءِ عَمَلِي",
    translit:
      "Allahumma Anta Rabbi, la ilaha illa Anta, khalaqtani wa ana 'abduk, wa ana 'ala 'ahdika wa wa'dika mastata'tu, a'udhu bika min sharri nafsi, wa min su'i 'amali.",
    meaning:
      "O Allah, You are my Lord. There is no god but You. You created me and I am Your servant. I keep Your covenant and Your promise as best I can. I seek refuge in You from the evil within myself and the evil of my deeds.",
    source: "Sahih al-Bukhari — the chief of all istighfar",
    journeys: ["hajj", "umrah"],
  },
  {
    id: "masjid",
    occasion: "At the door of Masjid al-Haram",
    arabic:
      "بِسْمِ اللَّهِ وَالصَّلاَةُ وَالسَّلاَمُ عَلَى رَسُولِ اللَّهِ، اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ",
    translit:
      "Bismillah, was-salatu was-salamu 'ala Rasuli Allah. Allahumma iftah li abwaba rahmatik.",
    meaning:
      "In the name of Allah, and prayer and peace be upon the Messenger of Allah. O Allah, open for me the doors of Your mercy.",
    source: "Sahih Muslim 1257",
    journeys: ["hajj", "umrah"],
  },
  {
    id: "kaaba",
    occasion: "On entering the Kaaba",
    arabic:
      "اللَّهُمَّ أَنْزِلْنِي مَنْزِلَكَ الْمُبَارَكَ وَأَنْتَ خَيْرُ الْمُنْزِلِينَ",
    translit:
      "Allahumma anzilni manzikal-l Mubarak, wa Anta khayrul-manzilīn.",
    meaning:
      "O Allah, place me at Your blessed station, and You are the best of those who provide for a station.",
    source: "Sahih Muslim 1258",
    journeys: ["hajj", "umrah"],
  },
  {
    id: "tashbih",
    occasion: "After every seven circuits of tawaf",
    arabic: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ سُبْحَانَ اللَّهِ الْعَظِيمِ",
    translit: "Subhan Allahi wa bihamdihi, Subhan Allahil 'Azim.",
    meaning: "Glory be to Allah and praise be to Him. Glory be to Allah, the Most Great.",
    source: "Sahih al-Bukhari & Sahih Muslim",
    count: "33 times",
    journeys: ["hajj", "umrah"],
  },
  {
    id: "kaaba-dhikr",
    occasion: "In each circuit of tawaf",
    arabic: "اللَّهُ أَكْبَرُ · سُبْحَانَ اللَّهِ · الْحَمْدُ لِلَّهِ",
    translit: "Allahu akbar. Subhan Allah. Alhamdulillah lillah.",
    meaning:
      "God is the Greatest. Glory be to Allah. All praise is due to Allah.",
    source: "Attributed to the Prophet ﷺ in the musnad of Ahmad",
    count: "33 each · 34 Allahu Akbar",
    journeys: ["hajj", "umrah"],
  },
  {
    id: "arafa",
    occasion: "Standing in Arafah — the best dua of any day",
    arabic:
      "اللَّهُمَّ إِنِّي ظَلَمْتُ نَفْسِي ظُلْمًا كَثِيرًا، وَلاَ يَغْفِرُ الذُّنُوبَ إِلاَّ أَنْتَ، فَاغْفِرْ لِي مَغْفِرَةً مِنْ عِنْدِكَ وَارْحَمْنِي، إِنَّكَ أَنْتَ الْغَفُورُ الرَّحِيمُ",
    translit:
      "Allahumma inni zalamtu nafsi zulman kathīran, wa la yaghfirudh-dhunuba illa Anta, faghfir li maghfiratan min 'indika warhamnī. Innaka Antal-Ghafurur-Rahīm.",
    meaning:
      "O Allah, I have wronged myself greatly, and none forgives sins except You. So forgive me with a forgiveness from You and have mercy on me. Truly You are the All-Forgiving, the Most Merciful.",
    source: "Sahih Muslim 1255 — Abu Hurayrah narrates it from the Prophet ﷺ",
    journeys: ["hajj"],
  },
  {
    id: "jamrah",
    occasion: "At the middle pile, Jamarat al-Waqt",
    arabic: "اللَّهُمَّ إِنَّكَ عَدْلٌ وَأَنْتَ رَبُّ الْعَرْشِ",
    translit:
      "Allahumma innaka 'adlun, wa Anta Rabbul-'Arsh.",
    meaning: "O Allah, You are Justice itself, and You are the Lord of the Throne.",
    source:
      "From the talbiyah of Zayd ibn As'ad, reported by al-Bayhaqi — recite it before your first throw",
    journeys: ["hajj"],
  },
  {
    id: "dhikr-general",
    occasion: "In Mina, on the days of Tashriq",
    arabic:
      "اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، لاَ إِلَهَ إِلاَّ اللَّهُ، اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، وَلِلَّهِ الْحَمْدُ",
    translit:
      "Allahu Akbar, Allahu Akbar. La ilaha illallah, Allahu Akbar, Allahu Akbar. Walillahil-hamd.",
    meaning:
      "God is the Greatest, God is the Greatest. There is no god but God. God is the Greatest, God is the Greatest. And all praise is due to Allah.",
    source: "Sunat an-Nasa'i and Jami' at-Tirmidhi",
    journeys: ["hajj"],
  },
  {
    id: "ramah",
    occasion: "Between Safa and Marwa, walking the sa'i",
    arabic: "رَبَّنَا إِنَّا ظَلَمْنَا أَنفُسَنَا",
    translit: "Rabbana inna zalamna anfusana.",
    meaning: "Our Lord, we have wronged ourselves.",
    source:
      "Fath Makkah 6 — the prayer of the Kaaba after the tawaf of Qubbatain",
    journeys: ["hajj", "umrah"],
  },
];

/* ------------------------------------------------------------------ */
/* What breaks it                                                      */
/* ------------------------------------------------------------------ */

export const GUIDE_MISTAKES: Record<Journey, Mistake[]> = {
  hajj: [
    {
      wrong: "Arriving at Arafah after sunset on the ninth.",
      right: "Leave Mina after the afternoon prayer on the eighth. The pillar is unforgiving.",
    },
    {
      wrong: "Taking the ihram off at the eighth.",
      right: "The ihram lasts until the haircut on the twelfth or thirteenth — or until you have made Umrah.",
    },
    {
      wrong: "Throwing a handful of pebbles at each jamrah.",
      right: "One pebble, one throw. A handful still counts as a single pebble.",
    },
    {
      wrong: "Stopping in the middle of the sa'i path for a photograph.",
      right: "Never leave the marked path mid-round. Break the sa'i and it is void; return and redo it.",
    },
    {
      wrong: "Spending the days of Tashriq in Makkah.",
      right: "Mina is the home of Tashriq. Leave Mina on the twelfth, not on the eleventh.",
    },
    {
      wrong: "Applying scented perfume after the ihram.",
      right: "Perfume is the most commonly and most expensively broken prohibition. Scented oil on skin is a different matter; a bottle is not.",
    },
    {
      wrong: "Slaughtering the qurbani a week early, before Hajj.",
      right: "The animal is for the tenth, eleventh or twelfth. Earlier slaughter does not count for this Hajj.",
    },
    {
      wrong: "Wearing stitched shirts and trousers under the ihram.",
      right: "Stitching is prohibited while in ihram, not only for the outer garment. Men wear the two unstitched sheets and nothing else.",
    },
    {
      wrong: "Standing at the jamrah facing the pile.",
      right: "Face the Kaaba throughout the stoning. Turning your back on the House to throw stone is the wrong posture.",
    },
    {
      wrong: "Doing the tawaf before making wudu at the Haram.",
      right: "Tawaf is void without purity. Wudu first, every time, no matter how tired you are.",
    },
  ],
  umrah: [
    {
      wrong: "Doing the tawaf and sa'i before the miqat.",
      right: "Rites performed outside the state of ihram are void. Enter ihram first — at the miqat or nearer, if washed and dressed.",
    },
    {
      wrong: "Counting the tawaf on a miswak or a ring.",
      right: "Count on your fingers and confirm every seven. An extra circuit is worse than a missing one.",
    },
    {
      wrong: "Wearing a watch strap or stitched shirt under the ihram.",
      right: "Anything that required a needle and thread is prohibited while in the state.",
    },
    {
      wrong: "Skipping the tashbih after the tawaf.",
      right: "Subhan Allah wa bihamdihi, Subhan Allahil 'Azim, thirty-three times. The Prophet ﷺ never left it.",
    },
    {
      wrong: "Removing the ihram before the sa'i.",
      right: "The hair is cut after the sa'i. A haircut after tawaf but before sa'i is a serious error.",
    },
    {
      wrong: "Performing tawaf in a state of janabah.",
      right: "A ghusl is obligatory. A shower taken for comfort at the wrong moment will void your tawaf.",
    },
    {
      wrong: "Saying the talbiyah throughout the tawaf.",
      right: "Silence in the tawaf. It is said at Safa to Marwa, and nowhere else in Umrah.",
    },
    {
      wrong: "Using a razor instead of clippers in Mina.",
      right: "It is a needless risk of cutting the skin in a crowd. Clippers and a small mirror are enough.",
    },
  ],
};

export const GUIDE_MISTAKES_NOTE =
  "Every row on this list is a real mistake made in a real Hajj season.";