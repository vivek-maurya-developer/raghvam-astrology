const translations = {
  /* =====================================================
     ENGLISH
  ===================================================== */
  en: {
    search: "Search for products, brands and more",
    book: "Book Appointment",
    services: "Our Services",

    /* ---------- COMMUNICATION ---------- */
    communication: {
      chat: "Live Chat",
      call: "Call Now",
      whatsapp: "Chat on WhatsApp"
    },

    /* ---------- NAVBAR ---------- */
    nav: {
      Home: "Home",
      Kundali: "Kundali",
      Panchang: "Panchang",
      Pujan: "Pujan",
      Rudraksha: "Rudraksha",
      "Angguthi/Rings": "Rings",
      Vivah: "Marriage",
      FAQ: "FAQ",
      Rashifala: "Horoscope",
      LalKitab: "Lal Kitab",
      Festivals: "Festivals",
      Katha: "Katha",
      Numerology: "Numerology",
      Meditation: "Meditation",
      Yoga: "Yoga",

      Kundli: "Kundli",
      Horoscope: "Horoscope",
      Vastu: "Vastu",
      "Love Calculator": "Love Calculator",
      "Marriage Calculator": "Marriage Calculator"
    },

    /* ---------- ASTRO CARDS ---------- */
    cards: [
      {
        title: "Birth Kundli",
        desc: "View your kundli based on name, date, time and place of birth."
      },
      {
        title: "Kundli Matching",
        desc: "Match kundli for marriage compatibility."
      },
      {
        title: "Kundli PDF",
        desc: "Download your kundli in beautiful PDF format."
      },
       {
        title: "Kundli PDF",
        desc: "Download your kundli in beautiful PDF format."
      },
       {
        title: "Kundli PDF",
        desc: "Download your kundli in beautiful PDF format."
      }
    ],

    /* ---------- ZODIAC ---------- */
    zodiac: {
      title: "Know What Your Zodiac Sign Says About You",
      subtitle:
        "Click on the Rashi to know about your Personality, Traits, Life Predictions, and Remedies!",
      signs: [
        { key: "aries", name: "Aries" },
        { key: "taurus", name: "Taurus" },
        { key: "gemini", name: "Gemini" },
        { key: "cancer", name: "Cancer" },
        { key: "leo", name: "Leo" },
        { key: "virgo", name: "Virgo" },
        { key: "libra", name: "Libra" },
        { key: "scorpio", name: "Scorpio" },
        { key: "sagittarius", name: "Sagittarius" },
        { key: "capricorn", name: "Capricorn" },
        { key: "aquarius", name: "Aquarius" },
        { key: "pisces", name: "Pisces" }
      ]
    },

    horoscope: {
      breadcrumb: "Kundali > Horoscope",
      title: "Horoscope",
      subtitle: "Select your zodiac sign to view detailed predictions",
      selectSign: "Select Sign",
      element: "Element",
      lucky: "Lucky",
      traits: "Traits",
      prediction: "Prediction",
      compatible: "Compatible Signs",
      health: "Health Tips",
      luckyFields: {
        number: "Number",
        color: "Color",
        day: "Day"
      },
      signs: [
        {
          key: "aries",
          name: "Aries",
          dates: "Mar 21 - Apr 19",
          element: "Fire",
          lucky: { number: "9", color: "Red", day: "Tuesday" },
          traits: ["Bold", "Enthusiastic", "Confident", "Passionate"],
          prediction: "This period brings new opportunities and exciting ventures. Your courage will help you overcome challenges. Focus on work-life balance.",
          compatible: ["Leo", "Sagittarius", "Gemini"],
          health: "Stay active and manage stress levels. Regular exercise recommended."
        },
        {
          key: "taurus",
          name: "Taurus",
          dates: "Apr 20 - May 20",
          element: "Earth",
          lucky: { number: "6", color: "Green", day: "Friday" },
          traits: ["Reliable", "Patient", "Practical", "Loyal"],
          prediction: "Financial growth is on the horizon. Your persistence will pay off. Embrace new relationships with caution.",
          compatible: ["Virgo", "Capricorn", "Cancer"],
          health: "Focus on diet and relaxation. Avoid overindulgence."
        },
        {
          key: "gemini",
          name: "Gemini",
          dates: "May 21 - Jun 20",
          element: "Air",
          lucky: { number: "5", color: "Yellow", day: "Wednesday" },
          traits: ["Communicative", "Clever", "Adaptable", "Curious"],
          prediction: "This is a great time for learning and communication. Your ideas will find audiences. Expect travel opportunities.",
          compatible: ["Aquarius", "Libra", "Aries"],
          health: "Stay mentally active. Practice meditation and breathing exercises."
        },
        {
          key: "cancer",
          name: "Cancer",
          dates: "Jun 21 - Jul 22",
          element: "Water",
          lucky: { number: "2", color: "Silver", day: "Monday" },
          traits: ["Emotional", "Intuitive", "Protective", "Nurturing"],
          prediction: "A period of emotional growth and introspection. Family matters improve. Trust your intuition in decisions.",
          compatible: ["Scorpio", "Pisces", "Taurus"],
          health: "Address emotional wellness. Spend time with loved ones."
        },
        {
          key: "leo",
          name: "Leo",
          dates: "Jul 23 - Aug 22",
          element: "Fire",
          lucky: { number: "1", color: "Gold", day: "Sunday" },
          traits: ["Confident", "Creative", "Generous", "Proud"],
          prediction: "Your charisma shines bright. This is your time to lead and create. Professional success awaits.",
          compatible: ["Sagittarius", "Aries", "Gemini"],
          health: "Maintain heart health. Stay passionate about fitness."
        },
        {
          key: "virgo",
          name: "Virgo",
          dates: "Aug 23 - Sep 22",
          element: "Earth",
          lucky: { number: "5", color: "Green", day: "Wednesday" },
          traits: ["Practical", "Analytical", "Organized", "Helpful"],
          prediction: "A time for personal growth and refinement. Your attention to detail brings rewards. Health improves.",
          compatible: ["Capricorn", "Taurus", "Cancer"],
          health: "Focus on holistic health. Regular check-ups recommended."
        },
        {
          key: "libra",
          name: "Libra",
          dates: "Sep 23 - Oct 22",
          element: "Air",
          lucky: { number: "6", color: "Pink", day: "Friday" },
          traits: ["Diplomatic", "Fair-minded", "Social", "Artistic"],
          prediction: "Balance and harmony dominate. Relationships flourish. Creative projects gain momentum.",
          compatible: ["Aquarius", "Gemini", "Leo"],
          health: "Maintain inner peace. Try yoga or tai chi."
        },
        {
          key: "scorpio",
          name: "Scorpio",
          dates: "Oct 23 - Nov 21",
          element: "Water",
          lucky: { number: "8", color: "Maroon", day: "Tuesday" },
          traits: ["Passionate", "Determined", "Secretive", "Brave"],
          prediction: "Deep transformations occur. Your intensity brings success. Trust the process of change.",
          compatible: ["Pisces", "Cancer", "Capricorn"],
          health: "Manage stress wisely. Practice mindfulness."
        },
        {
          key: "sagittarius",
          name: "Sagittarius",
          dates: "Nov 22 - Dec 21",
          element: "Fire",
          lucky: { number: "3", color: "Purple", day: "Thursday" },
          traits: ["Optimistic", "Freedom-loving", "Honest", "Philosophical"],
          prediction: "Adventure and expansion beckons. Your optimism attracts opportunities. Travel brings rewards.",
          compatible: ["Aries", "Leo", "Aquarius"],
          health: "Stay active outdoors. Explore new activities."
        },
        {
          key: "capricorn",
          name: "Capricorn",
          dates: "Dec 22 - Jan 19",
          element: "Earth",
          lucky: { number: "8", color: "Brown", day: "Saturday" },
          traits: ["Ambitious", "Disciplined", "Responsible", "Self-controlled"],
          prediction: "Your hard work yields results. Career advancement is likely. Financial gains possible.",
          compatible: ["Virgo", "Taurus", "Scorpio"],
          health: "Don't overwork. Balance ambition with rest."
        },
        {
          key: "aquarius",
          name: "Aquarius",
          dates: "Jan 20 - Feb 18",
          element: "Air",
          lucky: { number: "4", color: "Blue", day: "Wednesday" },
          traits: ["Independent", "Humanitarian", "Original", "Intellectual"],
          prediction: "Innovation and breakthroughs happen. Your unique ideas find support. Community matters.",
          compatible: ["Gemini", "Libra", "Sagittarius"],
          health: "Engage in mental activities. Stay socially active."
        },
        {
          key: "pisces",
          name: "Pisces",
          dates: "Feb 19 - Mar 20",
          element: "Water",
          lucky: { number: "7", color: "Turquoise", day: "Thursday" },
          traits: ["Compassionate", "Artistic", "Imaginative", "Wise"],
          prediction: "Dreams become reality. Your imagination leads the way. Spiritual growth is assured.",
          compatible: ["Cancer", "Scorpio", "Taurus"],
          health: "Nurture creativity and spirituality. Regular meditation beneficial."
        }
      ]
    },

    /* ---------- PANCHANG ---------- */
    panchang: {
      title: "Today's Panchang",

      left: {
        tithi: { label: "Tithi", value: "Pratipada till 01:52 PM" },
        yoga: { label: "Yoga", value: "Ayushman till 07:21 PM" },
        vaar: { label: "Day", value: "Monday" },
        paksha: { label: "Paksha", value: "Krishna Paksha" }
      },

      right: {
        nakshatra: {
          label: "Nakshatra",
          value: "Ashlesha till 10:47 PM"
        },
        karan: {
          label: "Karan",
          value: "Balav till 02:41 PM"
        }
      },

      footer: "Chandra Maas, Vikram Samvat & Brihaspati Samvatsar"
    },

    panchangTomorrow: {
      title: "Tomorrow's Panchang",

      left: {
        tithi: { label: "Tithi", value: "Dwitiya till 03:14 PM" },
        yoga: { label: "Yoga", value: "Saubhagya till 08:03 PM" },
        vaar: { label: "Day", value: "Tuesday" },
        paksha: { label: "Paksha", value: "Krishna Paksha" }
      },

      right: {
        nakshatra: {
          label: "Nakshatra",
          value: "Magha till 11:32 PM"
        },
        karan: {
          label: "Karan",
          value: "Kaulav till 04:28 PM"
        }
      },

      footer: "Chandra Maas, Vikram Samvat & Brihaspati Samvatsar"
    },

    rudraksha: {
      title: "Rudraksha Collection",
      subtitle: "Energized pendants and beads for protection, focus, and spiritual growth.",
      searchLabel: "Search",
      searchPlaceholder: "Search by Rudraksha name",
      filterLabel: "Availability",
      priceLabel: "Price Range",
      sortLabel: "Sort By",
      saleTag: "Sale",
      viewProduct: "View Product",
      emptyTitle: "No matching products",
      emptySubtitle: "Try changing filters or search keyword.",
      availability: {
        all: "All",
        inStock: "In Stock",
        outOfStock: "Out of Stock"
      },
      priceOptions: {
        all: "All Prices",
        under1000: "Under ₹1000",
        above1000: "₹1000 and above"
      },
      sortOptions: {
        bestSelling: "Best Selling",
        priceLowToHigh: "Price: Low to High",
        priceHighToLow: "Price: High to Low"
      },
      products: {
        ganesh: {
          name: "Ganesh Rudraksha Silver Pendant",
          desc: "Boost confidence and remove daily obstacles."
        },
        mukhi7: {
          name: "7 Mukhi Rudraksha Silver Pendant",
          desc: "Supports wealth balance and emotional stability."
        },
        mukhi5: {
          name: "5 Mukhi Rudraksha Silver Pendant",
          desc: "Calms mind and supports spiritual discipline."
        },
        mukhi3: {
          name: "3 Mukhi Rudraksha Silver Pendant",
          desc: "Helps release stress and build inner strength."
        }
      }
    },

    rings: {
      title: "Gemstone Rings Collection",
      subtitle: "Premium gemstone rings to elevate style, confidence, and planetary balance.",
      searchLabel: "Search",
      searchPlaceholder: "Search by ring name",
      filterLabel: "Availability",
      priceLabel: "Price Range",
      sortLabel: "Sort By",
      saleTag: "Sale",
      viewProduct: "View Product",
      emptyTitle: "No matching rings",
      emptySubtitle: "Try changing filters or search keyword.",
      availability: {
        all: "All",
        inStock: "In Stock",
        outOfStock: "Out of Stock"
      },
      priceOptions: {
        all: "All Prices",
        under1000: "Under ₹1000",
        above1000: "₹1000 and above"
      },
      sortOptions: {
        bestSelling: "Best Selling",
        priceLowToHigh: "Price: Low to High",
        priceHighToLow: "Price: High to Low"
      },
      products: {
        firoza: {
          name: "Iranian Firoza Ring",
          desc: "Supports confidence, luck, and communication."
        },
        hakik: {
          name: "Sulemani Hakik Ring",
          desc: "Known for protection and grounding energy."
        },
        pyrite: {
          name: "Pyrite Ring",
          desc: "Boosts focus, ambition, and financial discipline."
        },
        quartz: {
          name: "Crystal Quartz Ring",
          desc: "Enhances clarity, calmness, and positive intent."
        }
      }
    },


    /* ---------- PARAMARSH ---------- */
paramarsh: {
  title: "Astrology Consultation",
  viewAll: "View All",
  cards: [
    {
      key: "marriage",
      title: "Marriage Yoga",
      img: "/images/marriage.png"
    },
    {
      key: "job",
      title: "Government Job",
      img: "/images/job.png"
    },
    {
      key: "business",
      title: "Business Career",
      img: "/images/business.png"
    },
    {
      key: "child",
      title: "Child Birth Yoga",
      img: "/images/child.png"
    },
    {
      key: "education",
      title: "Education Yoga",
      img: "/images/education.png"
    },
    {
      key: "debt",
      title: "Debt Relief",
      img: "/images/debt.png"
    }
  ]
}

,    /* ---------- ASTROLOGERS ---------- */
   astrologers: {
  title: "OUR ASTROLOGERS",
  subtitle: "13000+ Best Astrologers from India for Online Consultation",
  list: [
    { id: 1, name: "Vinod", skill: "Vedic Astrology" },
    { id: 2, name: "Satyesh", skill: "Vedic Astrology" },
    { id: 3, name: "Sonia", skill: "Numerology" },
    { id: 4, name: "Rachna", skill: "Numerology" },
    { id: 5, name: "Vivek Maurya", skill: "Numerology" }
  ]
},




    /* --------------- FAQ ---------------------------*/
   faq: {
  title: "Frequently Asked Questions",
  items: [
    {
      q: "What is Astrology?",
      a: "Astrology is the study of planets and their influence on human life and destiny."
    },
    {
      q: "Why is Astrology important?",
      a: "Astrology helps in understanding career, marriage, health and future possibilities."
    },
    {
      q: "Can I consult an astrologer online?",
      a: "Yes, online consultation is available via call, chat and video."
    },
    {
      q: "Is Kundli matching necessary for marriage?",
      a: "Kundli matching helps in understanding compatibility between partners."
    },
    {
      q: "Are astrological remedies effective?",
      a: "Astrological remedies help reduce negative planetary effects when followed correctly."
    }
  ]
},

 /*  ----------------------- Testimonials -----------------------  */

 testimonials: {
  title: "What's working with us looks like...",
  subtitle: "Take it from our clients!",
  list: [
    {
      id: 1,
      name: "Mekila",
      company: "AUSTRALIAN-BASED TOY COMPANY",
      quote1: "The transformation has just been remarkable.",
      quote2: "You turned our store from drab to fab.",
      image: "/images/testimonials/mekila.jpg"
    },
    {
      id: 2,
      name: "Natalie R.",
      company: "US-BASED COSMETIC LINE",
      quote1:
        "She also introduced me to new apps which helped me with my conversion rate.",
      image: "/images/testimonials/natalie.jpg"
    },
    {
      id: 3,
      name: "Damian",
      company: "AUSTRALIAN-BASED POD COMPANY",
      quote1:
        "You just jumped in and done incredible stuff on my website.",
      quote2:
        "I look forward to continuing working with you. You've been so helpful.",
      image: "/images/testimonials/damian.jpg"
    }
  ]
}
,

    /* -----------FUtter mSection -----------  */
    footer: {
  about: {
    title: "About Astrology",
    desc:
      "Astrology helps understand life, destiny and planetary influence with ancient Vedic wisdom."
  },

  links: {
    title: "Quick Links",
    items: [
      { key: "home", label: "Home" },
      { key: "kundali", label: "Kundali" },
      { key: "panchang", label: "Panchang" },
      { key: "rashifal", label: "Horoscope" },
      { key: "faq", label: "FAQs" }
    ]
  },

  contact: {
    title: "Contact Us",
    phone: "Call: +91 99999 99999",
    email: "Email: support@astro.com"
  },

  bottom: "© 2026 Astrology Website. All Rights Reserved."
}

  },

  


  /* =====================================================
     HINDI
  ===================================================== */
  hi: {
    search: "उत्पाद, ब्रांड और अधिक खोजें",
    book: "अपॉइंटमेंट बुक करें",
    services: "हमारी सेवाएं",

    /* ---------- COMMUNICATION ---------- */
    communication: {
      chat: "लाइव चैट",
      call: "कॉल करें",
      whatsapp: "व्हाट्सएप पर चैट करें"
    },

    /* ---------- NAVBAR ---------- */
    nav: {
      Home: "होम",
      Kundali: "कुंडली",
      Panchang: "पंचांग",
      Pujan: "पूजन",
      Rudraksha: "रुद्राक्ष",
      "Angguthi/Rings": "अंगूठी",
      Vivah: "विवाह",
      FAQ: "प्रश्न",
      Rashifala: "राशिफल",
      LalKitab: "लाल किताब",
      Festivals: "त्योहार",
      Katha: "कथा",
      Numerology: "अंक ज्योतिष",
      Meditation: "ध्यान",
      Yoga: "योग",

      Kundli: "कुंडली",
      Horoscope: "राशिफल",
      Vastu: "वास्तु",
      "Love Calculator": "लव कैलकुलेटर",
      "Marriage Calculator": "विवाह कैलकुलेटर"
    },
    

    /* ---------- ASTRO CARDS ---------- */
    cards: [
      {
        title: "जन्म कुंडली",
        desc: "नाम, जन्म तिथि, समय और स्थान के आधार पर कुंडली देखें।"
      },
      {
        title: "कुंडली मिलान",
        desc: "विवाह हेतु कुंडली मिलान करें।"
      },
      {
        title: "कुंडली PDF",
        desc: "सुंदर PDF में कुंडली डाउनलोड करें।"
      },
      {
        title: "कुंडली PDF",
        desc: "सुंदर PDF में कुंडली डाउनलोड करें।"
      },
      {
        title: "कुंडली PDF",
        desc: "सुंदर PDF में कुंडली डाउनलोड करें।"
      },
      {
        title: "कुंडली PDF",
        desc: "सुंदर PDF में कुंडली डाउनलोड करें।"
      }
    ],

    /* ---------- ZODIAC ---------- */
    zodiac: {
      title: "राशिफल",
      subtitle: "चंद्र राशि के अनुसार अपनी राशि चुनिए",
      signs: [
        { key: "aries", name: "मेष" },
        { key: "taurus", name: "वृषभ" },
        { key: "gemini", name: "मिथुन" },
        { key: "cancer", name: "कर्क" },
        { key: "leo", name: "सिंह" },
        { key: "virgo", name: "कन्या" },
        { key: "libra", name: "तुला" },
        { key: "scorpio", name: "वृश्चिक" },
        { key: "sagittarius", name: "धनु" },
        { key: "capricorn", name: "मकर" },
        { key: "aquarius", name: "कुंभ" },
        { key: "pisces", name: "मीन" }
      ]
    },

    horoscope: {
      breadcrumb: "कुंडली > राशिफल",
      title: "राशिफल",
      subtitle: "अपनी राशि चुनें और विस्तृत भविष्यवाणी देखें",
      selectSign: "राशि चुनें",
      element: "तत्व",
      lucky: "भाग्यशाली",
      traits: "गुण",
      prediction: "भविष्यवाणी",
      compatible: "अनुकूल राशि",
      health: "स्वास्थ्य सलाह",
      luckyFields: {
        number: "संख्या",
        color: "रंग",
        day: "दिन"
      },
      signs: [
        {
          key: "aries",
          name: "मेष",
          dates: "21 मार्च - 19 अप्रैल",
          element: "अग्नि",
          lucky: { number: "9", color: "लाल", day: "मंगलवार" },
          traits: ["साहसी", "उत्साहित", "आत्मविश्वासी", "भावुक"],
          prediction: "यह अवधि नए अवसरों और रोमांचक उद्यम लाती है। आपका साहस चुनौतियों को पार करने में मदद करेगा। कार्य-जीवन संतुलन पर ध्यान दें।",
          compatible: ["सिंह", "धनु", "मिथुन"],
          health: "सक्रिय रहें और तनाव प्रबंधन करें। नियमित व्यायाम लाभकारी है।"
        },
        {
          key: "taurus",
          name: "वृषभ",
          dates: "20 अप्रैल - 20 मई",
          element: "पृथ्वी",
          lucky: { number: "6", color: "हरा", day: "शुक्रवार" },
          traits: ["विश्वसनीय", "धैर्यवान", "व्यावहारिक", "वफादार"],
          prediction: "आर्थिक वृद्धि के संकेत हैं। आपकी दृढ़ता फल देगी। नए रिश्तों को सावधानी से अपनाएं।",
          compatible: ["कन्या", "मकर", "कर्क"],
          health: "आहार और विश्राम पर ध्यान दें। अत्यधिक भोजन से बचें।"
        },
        {
          key: "gemini",
          name: "मिथुन",
          dates: "21 मई - 20 जून",
          element: "वायु",
          lucky: { number: "5", color: "पीला", day: "बुधवार" },
          traits: ["संचारशील", "चतुर", "अनुकूलन योग्य", "जिज्ञासु"],
          prediction: "यह सीखने और संवाद का अच्छा समय है। आपके विचारों को सही मंच मिलेगा। यात्रा के अवसर मिल सकते हैं।",
          compatible: ["कुंभ", "तुला", "मेष"],
          health: "मानसिक रूप से सक्रिय रहें। ध्यान और श्वास अभ्यास करें।"
        },
        {
          key: "cancer",
          name: "कर्क",
          dates: "21 जून - 22 जुलाई",
          element: "जल",
          lucky: { number: "2", color: "चांदी", day: "सोमवार" },
          traits: ["भावनात्मक", "सहज", "सुरक्षात्मक", "पालन-पोषण"],
          prediction: "भावनात्मक वृद्धि और आत्मचिंतन का समय है। पारिवारिक मामलों में सुधार होगा। निर्णय लेते समय अपनी सहज शक्ति पर भरोसा रखें।",
          compatible: ["वृश्चिक", "मीन", "वृषभ"],
          health: "भावनात्मक स्वास्थ्य का ध्यान रखें। प्रियजनों के साथ समय बिताएं।"
        },
        {
          key: "leo",
          name: "सिंह",
          dates: "23 जुलाई - 22 अगस्त",
          element: "अग्नि",
          lucky: { number: "1", color: "सोना", day: "रविवार" },
          traits: ["आत्मविश्वासी", "रचनात्मक", "उदार", "गर्वित"],
          prediction: "आपका करिश्मा चमक रहा है। नेतृत्व और सृजन का यह सही समय है। व्यावसायिक सफलता के संकेत हैं।",
          compatible: ["धनु", "मेष", "मिथुन"],
          health: "हृदय स्वास्थ्य का ध्यान रखें। फिटनेस को नियमित रखें।"
        },
        {
          key: "virgo",
          name: "कन्या",
          dates: "23 अगस्त - 22 सितंबर",
          element: "पृथ्वी",
          lucky: { number: "5", color: "हरा", day: "बुधवार" },
          traits: ["व्यावहारिक", "विश्लेषणात्मक", "संगठित", "सहायक"],
          prediction: "व्यक्तिगत विकास और परिष्कार का समय है। आपकी बारीकी पर पकड़ अच्छे परिणाम देगी। स्वास्थ्य में सुधार होगा।",
          compatible: ["मकर", "वृषभ", "कर्क"],
          health: "समग्र स्वास्थ्य पर ध्यान दें। नियमित जांच लाभकारी है।"
        },
        {
          key: "libra",
          name: "तुला",
          dates: "23 सितंबर - 22 अक्टूबर",
          element: "वायु",
          lucky: { number: "6", color: "गुलाबी", day: "शुक्रवार" },
          traits: ["कूटनीतिज्ञ", "निष्पक्ष", "सामाजिक", "कलात्मक"],
          prediction: "संतुलन और सद्भाव प्रमुख रहेंगे। रिश्ते बेहतर होंगे। रचनात्मक कार्यों में गति आएगी।",
          compatible: ["कुंभ", "मिथुन", "सिंह"],
          health: "आंतरिक शांति बनाए रखें। योग या ताई-ची का अभ्यास करें।"
        },
        {
          key: "scorpio",
          name: "वृश्चिक",
          dates: "23 अक्टूबर - 21 नवंबर",
          element: "जल",
          lucky: { number: "8", color: "भूरा-लाल", day: "मंगलवार" },
          traits: ["भावुक", "दृढ़ संकल्प", "गोपनीय", "साहसी"],
          prediction: "गहरे परिवर्तन संभव हैं। आपकी तीव्रता सफलता दिलाएगी। बदलाव की प्रक्रिया पर भरोसा रखें।",
          compatible: ["मीन", "कर्क", "मकर"],
          health: "तनाव को संतुलित रखें। माइंडफुलनेस का अभ्यास करें।"
        },
        {
          key: "sagittarius",
          name: "धनु",
          dates: "22 नवंबर - 21 दिसंबर",
          element: "अग्नि",
          lucky: { number: "3", color: "बैंगनी", day: "गुरुवार" },
          traits: ["आशावादी", "स्वतंत्रता-प्रेमी", "ईमानदार", "दार्शनिक"],
          prediction: "साहसिक अवसर और विस्तार के संकेत हैं। आपका आशावाद नए मौके आकर्षित करेगा। यात्रा लाभकारी रहेगी।",
          compatible: ["मेष", "सिंह", "कुंभ"],
          health: "बाहर सक्रिय रहें। नई गतिविधियों को अपनाएं।"
        },
        {
          key: "capricorn",
          name: "मकर",
          dates: "22 दिसंबर - 19 जनवरी",
          element: "पृथ्वी",
          lucky: { number: "8", color: "भूरा", day: "शनिवार" },
          traits: ["महत्वाकांक्षी", "अनुशासित", "जिम्मेदार", "आत्मनियंत्रित"],
          prediction: "आपकी मेहनत अच्छे परिणाम देगी। करियर में प्रगति संभव है। आर्थिक लाभ के संकेत हैं।",
          compatible: ["कन्या", "वृषभ", "वृश्चिक"],
          health: "अधिक काम से बचें। महत्वाकांक्षा और विश्राम में संतुलन रखें।"
        },
        {
          key: "aquarius",
          name: "कुंभ",
          dates: "20 जनवरी - 18 फरवरी",
          element: "वायु",
          lucky: { number: "4", color: "नीला", day: "बुधवार" },
          traits: ["स्वतंत्र", "मानवीय", "मौलिक", "बौद्धिक"],
          prediction: "नवाचार और नई उपलब्धियां मिलेंगी। आपके अनोखे विचारों को समर्थन मिलेगा। समुदाय से जुड़े अवसर आएंगे।",
          compatible: ["मिथुन", "तुला", "धनु"],
          health: "मानसिक गतिविधियों में सक्रिय रहें। सामाजिक रूप से जुड़े रहें।"
        },
        {
          key: "pisces",
          name: "मीन",
          dates: "19 फरवरी - 20 मार्च",
          element: "जल",
          lucky: { number: "7", color: "फिरोजी", day: "गुरुवार" },
          traits: ["करुणामय", "कलात्मक", "कल्पनाशील", "बुद्धिमान"],
          prediction: "सपनों को दिशा मिलेगी। आपकी कल्पनाशक्ति आपको आगे बढ़ाएगी। आध्यात्मिक विकास के संकेत मजबूत हैं।",
          compatible: ["कर्क", "वृश्चिक", "वृषभ"],
          health: "रचनात्मकता और आध्यात्मिकता को पोषित करें। नियमित ध्यान करें।"
        }
      ]
    },

    /* ---------- PANCHANG ---------- */
    panchang: {
      title: "आज का पंचांग",

      left: {
        tithi: { label: "तिथि", value: "प्रतिपदा – 01:52 PM तक" },
        yoga: { label: "योग", value: "आयुष्मान – 07:21 PM तक" },
        vaar: { label: "वार", value: "सोमवार" },
        paksha: { label: "पक्ष", value: "कृष्ण पक्ष" }
      },

      right: {
        nakshatra: {
          label: "नक्षत्र",
          value: "अश्लेषा – 10:47 PM तक"
        },
        karan: {
          label: "करण",
          value: "बालव – 02:41 PM तक"
        }
      },

      footer: "चंद्र मास, विक्रम संवत एवं बृहस्पति संवत्सर"
    },

    panchangTomorrow: {
      title: "कल का पंचांग",

      left: {
        tithi: { label: "तिथि", value: "द्वितीया – 03:14 PM तक" },
        yoga: { label: "योग", value: "सौभाग्य – 08:03 PM तक" },
        vaar: { label: "वार", value: "मंगलवार" },
        paksha: { label: "पक्ष", value: "कृष्ण पक्ष" }
      },

      right: {
        nakshatra: {
          label: "नक्षत्र",
          value: "मघा – 11:32 PM तक"
        },
        karan: {
          label: "करण",
          value: "कौलव – 04:28 PM तक"
        }
      },

      footer: "चंद्र मास, विक्रम संवत एवं बृहस्पति संवत्सर"
    },

    rudraksha: {
      title: "रुद्राक्ष कलेक्शन",
      subtitle: "सुरक्षा, एकाग्रता और आध्यात्मिक विकास के लिए ऊर्जित पेंडेंट और मोती।",
      searchLabel: "खोजें",
      searchPlaceholder: "रुद्राक्ष का नाम खोजें",
      filterLabel: "उपलब्धता",
      priceLabel: "कीमत सीमा",
      sortLabel: "क्रम अनुसार",
      saleTag: "सेल",
      viewProduct: "प्रोडक्ट देखें",
      emptyTitle: "कोई प्रोडक्ट नहीं मिला",
      emptySubtitle: "फिल्टर या सर्च बदलकर फिर कोशिश करें।",
      availability: {
        all: "सभी",
        inStock: "उपलब्ध",
        outOfStock: "स्टॉक में नहीं"
      },
      priceOptions: {
        all: "सभी कीमतें",
        under1000: "₹1000 से कम",
        above1000: "₹1000 और अधिक"
      },
      sortOptions: {
        bestSelling: "बेस्ट सेलिंग",
        priceLowToHigh: "कीमत: कम से ज्यादा",
        priceHighToLow: "कीमत: ज्यादा से कम"
      },
      products: {
        ganesh: {
          name: "गणेश रुद्राक्ष चांदी पेंडेंट",
          desc: "आत्मविश्वास बढ़ाए और रोजमर्रा की बाधाएं कम करे।"
        },
        mukhi7: {
          name: "7 मुखी रुद्राक्ष चांदी पेंडेंट",
          desc: "धन संतुलन और भावनात्मक स्थिरता में सहायक।"
        },
        mukhi5: {
          name: "5 मुखी रुद्राक्ष चांदी पेंडेंट",
          desc: "मन को शांत कर आध्यात्मिक अनुशासन बढ़ाए।"
        },
        mukhi3: {
          name: "3 मुखी रुद्राक्ष चांदी पेंडेंट",
          desc: "तनाव कम करने और आंतरिक शक्ति बढ़ाने में सहायक।"
        }
      }
    },

    rings: {
      title: "रत्न अंगूठी कलेक्शन",
      subtitle: "स्टाइल, आत्मविश्वास और ग्रह संतुलन के लिए प्रीमियम रत्न अंगूठियां।",
      searchLabel: "खोजें",
      searchPlaceholder: "अंगूठी का नाम खोजें",
      filterLabel: "उपलब्धता",
      priceLabel: "कीमत सीमा",
      sortLabel: "क्रम अनुसार",
      saleTag: "सेल",
      viewProduct: "प्रोडक्ट देखें",
      emptyTitle: "कोई अंगूठी नहीं मिली",
      emptySubtitle: "फिल्टर या सर्च बदलकर फिर कोशिश करें।",
      availability: {
        all: "सभी",
        inStock: "उपलब्ध",
        outOfStock: "स्टॉक में नहीं"
      },
      priceOptions: {
        all: "सभी कीमतें",
        under1000: "₹1000 से कम",
        above1000: "₹1000 और अधिक"
      },
      sortOptions: {
        bestSelling: "बेस्ट सेलिंग",
        priceLowToHigh: "कीमत: कम से ज्यादा",
        priceHighToLow: "कीमत: ज्यादा से कम"
      },
      products: {
        firoza: {
          name: "ईरानी फिरोजा अंगूठी",
          desc: "आत्मविश्वास, भाग्य और संवाद क्षमता में सहायक।"
        },
        hakik: {
          name: "सुलेमानी हकीक रिंग",
          desc: "सुरक्षा और स्थिरता देने वाली ऊर्जा के लिए प्रसिद्ध।"
        },
        pyrite: {
          name: "पाइराइट रिंग",
          desc: "फोकस, महत्वाकांक्षा और वित्तीय अनुशासन बढ़ाए।"
        },
        quartz: {
          name: "क्रिस्टल क्वार्ट्ज रिंग",
          desc: "स्पष्टता, शांति और सकारात्मकता बढ़ाने में सहायक।"
        }
      }
    },

    /* ---------- PARAMARSH ---------- */
paramarsh: {
  title: "ज्योतिष परामर्श",
  viewAll: "सभी देखें",
  cards: [
    {
      key: "marriage",
      title: "विवाह योग",
      img: "/images/marriage.png"
    },
    {
      key: "job",
      title: "सरकारी नौकरी",
      img: "/images/job.png"
    },
    {
      key: "business",
      title: "व्यापार पेशा",
      img: "/images/business.png"
    },
    {
      key: "child",
      title: "संतान योग",
      img: "/images/child.png"
    },
    {
      key: "education",
      title: "शिक्षा योग",
      img: "/images/education.png"
    },
    {
      key: "debt",
      title: "कर्ज मुक्ति",
      img: "/images/debt.png"
    }
  ]
}
,

    /* ---------- ASTROLOGERS ---------- */
    astrologers: {
  title: "हमारे ज्योतिषी",
  subtitle: "भारत के 13000+ सर्वश्रेष्ठ ज्योतिषी ऑनलाइन परामर्श के लिए",
  list: [
    { id: 1, name: "विनोद", skill: "वैदिक ज्योतिष" },
    { id: 2, name: "सत्येश", skill: "वैदिक ज्योतिष" },
    { id: 3, name: "सोनिया", skill: "अंक ज्योतिष" },
    { id: 4, name: "रचना", skill: "अंक ज्योतिष" },
    { id: 5, name: "रचना", skill: "अंक ज्योतिष" }
  ]
},
//* ---------- FAQ ---------- */
faq: {
  title: "अक्सर पूछे जाने वाले प्रश्न",
  items: [
    {
      q: "ज्योतिष क्या है?",
      a: "ज्योतिष ग्रहों की स्थिति और उनके मानव जीवन व भाग्य पर प्रभाव का अध्ययन है।"
    },
    {
      q: "ज्योतिष क्यों महत्वपूर्ण है?",
      a: "ज्योतिष करियर, विवाह, स्वास्थ्य और भविष्य से जुड़े निर्णय समझने में मदद करता है।"
    },
    {
      q: "क्या मैं ऑनलाइन ज्योतिष परामर्श ले सकता हूँ?",
      a: "हाँ, आप कॉल, चैट और वीडियो के माध्यम से ऑनलाइन ज्योतिष परामर्श ले सकते हैं।"
    },
    {
      q: "क्या विवाह के लिए कुंडली मिलान आवश्यक है?",
      a: "कुंडली मिलान जीवनसाथी के बीच सामंजस्य और भविष्य की संभावनाओं को समझने में मदद करता है।"
    },
    {
      q: "क्या ज्योतिषीय उपाय प्रभावी होते हैं?",
      a: "सही तरीके और विश्वास के साथ किए गए ज्योतिषीय उपाय ग्रहों के नकारात्मक प्रभाव को कम करने में सहायक होते हैं।"
    }
  ]
},

/*  ----------  Testimonials Sections ----------- */ 

   testimonials: {
  title: "हमारे साथ काम करने का अनुभव",
  subtitle: "हमारे ग्राहकों से सीधे सुनिए!",
  list: [
    {
      id: 1,
      name: "मेकिला",
      company: "ऑस्ट्रेलिया आधारित टॉय कंपनी",
      quote1: "परिवर्तन वाकई अद्भुत रहा है।",
      quote2: "आपने हमारे स्टोर को साधारण से शानदार बना दिया।",
      image: "/images/testimonials/mekila.jpg"
    },
    {
      id: 2,
      name: "नैटली आर.",
      company: "यूएस आधारित कॉस्मेटिक ब्रांड",
      quote1:
        "उन्होंने मुझे नए ऐप्स से परिचित कराया जिससे मेरी कन्वर्ज़न रेट में मदद मिली।",
      image: "/images/testimonials/natalie.jpg"
    },
    {
      id: 3,
      name: "डेमियन",
      company: "ऑस्ट्रेलिया आधारित POD कंपनी",
      quote1:
        "आपने सीधे काम संभाला और मेरी वेबसाइट पर शानदार काम किया।",
      quote2:
        "आपके साथ आगे भी काम करने की इच्छा है, आपने बहुत मदद की।",
      image: "/images/testimonials/damian.jpg"
    }
  ]
},

//* ---------- Footer ---------- */
    
       footer: {
  about: {
    title: "ज्योतिष के बारे में",
    desc:
      "ज्योतिष प्राचीन वैदिक ज्ञान के माध्यम से जीवन, भाग्य और ग्रहों के प्रभाव को समझने में मदद करता है।"
  },

  links: {
    title: "त्वरित लिंक",
    items: [
      { key: "home", label: "होम" },
      { key: "kundali", label: "कुंडली" },
      { key: "panchang", label: "पंचांग" },
      { key: "rashifal", label: "राशिफल" },
      { key: "faq", label: "प्रश्न" }
    ]
  },

  contact: {
    title: "संपर्क करें",
    phone: "कॉल करें: +91 99999 99999",
    email: "ईमेल: support@astro.com"
  },

  bottom: "© 2026 ज्योतिष वेबसाइट. सर्वाधिकार सुरक्षित।"
}

  }

  };

export default translations;
