import type { DeekshaPage, Tradition } from "../types";
import { otherDeekshaPages } from "./traditions";

const reviewed = { source: "SARANAM editorial team", updatedAt: "2026-11-20" };

export const traditions: Tradition[] = [
  {
    slug: "ayyappa",
    name: "Ayyappa Deeksha",
    deity: "Sri Ayyappa Swamy",
    status: "active",
    summary:
      "The 41-day Mandala vratham observed by Ayyappa devotees before the pilgrimage to Sabarimala, a period of discipline, simplicity and devotion.",
    greeting: "Swamiye Saranam Ayyappa",
    duration: "41 days (Mandala)",
    attire: "Black",
    culmination: "Pilgrimage to Sabarimala with the Irumudi",
    holyDays: "Mandala Pooja, Makaravilakku",
    faqCategory: "ayyappa-deeksha",
    accent: "#141210",
  },
  {
    slug: "hanuman",
    name: "Hanuman Mala",
    deity: "Sri Anjaneya Swamy",
    status: "active",
    summary:
      "A Deeksha of strength, service and devotion to Sri Rama's greatest devotee, commonly completed around Hanuman Jayanti.",
    greeting: "Jai Sri Ram, Jai Hanuman",
    duration: "41 days, or 21 or 11 days",
    attire: "Orange",
    culmination: "Mala Viramana at an Anjaneya temple, such as Kondagattu",
    holyDays: "Tuesdays, Saturdays, Hanuman Jayanti",
    faqCategory: "hanuman-mala",
    accent: "#e8741c",
  },
  {
    slug: "bhavani",
    name: "Bhavani Deeksha",
    deity: "Sri Kanaka Durga (Bhavani)",
    status: "active",
    summary:
      "The Deeksha of the Divine Mother of Indrakeeladri, observed in red, and completed with the Deeksha Viramana at Vijayawada.",
    greeting: "Jai Bhavani",
    duration: "41 days, or shorter periods as advised",
    attire: "Red",
    culmination: "Bhavani Deeksha Viramana at Indrakeeladri, Vijayawada",
    holyDays: "Fridays, Navaratri, Margasira masam",
    faqCategory: "bhavani-deeksha",
    accent: "#c0262d",
  },
  {
    slug: "venkateswara",
    name: "Venkateswara Swamy Mala",
    deity: "Sri Venkateswara Swamy",
    status: "active",
    summary:
      "Govinda Mala: a vow to the Lord of the Seven Hills, completed with darshan at Tirumala, often after climbing the sacred hill on foot.",
    greeting: "Govinda, Govinda",
    duration: "As advised by your Guru, often 41 days",
    attire: "Yellow",
    culmination: "Darshan at Tirumala, often after walking up the hill",
    holyDays: "Saturdays, Vaikuntha Ekadasi, Brahmotsavam",
    faqCategory: "venkateswara-mala",
    accent: "#f2c230",
  },
  {
    slug: "shiva",
    name: "Shiva Mala",
    deity: "Lord Shiva",
    status: "active",
    summary:
      "A vow to Lord Shiva with the rudraksha and the Panchakshari mantra, commonly completed around Maha Shivaratri at a Shiva kshetra such as Srisailam.",
    greeting: "Om Namah Shivaya",
    duration: "41 days, often ending at Maha Shivaratri",
    attire: "Cream",
    culmination: "Darshan at a Shiva kshetra such as Srisailam",
    holyDays: "Mondays, Karthika masam, Maha Shivaratri",
    faqCategory: "shiva-mala",
    accent: "#efe3c4",
  },
  {
    slug: "sai-baba",
    name: "Sai Baba Mala",
    deity: "Sri Shirdi Sai Baba",
    status: "active",
    summary:
      "Sai Deeksha: a vow of faith and patience (Shraddha and Saburi) observed in white, completed with darshan at Shirdi or a Sai temple.",
    greeting: "Om Sai Ram",
    duration: "41 days, or as advised",
    attire: "White",
    culmination: "Darshan at Shirdi or a Sai Baba temple",
    holyDays: "Thursdays, Guru Purnima, Vijayadasami",
    faqCategory: "sai-baba-mala",
    accent: "#ffffff",
  },
  {
    slug: "kanaka-maha-lakshmi",
    name: "Kanaka Maha Lakshmi Mala",
    deity: "Sri Kanaka Maha Lakshmi",
    status: "active",
    summary:
      "A vow to Sri Kanaka Maha Lakshmi, the presiding goddess of Visakhapatnam, observed especially in the holy month of Margasira.",
    greeting: "Jai Kanaka Maha Lakshmi",
    duration: "Margasira masam, or as advised",
    attire: "Green",
    culmination: "Darshan at Sri Kanaka Mahalakshmi Temple, Visakhapatnam",
    holyDays: "Thursdays in Margasira masam",
    faqCategory: "kanaka-maha-lakshmi-mala",
    accent: "#2e8b47",
  },
];

const ayyappaPages: DeekshaPage[] = [
  {
    slug: "what-is-ayyappa-deeksha",
    tradition: "ayyappa",
    title: "What is Ayyappa Deeksha?",
    summary: "An introduction to the Mandala vratham, who observes it and why.",
    order: 1,
    relatedFaqCategory: "ayyappa-deeksha",
    attribution: reviewed,
    sections: [
      {
        heading: "A vow of 41 days",
        body: [
          "Ayyappa Deeksha is a vow (vratham) taken by devotees of Sri Ayyappa Swamy, traditionally for a Mandala period of 41 days before travelling to Sabarimala. The devotee wears a sacred mala, lives simply and follows a set of disciplines known as the Deeksha Niyamalu.",
          "From the day the mala is worn, the devotee is addressed as \"Swamy\", and in turn sees Swamy in every person they meet. This shared identity is at the heart of the Deeksha.",
        ],
      },
      {
        heading: "Who observes the Deeksha",
        body: [
          "The Deeksha is observed by devotees of all backgrounds. A devotee taking the Deeksha for the first time is called a Kanni Swamy. A devotee who has completed many Deekshas and guides others is respected as a Guru Swamy.",
        ],
      },
      {
        heading: "How it begins and ends",
        body: [
          "The Deeksha usually begins with Mala Dharanam, when a Guru Swamy places the mala on the devotee, often at a temple. It concludes after the pilgrimage, when the mala is removed with prayer.",
        ],
      },
    ],
  },
  {
    slug: "significance",
    tradition: "ayyappa",
    title: "Significance of Deeksha",
    summary: "Why devotees take the vow and what the Deeksha period means.",
    order: 2,
    attribution: reviewed,
    sections: [
      {
        heading: "Discipline as devotion",
        body: [
          "The Deeksha turns everyday life into an offering. Simple food, early rising, regular prayer and restraint in speech and conduct help the devotee turn the mind inward.",
          "Many devotees describe the Deeksha as a reset: a period to set aside habits, practise patience and return to daily life with renewed clarity.",
        ],
      },
      {
        heading: "Equality among devotees",
        body: [
          "Devotees in Deeksha dress alike and call each other Swamy. Differences of wealth, status and background are set aside for the duration of the vow.",
        ],
      },
      {
        heading: "Tattvamasi",
        body: [
          "The words \"Tat Tvam Asi\" (\"That thou art\") are associated with Sabarimala. They remind the devotee that the divine they seek also lives within.",
        ],
      },
    ],
  },
  {
    slug: "understanding-the-deeksha-period",
    tradition: "ayyappa",
    title: "Understanding the Deeksha Period",
    summary: "The Mandala season, the 41 days and the journey to Sabarimala.",
    order: 3,
    attribution: reviewed,
    sections: [
      {
        heading: "The Mandala season",
        body: [
          "The Mandala season generally begins in the Malayalam month of Vrischikam (mid-November) and leads to Mandala Pooja. The pilgrimage season continues to Makaravilakku in mid-January.",
          "Devotees time their Deeksha so that the 41 days are complete before they set out on the pilgrimage. Exact dates vary each year and by Guru tradition.",
        ],
      },
      {
        heading: "Stages of the Deeksha",
        body: ["A typical Deeksha moves through these stages:"],
        list: [
          "Mala Dharanam: wearing the mala and taking the vow.",
          "The Mandala: 41 days of daily practices and Niyamalu.",
          "Irumudi Kattu: preparing the sacred two-compartment bundle before departure.",
          "The pilgrimage to Sabarimala and darshan.",
          "Mala Visarjanam: removing the mala on return, with prayer.",
        ],
      },
    ],
  },
  {
    slug: "niyamalu",
    tradition: "ayyappa",
    title: "Deeksha Niyamalu",
    summary: "The commonly followed disciplines of the Ayyappa Deeksha.",
    order: 4,
    relatedFaqCategory: "deeksha-niyamalu",
    attribution: reviewed,
    sections: [
      {
        heading: "Commonly followed Niyamalu",
        body: [
          "The following disciplines are widely observed. Practices differ between regions and Guru traditions, so follow the guidance of your Guru Swamy where it differs.",
        ],
        list: [
          "Wear the mala throughout the Deeksha period.",
          "Bathe early in the morning and in the evening before prayer.",
          "Perform pooja and prayers every morning and evening.",
          "Wear simple black clothes.",
          "Observe brahmacharya (celibacy).",
          "Eat simple vegetarian (satvik) food. Avoid alcohol, tobacco and intoxicants.",
          "Speak gently and avoid anger, arguments and harsh words.",
          "Walk barefoot where possible.",
          "Do not cut hair or shave during the Deeksha.",
          "Sleep simply, often on a mat on the floor.",
          "Address every person as Swamy (and women devotees as Malikappuram or Mata).",
        ],
      },
      {
        heading: "When circumstances differ",
        body: [
          "Health, work and family situations sometimes make a rule hard to follow. Speak with your Guru Swamy about how to observe the Deeksha sincerely in your circumstances.",
        ],
      },
    ],
  },
  {
    slug: "daily-practices",
    tradition: "ayyappa",
    title: "Daily Practices",
    summary: "A simple outline of a devotee's day during the Deeksha.",
    order: 5,
    attribution: reviewed,
    sections: [
      {
        heading: "Morning practices",
        body: ["Many devotees begin the day before sunrise:"],
        list: [
          "Rise early and bathe.",
          "Light a lamp before the image of Sri Ayyappa.",
          "Chant the Saranu Gosha and morning slokas.",
          "Offer flowers and prasadam as your tradition guides.",
        ],
      },
      {
        heading: "Evening practices",
        body: ["The evening is a time for collective prayer:"],
        list: [
          "Bathe again before the evening pooja.",
          "Light the lamp and offer harathi.",
          "Join bhajans with fellow Swamies where possible.",
          "Close the day with Harivarasanam.",
        ],
      },
      {
        heading: "Throughout the day",
        body: [
          "Keep the Saranu Gosha on your lips, practise patience, and look for chances to serve others, for example through annadhanam.",
        ],
      },
    ],
  },
  {
    slug: "rituals",
    tradition: "ayyappa",
    title: "Rituals",
    summary: "Mala Dharanam, Padi Puja, Irumudi Kattu and Mala Visarjanam.",
    order: 6,
    attribution: reviewed,
    sections: [
      {
        heading: "Mala Dharanam",
        body: [
          "The ceremony of wearing the mala, usually performed by a Guru Swamy at a temple or at the Guru's home. The devotee takes the vow and from that moment observes the Niyamalu.",
        ],
      },
      {
        heading: "Padi Puja",
        body: [
          "A pooja to the eighteen sacred steps (Pathinettam Padi), recreated with lamps and decorations. Devotees host Padi Pujas at homes and temples during the season, with bhajans and prasadam.",
        ],
      },
      {
        heading: "Irumudi Kattu",
        body: [
          "Before the pilgrimage, the Guru Swamy ties the Irumudi, a cloth bundle with two compartments. The front holds offerings for the deity, including a coconut filled with ghee. The back holds provisions for the journey. Only devotees carrying the Irumudi climb the eighteen steps.",
        ],
      },
      {
        heading: "Mala Visarjanam",
        body: [
          "On returning from the pilgrimage, the devotee removes the mala with prayer, completing the Deeksha.",
        ],
      },
    ],
  },
  {
    slug: "mala-significance",
    tradition: "ayyappa",
    title: "Mala Significance",
    summary: "What the Deeksha mala represents and how it is worn.",
    order: 7,
    attribution: reviewed,
    sections: [
      {
        heading: "The mala",
        body: [
          "The Deeksha mala is commonly made of tulasi or rudraksha beads, often with a locket of Sri Ayyappa. It is a visible sign of the vow and a constant reminder of the disciplines the devotee has accepted.",
          "Once worn, the mala is kept on throughout the Deeksha and treated with respect.",
        ],
      },
    ],
  },
  {
    slug: "saranu-gosha",
    tradition: "ayyappa",
    title: "Saranu Gosha",
    summary: "The call of surrender chanted by Ayyappa devotees.",
    order: 8,
    attribution: reviewed,
    sections: [
      {
        heading: "Swamiye Saranam Ayyappa",
        body: [
          "The Saranu Gosha is the chant of surrender to Sri Ayyappa. Devotees chant it during pooja, while travelling and on the climb to Sabarimala. The full Saranu Gosha lists the many names of the deity, each followed by \"Saranam Ayyappa\".",
          "Read the full text, transliteration and meaning in the Devotional Knowledge library.",
        ],
      },
    ],
  },
  {
    slug: "role-of-guru-swamy",
    tradition: "ayyappa",
    title: "Role of the Guru Swamy",
    summary: "Why the Guru Swamy is central to the Deeksha.",
    order: 9,
    attribution: reviewed,
    sections: [
      {
        heading: "Guide through the Deeksha",
        body: [
          "A Guru Swamy is an experienced devotee who has completed many Deekshas. The Guru places the mala, explains the Niyamalu, leads pooja and bhajans, ties the Irumudi and often leads the group on the pilgrimage.",
          "Because practices differ between traditions, the guidance of your own Guru Swamy comes first.",
        ],
      },
    ],
  },
];

export const deekshaPages: DeekshaPage[] = [...ayyappaPages, ...otherDeekshaPages];
