import type { ContentItem } from "../types";

const sample = {
  source: "Traditional",
  reviewer: "Pending editorial review",
  updatedAt: "2026-11-20",
};

export const contentItems: ContentItem[] = [
  {
    slug: "saranu-gosha",
    title: "Saranu Gosha",
    category: "saranu-gosha",
    tradition: "ayyappa",
    language: "en",
    summary: "The chant of surrender to Sri Ayyappa, chanted during pooja, travel and the climb to Sabarimala.",
    spiritualContext:
      "Each name of Sri Ayyappa, and of the deities and holy places on the path to Sabarimala, is followed by \"Saranam Ayyappa\", meaning \"Ayyappa, you are my refuge\". The full Saranu Gosha is traditionally chanted as a call and response led by the Guru Swamy. An excerpt is shown here.",
    keywords: ["swamiye saranam ayyappa", "sarana gosham", "saranam"],
    verses: [
      {
        original: "స్వామియే శరణం అయ్యప్ప",
        script: "Telugu",
        transliteration: "Swamiye Saranam Ayyappa",
        wordMeaning: [
          { word: "Swamiye", meaning: "O Lord" },
          { word: "Saranam", meaning: "refuge, surrender" },
          { word: "Ayyappa", meaning: "Sri Ayyappa" },
        ],
        meaning: "O Lord Ayyappa, you are my refuge.",
      },
      {
        transliteration:
          "Harihara Sudhane Saranam Ayyappa\nKannimoola Ganapathi Bhagavane Saranam Ayyappa\nSakthi Vadivelan Sodharane Saranam Ayyappa\nMalikappurathu Manjamma Devi Lokamathave Saranam Ayyappa\nVavar Swamiye Saranam Ayyappa\nKaruppa Swamiye Saranam Ayyappa\nPandala Raja Kumarane Saranam Ayyappa\nErumeli Sasthave Saranam Ayyappa\nPamba Vasane Saranam Ayyappa\nPathinettam Padiye Saranam Ayyappa\nSabarimalai Vasane Saranam Ayyappa\nMakara Jyothiye Saranam Ayyappa",
        meaning:
          "Refuge in the son of Hari and Hara; in Ganapathi of the Kannimoola shrine; in the brother of Lord Murugan; in Malikappurathamma, mother of the world; in Vavar Swamy and Karuppa Swamy; in the prince of Pandalam; in Sastha of Erumeli; in the Lord who dwells by the Pamba and on Sabarimala; in the eighteen holy steps; and in the Makara Jyothi.",
      },
    ],
    attribution: sample,
  },
  {
    slug: "harivarasanam",
    title: "Harivarasanam",
    category: "keerthanas",
    tradition: "ayyappa",
    language: "en",
    summary: "The lullaby keerthana sung at Sabarimala each night before the temple closes.",
    spiritualContext:
      "Harivarasanam is sung as the Harivarasanam Uranguppattu (lullaby) at Sabarimala before the sanctum closes for the night. Devotees close their evening pooja with it. The first verse is shown here.",
    keywords: ["harivarasanam", "uranguppattu", "lullaby"],
    verses: [
      {
        original: "हरिवरासनं विश्वमोहनम्\nहरिदधीश्वरं आराध्यपादुकम्\nअरिविमर्दनं नित्यनर्तनम्\nहरिहरात्मजं देवमाश्रये",
        script: "Devanagari",
        transliteration:
          "Harivarasanam Viswamohanam\nHaridadhiswaram Aaradhyapadukam\nArivimardhanam Nithyanarthanam\nHariharathmajam Devamashraye",
        meaning:
          "I take refuge in the Lord, son of Hari and Hara, who is seated on the throne of Hari and enchants the world; whose sacred feet are worshipped; who destroys the inner enemies and dances eternally.",
      },
      {
        transliteration: "Saranam Ayyappa Swamy Saranam Ayyappa\nSaranam Ayyappa Swamy Saranam Ayyappa",
        meaning: "Refrain: Ayyappa, you are my refuge.",
      },
    ],
    attribution: { ...sample, author: "Kumbakudi Kulathur Iyer (traditionally attributed)" },
  },
  {
    slug: "bhoothanatha-sloka",
    title: "Bhoothanatha Sadananda",
    category: "slokas",
    tradition: "ayyappa",
    language: "en",
    summary: "A short sloka to Sri Dharma Sastha chanted at the start of pooja.",
    keywords: ["bhoothanatha", "sastha sloka", "namaskara sloka"],
    verses: [
      {
        original: "भूतनाथ सदानन्द सर्वभूत दयापर ।\nरक्ष रक्ष महाबाहो शास्त्रे तुभ्यं नमो नमः ॥",
        script: "Devanagari",
        transliteration:
          "Bhoothanatha Sadananda Sarvabhootha Dayapara\nRaksha Raksha Mahabaho Sasthre Thubhyam Namo Namaha",
        wordMeaning: [
          { word: "Bhoothanatha", meaning: "Lord of all beings" },
          { word: "Sadananda", meaning: "ever blissful" },
          { word: "Sarvabhootha Dayapara", meaning: "compassionate to all beings" },
          { word: "Raksha Raksha", meaning: "protect, protect" },
          { word: "Mahabaho", meaning: "mighty-armed one" },
          { word: "Sasthre Thubhyam Namo Namaha", meaning: "salutations to you, Sastha" },
        ],
        meaning:
          "O Lord of all beings, ever blissful and compassionate to all, O mighty-armed one, protect us. Salutations again and again to you, Sastha.",
      },
    ],
    attribution: sample,
  },
  {
    slug: "ayyappa-gayatri",
    title: "Sri Ayyappa Gayatri Mantra",
    category: "chants",
    tradition: "ayyappa",
    language: "en",
    summary: "The Gayatri mantra addressed to Sri Dharma Sastha.",
    keywords: ["gayatri", "sastha gayatri", "mantra"],
    verses: [
      {
        original: "ॐ भूताधिपाय विद्महे\nभवपुत्राय धीमहि\nतन्नो शास्ता प्रचोदयात्",
        script: "Devanagari",
        transliteration: "Om Bhootadhipaya Vidmahe\nBhava Putraya Dhimahi\nTanno Sastha Prachodayat",
        meaning:
          "We meditate on the Lord of all beings, the son of Shiva. May Sastha inspire and illuminate our minds.",
      },
    ],
    attribution: sample,
  },
  {
    slug: "swamy-saranam-chant",
    title: "Swamy Saranam Chant",
    category: "chants",
    tradition: "ayyappa",
    language: "en",
    summary: "The simplest and most common chant of the Deeksha, repeated throughout the day.",
    keywords: ["swamy saranam", "chant"],
    verses: [
      {
        original: "स्वामिये शरणम् अय्यप्पा",
        script: "Devanagari",
        transliteration: "Swamiye Saranam Ayyappa",
        meaning: "O Lord Ayyappa, you are my refuge.",
      },
    ],
    attribution: sample,
  },
  {
    slug: "pallikattu-sabarimalaikku",
    title: "Pallikattu Sabarimalaikku",
    category: "bhajans",
    tradition: "ayyappa",
    language: "ta",
    summary: "A beloved Tamil bhajan sung while tying the Irumudi and setting out for Sabarimala.",
    rightsPending: true,
    keywords: ["pallikattu", "irumudi", "tamil bhajan"],
    spiritualContext:
      "The bhajan follows the devotee's journey from tying the Irumudi to reaching the sacred steps, with the refrain calling on Sri Ayyappa.",
    attribution: { ...sample, source: "Lyrics withheld until usage rights are confirmed" },
  },
  {
    slug: "padi-puja-bhajan",
    title: "Padi Puja Bhajan",
    category: "bhajans",
    tradition: "ayyappa",
    language: "te",
    summary: "A bhajan sung as each of the eighteen steps is lit during Padi Puja.",
    rightsPending: true,
    keywords: ["padi puja", "18 steps", "telugu bhajan"],
    attribution: { ...sample, source: "Lyrics withheld until usage rights are confirmed" },
  },
  {
    slug: "morning-prayer",
    title: "Morning Prayer for the Deeksha",
    category: "prayers",
    tradition: "ayyappa",
    language: "en",
    summary: "A simple order of morning prayer for devotees observing the Deeksha at home.",
    body: [
      "After bathing, light the lamp and incense before the image of Sri Ayyappa.",
      "Begin with a prayer to Sri Ganapathi so that the day passes without obstacles.",
      "Chant Bhoothanatha Sadananda, then the Saranu Gosha.",
      "Offer flowers, then close with harathi and a short silent prayer for the well-being of all.",
    ],
    attribution: sample,
  },
  {
    slug: "padi-puja-explained",
    title: "Padi Puja Explained",
    category: "ritual-explanations",
    tradition: "ayyappa",
    language: "en",
    summary: "What happens at a Padi Puja and how devotees take part.",
    body: [
      "Padi Puja honours the Pathinettam Padi, the eighteen sacred steps leading to the sanctum at Sabarimala. A replica of the steps is built and decorated with flowers, and a lamp is lit on each step.",
      "The Guru Swamy leads the pooja while devotees sing bhajans. Each step is honoured in turn, and the pooja closes with harathi and prasadam.",
      "Devotees often host a Padi Puja at home or at a temple during the Mandala season and invite fellow Swamies to join.",
    ],
    attribution: sample,
  },
  {
    slug: "preparing-your-irumudi",
    title: "Preparing Your Irumudi",
    category: "articles",
    tradition: "ayyappa",
    language: "en",
    summary: "What goes into the Irumudi and how to prepare for the Irumudi Kattu.",
    body: [
      "The Irumudi is a cloth bundle with two compartments, tied by the Guru Swamy before the pilgrimage. The front compartment (munmudi) holds offerings for the deity. The back compartment (pinmudi) holds provisions for the journey.",
      "Items commonly carried include a coconut filled with ghee (neyyu thenga), spare coconuts, raw rice, jaggery, kumkum, turmeric, vibhuti, camphor, agarbatti, betel leaves and nuts, and coins for offering.",
      "For the journey, devotees also carry a towel and spare clothes, a water bottle, a torch, ID proof and any virtual queue pass required for darshan. Your Guru Swamy will confirm the exact list for your group.",
    ],
    attribution: sample,
  },

  // Hanuman Mala
  {
    slug: "manojavam",
    title: "Manojavam Marutatulyavegam",
    category: "slokas",
    tradition: "hanuman",
    language: "en",
    summary: "The best-known sloka of surrender to Sri Hanuman, the messenger of Sri Rama.",
    keywords: ["manojavam", "hanuman sloka", "anjaneya"],
    verses: [
      {
        original: "मनोजवं मारुततुल्यवेगं जितेन्द्रियं बुद्धिमतां वरिष्ठम् ।\nवातात्मजं वानरयूथमुख्यं श्रीरामदूतं शरणं प्रपद्ये ॥",
        script: "Devanagari",
        transliteration:
          "Manojavam Marutatulyavegam Jitendriyam Buddhimatam Varishtham\nVatatmajam Vanarayuthamukhyam Sriramadutam Sharanam Prapadye",
        meaning:
          "I take refuge in the messenger of Sri Rama: swift as the mind and as fast as the wind, master of the senses, foremost among the wise, son of the Wind God and chief of the Vanara host.",
      },
    ],
    attribution: sample,
  },
  {
    slug: "hanuman-chalisa-opening",
    title: "Hanuman Chalisa: Opening Doha",
    category: "chants",
    tradition: "hanuman",
    language: "hi",
    summary: "The opening couplet of the Hanuman Chalisa, recited daily during Hanuman Deeksha.",
    keywords: ["hanuman chalisa", "doha", "tulsidas"],
    spiritualContext:
      "The Hanuman Chalisa is a hymn of forty verses in Awadhi, traditionally attributed to the poet-saint Tulsidas. Devotees recite it daily, and especially on Tuesdays and Saturdays. The opening doha is shown here.",
    verses: [
      {
        original: "श्रीगुरु चरन सरोज रज निज मनु मुकुरु सुधारि ।\nबरनउँ रघुबर बिमल जसु जो दायकु फल चारि ॥",
        script: "Devanagari",
        transliteration: "Shri Guru Charan Saroj Raj, Nij Manu Mukuru Sudhari\nBaranau Raghubar Bimal Jasu, Jo Dayaku Phal Chari",
        meaning:
          "Cleansing the mirror of my mind with the dust of my Guru's lotus feet, I sing the pure glory of Sri Rama, which bestows the four fruits of life.",
      },
    ],
    attribution: { ...sample, author: "Tulsidas (traditionally attributed)" },
  },

  // Bhavani Deeksha
  {
    slug: "sarva-mangala-mangalye",
    title: "Sarva Mangala Mangalye",
    category: "slokas",
    tradition: "bhavani",
    language: "en",
    summary: "A beloved sloka to the Divine Mother from the Devi Mahatmyam.",
    keywords: ["sarva mangala", "durga sloka", "devi mahatmyam"],
    verses: [
      {
        original: "सर्वमङ्गलमाङ्गल्ये शिवे सर्वार्थसाधिके ।\nशरण्ये त्र्यम्बके गौरि नारायणि नमोऽस्तु ते ॥",
        script: "Devanagari",
        transliteration: "Sarva Mangala Mangalye Shive Sarvartha Sadhike\nSharanye Tryambake Gauri Narayani Namostute",
        meaning:
          "Salutations to you, Narayani: the auspiciousness of all that is auspicious, the gracious one who fulfils every aim, the refuge of all, the three-eyed Gauri.",
      },
    ],
    attribution: { ...sample, source: "Devi Mahatmyam" },
  },
  {
    slug: "ya-devi-sarvabhuteshu",
    title: "Ya Devi Sarvabhuteshu",
    category: "chants",
    tradition: "bhavani",
    language: "en",
    summary: "Salutations to the Goddess who dwells in all beings as power.",
    keywords: ["ya devi", "shakti", "durga"],
    verses: [
      {
        original: "या देवी सर्वभूतेषु शक्तिरूपेण संस्थिता ।\nनमस्तस्यै नमस्तस्यै नमस्तस्यै नमो नमः ॥",
        script: "Devanagari",
        transliteration: "Ya Devi Sarvabhuteshu Shakti Rupena Samsthita\nNamastasyai Namastasyai Namastasyai Namo Namah",
        meaning: "To the Goddess who abides in all beings in the form of power: salutations to her, salutations to her, salutations again and again.",
      },
    ],
    attribution: { ...sample, source: "Devi Mahatmyam" },
  },

  // Venkateswara Swamy Mala
  {
    slug: "venkatesa-suprabhatam-opening",
    title: "Sri Venkatesa Suprabhatam: First Verse",
    category: "slokas",
    tradition: "venkateswara",
    language: "en",
    summary: "The dawn hymn that awakens the Lord at Tirumala every morning.",
    keywords: ["suprabhatam", "kausalya supraja", "tirumala"],
    spiritualContext: "The Suprabhatam is recited before dawn at Tirumala. Its first verse is taken from the Ramayana.",
    verses: [
      {
        original: "कौसल्या सुप्रजा राम पूर्वा सन्ध्या प्रवर्तते ।\nउत्तिष्ठ नरशार्दूल कर्तव्यं दैवमाह्निकम् ॥",
        script: "Devanagari",
        transliteration: "Kausalya Supraja Rama Purva Sandhya Pravartate\nUttishtha Narasardula Kartavyam Daivamahnikam",
        meaning: "O Rama, blessed son of Kausalya, dawn is breaking in the east. Arise, O best among men; the sacred duties of the day await.",
      },
    ],
    attribution: { ...sample, author: "Prativadi Bhayankaram Annangaracharya (traditionally attributed)" },
  },
  {
    slug: "om-namo-venkatesaya",
    title: "Om Namo Venkatesaya",
    category: "chants",
    tradition: "venkateswara",
    language: "en",
    summary: "The mantra of Sri Venkateswara, chanted throughout the Govinda Mala.",
    keywords: ["om namo venkatesaya", "govinda"],
    verses: [
      {
        original: "ఓం నమో వేంకటేశాయ",
        script: "Telugu",
        transliteration: "Om Namo Venkatesaya",
        meaning: "Salutations to Sri Venkatesa, Lord of the Venkata hill.",
      },
    ],
    attribution: sample,
  },

  // Shiva Mala
  {
    slug: "om-namah-shivaya",
    title: "Om Namah Shivaya (Panchakshari)",
    category: "chants",
    tradition: "shiva",
    language: "en",
    summary: "The five-syllable mantra of Lord Shiva, chanted on the rudraksha mala.",
    keywords: ["panchakshari", "om namah shivaya"],
    verses: [
      {
        original: "ॐ नमः शिवाय",
        script: "Devanagari",
        transliteration: "Om Namah Shivaya",
        wordMeaning: [
          { word: "Om", meaning: "the sacred syllable" },
          { word: "Namah", meaning: "salutation, surrender" },
          { word: "Shivaya", meaning: "to Shiva, the auspicious one" },
        ],
        meaning: "Salutations to Shiva, the auspicious one.",
      },
    ],
    attribution: sample,
  },
  {
    slug: "maha-mrityunjaya-mantra",
    title: "Maha Mrityunjaya Mantra",
    category: "chants",
    tradition: "shiva",
    language: "en",
    summary: "The great mantra to the three-eyed Lord, from the Rig Veda.",
    keywords: ["mrityunjaya", "tryambakam"],
    verses: [
      {
        original: "ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम् ।\nउर्वारुकमिव बन्धनान् मृत्योर्मुक्षीय मामृतात् ॥",
        script: "Devanagari",
        transliteration: "Om Tryambakam Yajamahe Sugandhim Pushtivardhanam\nUrvarukamiva Bandhanan Mrityor Mukshiya Mamritat",
        meaning:
          "We worship the three-eyed Lord, fragrant, who nourishes all. As a ripe cucumber is freed from the vine, may he free us from death, and not from immortality.",
      },
    ],
    attribution: { ...sample, source: "Rig Veda" },
  },

  // Sai Baba Mala
  {
    slug: "om-sai-namo-namaha",
    title: "Om Sai Namo Namaha",
    category: "chants",
    tradition: "sai-baba",
    language: "en",
    summary: "A popular chant to Sri Sai Baba, sung at bhajans and during the Sai Deeksha.",
    keywords: ["om sai ram", "sai namo namaha", "sai chant"],
    verses: [
      {
        transliteration: "Om Sai Namo Namaha\nSri Sai Namo Namaha\nJai Jai Sai Namo Namaha\nSadguru Sai Namo Namaha",
        meaning: "Salutations again and again to Sai, to Sri Sai, to the victorious Sai, to Sai the true Guru.",
      },
    ],
    attribution: sample,
  },
  {
    slug: "shraddha-and-saburi",
    title: "Shraddha and Saburi",
    category: "articles",
    tradition: "sai-baba",
    language: "en",
    summary: "Faith and patience: the two coins Sai Baba asked of his devotees.",
    body: [
      "Sai Baba often asked devotees for two coins as dakshina: Shraddha and Saburi, faith and patience. Faith that the Guru is guiding you, and patience to let that guidance unfold in its own time.",
      "During the Sai Deeksha, devotees practise both through daily prayer, reading the Sai Satcharitra, and quiet acts of service to others.",
    ],
    attribution: sample,
  },

  // Kanaka Maha Lakshmi Mala
  {
    slug: "mahalakshmi-ashtakam-opening",
    title: "Mahalakshmi Ashtakam: First Verse",
    category: "slokas",
    tradition: "kanaka-maha-lakshmi",
    language: "en",
    summary: "The opening verse of the Mahalakshmi Ashtakam, chanted in daily Lakshmi pooja.",
    keywords: ["mahalakshmi ashtakam", "namastestu mahamaye", "lakshmi"],
    verses: [
      {
        original: "नमस्तेऽस्तु महामाये श्रीपीठे सुरपूजिते ।\nशङ्खचक्रगदाहस्ते महालक्ष्मि नमोऽस्तु ते ॥",
        script: "Devanagari",
        transliteration: "Namastestu Mahamaye Shripithe Surapujite\nShankha Chakra Gada Haste Mahalakshmi Namostute",
        meaning:
          "Salutations to you, great Maya, seated on the sacred throne and worshipped by the gods, holding the conch, discus and mace: O Mahalakshmi, salutations to you.",
      },
    ],
    attribution: { ...sample, source: "Padma Purana (traditionally attributed)" },
  },
];
