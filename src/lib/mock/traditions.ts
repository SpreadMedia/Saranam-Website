import type { DeekshaPage } from "../types";

// Deeksha guides for the traditions beyond Ayyappa. Practices differ widely by
// region, temple and Guru; wording is deliberately general and every page is
// marked for review by the religious editorial team before launch.
const attribution = { source: "SARANAM editorial team", reviewer: "Pending editorial review", updatedAt: "2026-11-25" };

type Section = DeekshaPage["sections"][number];
type Def = { slug: string; title: string; summary: string; sections: Section[] };

const build = (tradition: string, faq: string, defs: Def[]): DeekshaPage[] =>
  defs.map((d, i) => ({ ...d, tradition, order: i + 1, attribution, relatedFaqCategory: i === 0 || d.slug === "niyamalu" ? faq : undefined }));

const commonNiyamalu = [
  "Bathe early in the morning and again in the evening before prayer.",
  "Perform pooja morning and evening.",
  "Observe brahmacharya (celibacy).",
  "Eat simple vegetarian (satvik) food. Avoid alcohol, tobacco and intoxicants.",
  "Speak gently and truthfully; avoid anger, arguments and harsh words.",
  "Sleep simply, often on a mat on the floor.",
];

const varies = {
  heading: "When practices differ",
  body: [
    "Rules, colours and durations differ between regions, temples and Guru traditions. Where they differ from this page, follow your Guru and the temple where you took the mala.",
  ],
};

const hanuman = build("hanuman", "hanuman-mala", [
  {
    slug: "what-is-hanuman-mala",
    title: "What is Hanuman Mala?",
    summary: "The Deeksha of Sri Anjaneya Swamy: who observes it, how long and why.",
    sections: [
      {
        heading: "A vow to Sri Anjaneya",
        body: [
          "Hanuman Mala, also called Hanuman Deeksha or Anjaneya Deeksha, is a vow taken by devotees of Sri Hanuman. The devotee wears a mala, dresses in orange clothes and follows a disciplined life of prayer, simple food and service.",
          "Hanuman is revered as the perfect devotee of Sri Rama: strong, humble, fearless and devoted. The Deeksha is a way of cultivating those qualities in one's own life.",
        ],
      },
      {
        heading: "Duration and season",
        body: [
          "The Deeksha is commonly observed for 41 days, with shorter periods of 21 or 11 days also followed. In the Telugu states many devotees time it to complete around Hanuman Jayanti, celebrated there in the month of Vaishakha.",
        ],
      },
      {
        heading: "Completing the Deeksha",
        body: [
          "Devotees conclude with Mala Viramana at an Anjaneya temple. Kondagattu in Telangana is one of the best-known destinations, and many temples hold Hanuman Jayanti celebrations for devotees completing their mala.",
        ],
      },
    ],
  },
  {
    slug: "niyamalu",
    title: "Hanuman Mala Niyamalu",
    summary: "The disciplines commonly followed during Hanuman Deeksha.",
    sections: [
      {
        heading: "Commonly followed Niyamalu",
        body: ["The following disciplines are widely observed:"],
        list: [
          "Wear the mala throughout the Deeksha.",
          "Wear orange clothes.",
          "Apply sindhoora on the forehead.",
          ...commonNiyamalu,
          "Recite the Hanuman Chalisa every day.",
        ],
      },
      varies,
    ],
  },
  {
    slug: "daily-practices",
    title: "Daily Practices",
    summary: "Morning and evening worship, and the special days of the week.",
    sections: [
      {
        heading: "Morning",
        body: ["A simple morning routine:"],
        list: ["Bathe and apply sindhoora.", "Light the lamp before Sri Anjaneya.", "Recite the Hanuman Chalisa.", "Chant Sri Rama nama: \"Sri Rama Jaya Rama Jaya Jaya Rama\"."],
      },
      {
        heading: "Tuesdays and Saturdays",
        body: [
          "Tuesdays and Saturdays are especially dear to Hanuman. Devotees visit the temple, offer sindhoora, and may offer a garland of betel leaves (tamalapaku) or vadamala.",
        ],
      },
      {
        heading: "Evening",
        body: ["Evening prayer often includes bhajans and Rama nama sankeertana with fellow devotees."],
      },
    ],
  },
  {
    slug: "rituals",
    title: "Rituals of Hanuman Deeksha",
    summary: "Mala Dharana, weekly worship, Hanuman Jayanti and Mala Viramana.",
    sections: [
      { heading: "Mala Dharana", body: ["The mala is worn at a temple or by a Guru, with the vow taken before Sri Anjaneya."] },
      { heading: "Hanuman Jayanti", body: ["The birth festival of Hanuman is the high point of the Deeksha for many devotees, with special pooja, Chalisa parayana and processions."] },
      { heading: "Mala Viramana", body: ["The mala is removed with prayer at an Anjaneya temple, completing the Deeksha."] },
    ],
  },
]);

const bhavani = build("bhavani", "bhavani-deeksha", [
  {
    slug: "what-is-bhavani-deeksha",
    title: "What is Bhavani Deeksha?",
    summary: "The Deeksha of Goddess Kanaka Durga of Indrakeeladri, observed in red.",
    sections: [
      {
        heading: "A vow to the Divine Mother",
        body: [
          "Bhavani Deeksha is a vow to Goddess Kanaka Durga, worshipped as Bhavani at Indrakeeladri in Vijayawada. Devotees, called Bhavanis, wear red clothes and a mala, apply kumkum, and follow a life of prayer and discipline.",
        ],
      },
      {
        heading: "Duration and season",
        body: [
          "A full Mandala of 41 days is common, and shorter periods are also observed as the Guru advises. Many devotees take the mala in the Karthika month so that the Deeksha ends in Margasira.",
        ],
      },
      {
        heading: "Deeksha Viramana at Indrakeeladri",
        body: [
          "The Deeksha is commonly completed at the Bhavani Deeksha Viramana at Indrakeeladri, usually held in Margasira (around December), when large numbers of Bhavanis arrive to offer their Irumudi and remove the mala. Confirm the dates each year with the temple's official announcements.",
        ],
      },
    ],
  },
  {
    slug: "niyamalu",
    title: "Bhavani Deeksha Niyamalu",
    summary: "The disciplines commonly followed during Bhavani Deeksha.",
    sections: [
      {
        heading: "Commonly followed Niyamalu",
        body: ["The following disciplines are widely observed:"],
        list: ["Wear the mala and red clothes throughout the Deeksha.", "Apply kumkum on the forehead.", ...commonNiyamalu, "Address fellow devotees as Bhavani."],
      },
      varies,
    ],
  },
  {
    slug: "daily-practices",
    title: "Daily Practices",
    summary: "Daily worship of the Goddess during the Deeksha.",
    sections: [
      {
        heading: "Morning and evening",
        body: ["A simple routine:"],
        list: ["Bathe and apply kumkum.", "Light the lamp before the Goddess.", "Chant Durga stotras or Lalitha Sahasranamam as your Guru guides.", "Close with harathi."],
      },
      { heading: "Fridays", body: ["Fridays are special to the Goddess. Many Bhavanis visit a Durga temple and offer kumkum archana."] },
    ],
  },
  {
    slug: "rituals",
    title: "Rituals of Bhavani Deeksha",
    summary: "Mala Dharana, Irumudi, Giri Pradakshina and Deeksha Viramana.",
    sections: [
      { heading: "Mala Dharana", body: ["The mala is worn at a temple or by a Guru Bhavani, with the vow taken before the Goddess."] },
      { heading: "Irumudi", body: ["Devotees carry an Irumudi of offerings for the Goddess to Indrakeeladri."] },
      { heading: "Giri Pradakshina", body: ["Many devotees walk around the Indrakeeladri hill in devotion before darshan."] },
      { heading: "Deeksha Viramana", body: ["The mala is removed at Indrakeeladri during the Viramana, completing the Deeksha."] },
    ],
  },
]);

const venkateswara = build("venkateswara", "venkateswara-mala", [
  {
    slug: "what-is-govinda-mala",
    title: "What is Govinda Mala?",
    summary: "The Deeksha of Sri Venkateswara Swamy, Lord of the Seven Hills.",
    sections: [
      {
        heading: "A vow to the Lord of Tirumala",
        body: [
          "Venkateswara Swamy Mala, widely known as Govinda Mala, is a vow to Sri Venkateswara of Tirumala. Devotees wear a tulasi mala and yellow clothes, chant the names of Govinda and live simply until they complete their darshan at Tirumala.",
        ],
      },
      {
        heading: "Duration",
        body: ["The length of the Deeksha varies by tradition. Many devotees observe 41 days; others follow a shorter period as their Guru advises."],
      },
      {
        heading: "Completing the Deeksha",
        body: [
          "The Deeksha is completed with darshan at Tirumala. Many devotees climb the hill on foot by the traditional footpaths as part of their vow.",
        ],
      },
    ],
  },
  {
    slug: "niyamalu",
    title: "Govinda Mala Niyamalu",
    summary: "The disciplines commonly followed during Govinda Mala.",
    sections: [
      {
        heading: "Commonly followed Niyamalu",
        body: ["The following disciplines are widely observed:"],
        list: ["Wear the tulasi mala throughout the Deeksha.", "Wear yellow clothes.", "Apply the Srivaishnava namam (tilak).", ...commonNiyamalu, "Chant \"Govinda\" throughout the day."],
      },
      varies,
    ],
  },
  {
    slug: "daily-practices",
    title: "Daily Practices",
    summary: "Suprabhatam, Govinda namalu and Saturday worship.",
    sections: [
      {
        heading: "Morning",
        body: ["A simple routine:"],
        list: ["Bathe and apply the namam.", "Recite or listen to the Sri Venkatesa Suprabhatam.", "Light the lamp and offer tulasi.", "Chant \"Om Namo Venkatesaya\"."],
      },
      { heading: "Saturdays", body: ["Saturdays are special to Sri Venkateswara. Devotees visit a Venkateswara temple and chant the Govinda namalu."] },
      { heading: "Evening", body: ["Evening worship may include Vishnu Sahasranamam or bhajans."] },
    ],
  },
  {
    slug: "rituals",
    title: "Rituals of Govinda Mala",
    summary: "Mala Dharana, the climb to Tirumala, darshan and Mala Viramana.",
    sections: [
      { heading: "Mala Dharana", body: ["The tulasi mala is worn at a temple or by a Guru, with the vow taken before Sri Venkateswara."] },
      { heading: "Padayatra to Tirumala", body: ["Many devotees walk to Tirumala, climbing the sacred hill by the traditional footpaths while chanting \"Govinda\"."] },
      { heading: "Darshan and offerings", body: ["After darshan, devotees make offerings as per their vow; many offer their hair (talanilalu) as a sign of surrender."] },
      { heading: "Mala Viramana", body: ["The mala is removed with prayer, completing the Deeksha."] },
    ],
  },
]);

const shiva = build("shiva", "shiva-mala", [
  {
    slug: "what-is-shiva-mala",
    title: "What is Shiva Mala?",
    summary: "The Deeksha of Lord Shiva with the rudraksha and the Panchakshari mantra.",
    sections: [
      {
        heading: "A vow to Lord Shiva",
        body: [
          "Shiva Mala, or Shiva Deeksha, is a vow to Lord Shiva. Devotees wear a rudraksha mala and cream-coloured clothes, apply vibhuti and chant the Panchakshari mantra, Om Namah Shivaya, through the day.",
        ],
      },
      {
        heading: "Duration and season",
        body: ["The Deeksha is commonly observed for 41 days, often timed to end at Maha Shivaratri. Some devotees also observe it in the holy Karthika month."],
      },
      {
        heading: "Completing the Deeksha",
        body: ["Devotees complete the Deeksha with darshan at a Shiva kshetra. Srisailam is a much-loved destination, and many devotees walk there around Maha Shivaratri."],
      },
    ],
  },
  {
    slug: "niyamalu",
    title: "Shiva Mala Niyamalu",
    summary: "The disciplines commonly followed during Shiva Deeksha.",
    sections: [
      {
        heading: "Commonly followed Niyamalu",
        body: ["The following disciplines are widely observed:"],
        list: ["Wear the rudraksha mala throughout the Deeksha.", "Apply vibhuti on the forehead.", "Wear cream-coloured clothes.", ...commonNiyamalu, "Chant Om Namah Shivaya through the day."],
      },
      varies,
    ],
  },
  {
    slug: "daily-practices",
    title: "Daily Practices",
    summary: "Abhishekam, the Panchakshari and Monday worship.",
    sections: [
      {
        heading: "Morning and evening",
        body: ["A simple routine:"],
        list: ["Bathe and apply vibhuti.", "Offer water or milk abhishekam and bilva leaves to the Shiva Lingam.", "Chant Om Namah Shivaya on the rudraksha mala.", "Recite the Maha Mrityunjaya mantra."],
      },
      { heading: "Mondays", body: ["Mondays (Somavaram) are special to Lord Shiva. Many devotees fast and visit a Shiva temple."] },
    ],
  },
  {
    slug: "rituals",
    title: "Rituals of Shiva Deeksha",
    summary: "Mala Dharana, abhishekam, Maha Shivaratri and Mala Viramana.",
    sections: [
      { heading: "Mala Dharana", body: ["The rudraksha mala is worn at a Shiva temple or by a Guru, with the vow taken before the Lingam."] },
      { heading: "Maha Shivaratri", body: ["On Maha Shivaratri devotees fast, offer abhishekam through the night and keep jagarana (night vigil)."] },
      { heading: "Mala Viramana", body: ["The mala is removed with prayer after darshan, completing the Deeksha."] },
    ],
  },
]);

const sai = build("sai-baba", "sai-baba-mala", [
  {
    slug: "what-is-sai-deeksha",
    title: "What is Sai Baba Mala?",
    summary: "The Sai Deeksha: faith, patience and service.",
    sections: [
      {
        heading: "A vow to Shirdi Sai Baba",
        body: [
          "Sai Baba Mala, or Sai Deeksha, is a vow to Sri Shirdi Sai Baba. Devotees wear a mala, dress in white, and live by Baba's teaching of Shraddha and Saburi: faith and patience.",
        ],
      },
      { heading: "Duration", body: ["The Deeksha is commonly observed for 41 days, or for a period the Guru advises."] },
      {
        heading: "Completing the Deeksha",
        body: ["Devotees complete the Deeksha with darshan at Shirdi or at a Sai Baba temple, and many mark it with annadanam or another act of service."],
      },
    ],
  },
  {
    slug: "niyamalu",
    title: "Sai Deeksha Niyamalu",
    summary: "The disciplines commonly followed during Sai Deeksha.",
    sections: [
      {
        heading: "Commonly followed Niyamalu",
        body: ["The following disciplines are widely observed:"],
        list: ["Wear the mala throughout the Deeksha.", "Wear white clothes.", ...commonNiyamalu, "Serve others and share food with those in need, as Baba taught."],
      },
      varies,
    ],
  },
  {
    slug: "daily-practices",
    title: "Daily Practices",
    summary: "Aarti, Sai Satcharitra and Thursday worship.",
    sections: [
      {
        heading: "Through the day",
        body: ["Many devotees follow the rhythm of the Shirdi aartis:"],
        list: ["Kakad Aarti at dawn.", "Madhyan Aarti at midday.", "Dhoop Aarti at sunset.", "Shej Aarti at night."],
      },
      { heading: "Sai Satcharitra", body: ["Reading a chapter of the Sai Satcharitra each day is a common practice during the Deeksha."] },
      { heading: "Thursdays", body: ["Thursdays are special to Sai Baba. Devotees visit a Sai temple and join the bhajans."] },
    ],
  },
  {
    slug: "rituals",
    title: "Rituals of Sai Deeksha",
    summary: "Mala Dharana, Satcharitra parayana, Shirdi darshan and Mala Viramana.",
    sections: [
      { heading: "Mala Dharana", body: ["The mala is worn at a Sai temple or by a Guru, with the vow taken before Baba."] },
      { heading: "Satcharitra parayana", body: ["Some devotees complete a reading of the Sai Satcharitra over seven days (saptaha)."] },
      { heading: "Mala Viramana", body: ["The mala is removed with prayer after darshan, completing the Deeksha."] },
    ],
  },
]);

const lakshmi = build("kanaka-maha-lakshmi", "kanaka-maha-lakshmi-mala", [
  {
    slug: "what-is-kanaka-maha-lakshmi-mala",
    title: "What is Kanaka Maha Lakshmi Mala?",
    summary: "The Deeksha of Sri Kanaka Maha Lakshmi, presiding goddess of Visakhapatnam.",
    sections: [
      {
        heading: "A vow to Sri Kanaka Maha Lakshmi",
        body: [
          "Kanaka Maha Lakshmi Mala is a vow to Sri Kanaka Mahalakshmi Ammavaru, the presiding goddess of Visakhapatnam, whose temple stands at Burujupeta. Devotees wear a mala and green clothes, and worship the Goddess with kumkum and prayer.",
        ],
      },
      {
        heading: "The month of Margasira",
        body: [
          "The holy month of Margasira is the great season of the Goddess, when the temple holds its annual celebrations and devotees observe the Margasira Lakshmivara (Thursday) vratam.",
        ],
      },
    ],
  },
  {
    slug: "niyamalu",
    title: "Kanaka Maha Lakshmi Mala Niyamalu",
    summary: "The disciplines commonly followed during the Deeksha.",
    sections: [
      {
        heading: "Commonly followed Niyamalu",
        body: ["The following disciplines are widely observed:"],
        list: ["Wear the mala throughout the Deeksha.", "Apply kumkum and turmeric.", "Wear green clothes.", ...commonNiyamalu],
      },
      varies,
    ],
  },
  {
    slug: "daily-practices",
    title: "Daily Practices",
    summary: "Daily Lakshmi pooja and the Thursday vratam.",
    sections: [
      {
        heading: "Morning and evening",
        body: ["A simple routine:"],
        list: ["Bathe and apply kumkum.", "Light the lamp before the Goddess.", "Chant the Lakshmi Ashtottaram or the Mahalakshmi Ashtakam.", "Offer flowers and harathi."],
      },
      { heading: "Thursdays in Margasira", body: ["On the Thursdays of Margasira, devotees observe the Lakshmivara vratam with special pooja and offerings."] },
    ],
  },
  {
    slug: "rituals",
    title: "Rituals of the Deeksha",
    summary: "Mala Dharana, kumkum archana and completion at the temple.",
    sections: [
      { heading: "Mala Dharana", body: ["The mala is worn at the temple or by a Guru, with the vow taken before the Goddess."] },
      { heading: "Kumkum archana", body: ["Offering kumkum while chanting the names of the Goddess is central to the Deeksha."] },
      { heading: "Mala Viramana", body: ["The mala is removed with prayer after darshan at Sri Kanaka Mahalakshmi Temple, completing the Deeksha."] },
    ],
  },
]);

export const otherDeekshaPages: DeekshaPage[] = [...hanuman, ...bhavani, ...venkateswara, ...shiva, ...sai, ...lakshmi];
