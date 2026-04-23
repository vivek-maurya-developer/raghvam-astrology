export const fetchNavData = async () => {
  return [
    {
      id: 1,
      title: "Home",
      url: "/"
    },
    {
      id: 2,
      title: "Kundali",
      url: "/services",
      children: [
        { id: 21, title: "Kundli Dekhe", url: "/services/kundli" },
        // { id: 22, title: "Kundali Dekhe", url: "/services/horoscope" },
        { id: 23, title: "Kundali Milan", url: "/services/kundali-milan" },
        { id: 24, title: "Love Calculator", url: "/calculator/love" },
        { id: 25, title: "Marriage Calculator", url: "/calculator/marriage" }
      ]
    },
    {
      id: 3,
      title: "Panchang",
      url: "/calculator",
      children: [
        { id: 31, title: "Aaj Ka Panchang", url: "" },
        { id: 32, title: "Customize Panchang", url: "" }
      ]
    },
    {
      id: 4,
      title: "Pujan",
      url: "/services/pujan",
      children: [
        { id: 41, title: "Ganesh Pujan", url: "/services/pujan?type=ganesh" },
        { id: 42, title: "Mahalakshmi Pujan", url: "/services/pujan?type=lakshmi" },
        { id: 43, title: "Hanuman Pujan", url: "/services/pujan?type=hanuman" },
        { id: 44, title: "Maha Shiv Pujan", url: "/services/pujan?type=shiv" }
      ]
    },
    {
      id: 5,
      title: "Rudraksha",
      url: "/services/rudraksha"
    },
    {
      id: 6,
      title: "Angguthi/Rings",
      url: "/services/rings"
    },
    {
      id: 7,
      title: "Vivah",
      url: "/contact"
    },
    {
      id: 8,
      title: "FAQ",
      url: "/contact"
    },
 
    {
      id: 10,
      title: "Rashifala",
      url: "/contact"
    },
    {
      id: 11,
      title: "LalKitab",
      url: "/services/lalkitab"
    },
    {
      id: 12,
      title: "Festivals",
      url: "/contact"
    },
    {
      id: 13,
      title: "Katha",
      url: "/services/katha"
    },
    {
      id: 14,
      title: "Numerology",
      url: "/services/numerology"
    },
    {
      id: 15,
      title: "Meditation",
      url: "/services/meditation"
    },
    {
      id: 16,
      title: "Yoga",
      url: "/services/yoga"
    }
  ];
};
