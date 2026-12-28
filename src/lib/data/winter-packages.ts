export type WinterPackage = {
  slug: string;
  name: string;
  days: number;
  /** PKR per person, four sharing a room. */
  quadPerPerson: number;
  /** PKR for two people sharing one room. */
  coupleTotal: number;
  image: string;
  imageAlt: string;
  /** CSS object-position, for tall photos whose subject is not in the middle. */
  imagePosition?: string;
  description: string;
  intro: string;
  stops: string[];
  itinerary: { title: string; text: string }[];
  roadNote: string;
};

/** Optional jeep ride, PKR per person on a sharing basis. The listed prices do not include it. */
export const winterJeepPerPerson = 2500;

export const winterPackages: WinterPackage[] = [
  {
    slug: "swat-3-days",
    name: "Swat",
    days: 3,
    quadPerPerson: 17000,
    coupleTotal: 40000,
    image: "/images/destinations/swat-unsplash.webp?v=2",
    imageAlt: "Snow-covered pine trees along a white forest road in Swat",
    description: "3 days Swat winter tour package from Islamabad with Kalam and Malam Jabba. Quad sharing PKR 17,000 per person, couple PKR 40,000, breakfast and dinner included.",
    intro: "A short snow trip to Kalam and Malam Jabba, the two places in Swat most people visit in winter.",
    stops: ["Fizagat", "Bahrain", "Kalam", "Malam Jabba"],
    itinerary: [
      { title: "Islamabad to Kalam", text: "Leave Islamabad early and drive to Swat, with short stops at Fizagat and Bahrain. Reach Kalam for dinner and the night." },
      { title: "Kalam to Fizagat", text: "Spend the morning around Kalam Bazaar and the river. Drive back down the valley after lunch and stay in Fizagat or Mingora." },
      { title: "Malam Jabba to Islamabad", text: "Visit Malam Jabba for the snow and the views. The chairlift and other activities are paid separately. Return to Islamabad by night." },
    ],
    roadNote: "If snow closes the road above Bahrain, we stay lower in the valley and spend more time at Malam Jabba.",
  },
  {
    slug: "kashmir-3-days",
    name: "Kashmir",
    days: 3,
    quadPerPerson: 17000,
    coupleTotal: 40000,
    image: "/images/explore-cards/kashmir.webp",
    imageAlt: "Wooden houses in deep snow below a mountain ridge in Kashmir",
    description: "3 days Kashmir winter tour package from Islamabad to Keran and Neelum Valley. Quad sharing PKR 17,000 per person, couple PKR 40,000, breakfast and dinner included.",
    intro: "Three days along the Neelum River, staying at Keran and going as far up the valley as the winter road allows.",
    stops: ["Muzaffarabad", "Kutton", "Keran", "Upper Neelum"],
    itinerary: [
      { title: "Islamabad to Keran", text: "Leave Islamabad early and drive through Muzaffarabad and along the Neelum River. Stop at the waterfalls on the way and reach Keran for the night." },
      { title: "Keran and Upper Neelum", text: "Walk by the river at Keran, then drive towards Sharda if the road is open. Return to Keran for dinner and the night." },
      { title: "Keran to Islamabad", text: "Start back after breakfast, with a stop at Kutton when it is accessible. Reach Islamabad in the evening." },
    ],
    roadNote: "Upper Neelum, Kel and Arang Kel are often closed by snow in winter. We go only as far as the local road is open that day.",
  },
  {
    slug: "swat-shogran-kashmir-7-days",
    name: "Swat, Shogran & Kashmir",
    days: 7,
    quadPerPerson: 35000,
    coupleTotal: 90000,
    image: "/images/explore-cards/swat-kalam.webp",
    imageAlt: "A river between snow-covered mountain slopes in Swat",
    description: "7 days Swat, Shogran and Kashmir winter tour package from Islamabad. Quad sharing PKR 35,000 per person, couple PKR 90,000, breakfast and dinner included.",
    intro: "One week and three valleys: snow in Swat, the hills around Shogran, and the Neelum River in Kashmir.",
    stops: ["Kalam", "Malam Jabba", "Balakot", "Shogran", "Keran"],
    itinerary: [
      { title: "Islamabad to Kalam", text: "Leave early for Swat with stops at Fizagat and Bahrain. Stay the night in Kalam." },
      { title: "Kalam to Fizagat", text: "See Kalam in the morning, then drive down the valley to Fizagat or Mingora for the night." },
      { title: "Malam Jabba", text: "A full day for snow and views at Malam Jabba. The chairlift is paid separately. Return to Fizagat for the night." },
      { title: "Swat to Balakot", text: "Drive through Mansehra to Balakot on the Kunhar River and stay the night." },
      { title: "Kiwai and Shogran", text: "Drive to Kiwai. The climb to Shogran needs a jeep, which you can add to your package. Return to Balakot for the night." },
      { title: "Balakot to Keran", text: "Cross to Muzaffarabad and follow the Neelum River up to Keran for the night." },
      { title: "Keran to Islamabad", text: "Enjoy the riverside in the morning, then drive back and reach Islamabad by night." },
    ],
    roadNote: "Shogran and Upper Neelum depend on snow. If either road is closed, we change the plan with you before that day starts.",
  },
  {
    slug: "hunza-5-days",
    name: "Hunza",
    days: 5,
    quadPerPerson: 28000,
    coupleTotal: 65000,
    image: "/images/winter-packages/hunza.webp",
    imageAlt: "A partly frozen blue lake between snow-covered mountains",
    imagePosition: "50% 58%",
    description: "5 days Hunza winter tour package by road from Islamabad with Karimabad, Attabad Lake and Passu. Quad sharing PKR 28,000 per person, couple PKR 65,000, breakfast and dinner included.",
    intro: "Quiet villages, old forts and clear views of the peaks, reached by the Karakoram Highway.",
    stops: ["Chilas", "Karimabad", "Altit", "Attabad Lake", "Passu"],
    itinerary: [
      { title: "Islamabad to Chilas", text: "A long day on the Karakoram Highway through Besham and along the Indus. Leave early and stay the night in Chilas." },
      { title: "Chilas to Hunza", text: "Continue north with a stop at the Rakaposhi viewpoint. Reach Karimabad for the evening and the night." },
      { title: "Karimabad, Attabad Lake and Passu", text: "See Baltit or Altit Fort, then Attabad Lake and the Passu Cones. Return to Hunza for the night." },
      { title: "Hunza to Chilas or Besham", text: "Start the drive back after breakfast and stop overnight on the highway." },
      { title: "Return to Islamabad", text: "Drive the last part of the highway and reach Islamabad in the evening." },
    ],
    roadNote: "Babusar Pass is closed in winter, so this trip uses the longer road through Besham. Some Hunza hotels also close for the season.",
  },
  {
    slug: "skardu-6-days",
    name: "Skardu",
    days: 6,
    quadPerPerson: 32000,
    coupleTotal: 75000,
    image: "/images/northern-air-tours/skardu-5-days.webp?v=2",
    imageAlt: "A dark blue lake with snowy banks below a white peak near Skardu",
    description: "6 days Skardu winter tour package by road from Islamabad with Shangrila, Kachura and Shigar. Quad sharing PKR 32,000 per person, couple PKR 75,000, breakfast and dinner included.",
    intro: "Cold blue lakes, a high desert that can turn white, and Shigar's old fort, with two full days in the valley.",
    stops: ["Chilas", "Skardu", "Shangrila", "Upper Kachura", "Shigar"],
    itinerary: [
      { title: "Islamabad to Chilas", text: "Leave early for the Karakoram Highway through Besham. Stay the night in Chilas." },
      { title: "Chilas to Skardu", text: "Drive beside the Indus on the Skardu road, with stops for tea and photos. Reach Skardu for the night." },
      { title: "Shangrila and Upper Kachura Lake", text: "Visit Shangrila and Upper Kachura Lake at an easy pace. Return to your Skardu hotel." },
      { title: "Shigar and the cold desert", text: "See Shigar Fort and the sand dunes near Skardu. Dinner and night in Skardu." },
      { title: "Skardu to Chilas or Besham", text: "Start back after breakfast and stop overnight on the highway." },
      { title: "Return to Islamabad", text: "Complete the drive and reach Islamabad in the evening." },
    ],
    roadNote: "Deosai is closed in winter and is not part of this trip. Snow or landslides can also stop traffic on the Skardu road for some hours.",
  },
  {
    slug: "hunza-skardu-8-days",
    name: "Hunza & Skardu",
    days: 8,
    quadPerPerson: 42000,
    coupleTotal: 90000,
    image: "/images/winter-packages/hunza-skardu.webp",
    imageAlt: "An ice hockey match on a frozen rink in a snowy valley below a mountain",
    imagePosition: "50% 75%",
    description: "8 days Hunza and Skardu winter tour package by road from Islamabad. Quad sharing PKR 42,000 per person, couple PKR 90,000, breakfast and dinner included.",
    intro: "The two big valleys of Gilgit-Baltistan in one trip, with time for the forts, the lakes and the cold desert.",
    stops: ["Chilas", "Karimabad", "Attabad Lake", "Skardu", "Shigar"],
    itinerary: [
      { title: "Islamabad to Chilas", text: "Leave early on the Karakoram Highway through Besham. Stay the night in Chilas." },
      { title: "Chilas to Hunza", text: "Drive north with a stop at the Rakaposhi viewpoint. Stay the night in Karimabad." },
      { title: "Attabad Lake and Passu", text: "See Altit or Baltit Fort, Attabad Lake and the Passu Cones. Return to Hunza for the night." },
      { title: "Hunza to Skardu", text: "Drive back down the highway and turn towards Skardu beside the Indus. Reach Skardu for the night." },
      { title: "Shangrila and Upper Kachura Lake", text: "Spend the day around the two lakes and return to your Skardu hotel." },
      { title: "Shigar and the cold desert", text: "Visit Shigar Fort and the sand dunes near Skardu. Dinner and night in Skardu." },
      { title: "Skardu to Chilas or Besham", text: "Start the drive back and stop overnight on the highway." },
      { title: "Return to Islamabad", text: "Complete the drive and reach Islamabad in the evening." },
    ],
    roadNote: "Babusar Pass and Deosai are closed in winter, so this trip uses the Karakoram Highway both ways. Keep one spare day before any flight.",
  },
];

export function getWinterPackage(slug: string) {
  return winterPackages.find((item) => item.slug === slug);
}

export function getWinterPackagePath(slug: string) {
  return `/winter-packages/${slug}`;
}

export function formatPkr(amount: number) {
  return `PKR ${amount.toLocaleString("en-US")}`;
}
