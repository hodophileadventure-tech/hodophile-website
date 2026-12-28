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

/** Most people who share one jeep. */
export const winterJeepMaxPeople = 7;

/**
 * Day plans follow the company's own itineraries: the 3-day Swat, 7-day Swat, Kashmir and Shogran
 * and 6-day Skardu plans in additional-honeymoon-packages.ts, and the 8-day Hunza, Skardu and Basho plan in
 * tour-packages.ts. 3-day Kashmir follows the plan in app/packages/[slug]/page.tsx. Babusar, Naran, Deosai and Basho days are left out because of winter closures or jeep access.
 */
export const winterPackages: WinterPackage[] = [
  {
    slug: "swat-3-days",
    name: "Swat Kalam Malam Jabba",
    days: 3,
    quadPerPerson: 17000,
    coupleTotal: 40000,
    image: "/images/destinations/swat-unsplash.webp?v=2",
    imageAlt: "Snow-covered pine trees along a white forest road in Swat",
    description: "3 days Swat, Kalam and Malam Jabba winter tour package from Islamabad. Quad sharing PKR 17,000 per person, couple PKR 40,000, breakfast and dinner included.",
    intro: "A short snow trip to Kalam and Malam Jabba, the two places in Swat most people visit in winter.",
    stops: ["Malam Jabba", "Fizagat", "Bahrain", "Ushu Forest", "Kalam"],
    itinerary: [
      { title: "Islamabad to Swat and Malam Jabba", text: "Leave Islamabad early and take the Swat Motorway. Visit Malam Jabba ski resort, where the chairlift and zipline are optional and paid separately. Continue to Fizagat for the night." },
      { title: "Bahrain and Kalam", text: "Drive to Kalam after breakfast, stopping by the river in Bahrain. Visit Ushu Forest, and Matiltan Waterfall if the road is open. Night in Kalam." },
      { title: "Kalam to Islamabad", text: "Enjoy a quiet morning in Kalam, then drive back through Bahrain and Madyan with tea and photo stops. Drop-off in Islamabad." },
    ],
    roadNote: "If snow closes the road above Bahrain, we stay lower in the valley and spend more time at Malam Jabba.",
  },
  {
    slug: "kashmir-3-days",
    name: "Kashmir Arangkel",
    days: 3,
    quadPerPerson: 17000,
    coupleTotal: 40000,
    image: "/images/explore-cards/kashmir.webp",
    imageAlt: "Wooden houses in deep snow below a mountain ridge in Kashmir",
    description: "3 days Kashmir and Arangkel winter tour package from Islamabad. Quad sharing PKR 17,000 per person, couple PKR 40,000, breakfast and dinner included.",
    intro: "Three days along the Neelum River, staying at Keran, with a day for the hill village of Arangkel.",
    stops: ["Dhani Waterfall", "Keran", "Kel", "Arangkel", "Kutton Waterfall"],
    itinerary: [
      { title: "Islamabad to Keran", text: "Leave Islamabad early, with breakfast on the way. Stop at Kashmir Waterfall, Dhani Waterfall, the Neelum Jhelum project and the Chilana viewpoint. Night in Keran or Upper Neelum." },
      { title: "Kel and Arangkel", text: "Leave early for Kel and take the short Doli lift. Walk 30 to 45 minutes up to Arangkel if the trail is open, spend time in the village, then return to Keran for the night." },
      { title: "Keran to Islamabad", text: "Check out after breakfast and stop at Kutton Waterfall on the way. Drop-off in Islamabad." },
    ],
    roadNote: "Snow often closes the road to Kel and the trail to Arangkel in winter. If either is closed, we spend the day at Upper Neelum and as far towards Sharda as the road is open.",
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
    stops: ["Malam Jabba", "Kalam", "Muzaffarabad", "Keran", "Balakot", "Shogran"],
    itinerary: [
      { title: "Islamabad to Swat and Malam Jabba", text: "Leave Islamabad early and take the Swat Motorway. Visit Malam Jabba ski resort, where the chairlift and zipline are optional and paid separately. Night in Fizagat." },
      { title: "Kalam and Ushu Forest", text: "Drive to Kalam through Madyan and Bahrain. Visit Ushu Forest, Kalam Bazaar, and Matiltan Waterfall if the road is open. Night in Kalam." },
      { title: "Kalam to Muzaffarabad", text: "Leave early after breakfast and travel by the Swat and Hazara motorways, with refreshment stops on the way. Night in Muzaffarabad." },
      { title: "Neelum Valley and Keran", text: "Visit Dhani and Kutton waterfalls on the way to Keran. See Upper Neelum if the road is open. Night in Keran." },
      { title: "Keran to Balakot", text: "Spend the morning by the Neelum River, then drive through Muzaffarabad to Balakot on the Kunhar River. Night in Balakot." },
      { title: "Kiwai and Shogran", text: "Drive to Kiwai and visit the waterfall. From there you can take a local jeep up to Shogran, paid separately, if the track is open. Return to Balakot for the night." },
      { title: "Balakot to Islamabad", text: "Enjoy a slow morning by the Kunhar River, then check out after breakfast. Drive through Mansehra and the Hazara Motorway for drop-off in Islamabad." },
    ],
    roadNote: "Shogran and Upper Neelum depend on snow. If either road is closed, we change the plan with you before that day starts.",
  },
  {
    slug: "hunza-5-days",
    name: "Hunza Valley",
    days: 5,
    quadPerPerson: 28000,
    coupleTotal: 65000,
    image: "/images/winter-packages/hunza.webp",
    imageAlt: "A partly frozen blue lake between snow-covered mountains",
    imagePosition: "50% 58%",
    description: "5 days Hunza Valley winter tour package by road from Islamabad with Karimabad, Attabad Lake and Passu. Quad sharing PKR 28,000 per person, couple PKR 65,000, breakfast and dinner included.",
    intro: "Quiet villages, old forts and clear views of the peaks, reached by the Karakoram Highway.",
    stops: ["Chilas", "Rakaposhi viewpoint", "Karimabad", "Attabad Lake", "Passu"],
    itinerary: [
      { title: "Islamabad to Chilas", text: "Leave Islamabad at 5:00 AM by the Hazara Motorway and Besham, then follow the Karakoram Highway through Kohistan. Dinner and night in Chilas." },
      { title: "Chilas to Hunza", text: "Travel through Jaglot and Gilgit. Stop where the three mountain ranges meet and at the Rakaposhi viewpoint. Visit Baltit Fort or the bazaar in Karimabad. Night in Hunza." },
      { title: "Attabad Lake, Passu and Hussaini", text: "Visit Attabad Lake, Gulmit, Passu and Hussaini where access is safe. See Altit Fort or Eagle's Nest if time allows. Night in Hunza." },
      { title: "Hunza to Chilas", text: "Check out after breakfast and drive back along the Karakoram Highway, with photo and refreshment stops. Night in Chilas." },
      { title: "Chilas to Islamabad", text: "Leave Chilas very early and travel through Dasu, Besham and the Hazara Motorway. Evening drop-off in Islamabad." },
    ],
    roadNote: "Babusar Pass is closed in winter, so this trip uses the longer road through Besham. Some Hunza hotels also close for the season.",
  },
  {
    slug: "skardu-6-days",
    name: "Skardu Valley",
    days: 6,
    quadPerPerson: 32000,
    coupleTotal: 75000,
    image: "/images/northern-air-tours/skardu-5-days.webp?v=2",
    imageAlt: "A dark blue lake with snowy banks below a white peak near Skardu",
    description: "6 days Skardu Valley winter tour package by road from Islamabad with Shangrila, Kachura and Shigar. Quad sharing PKR 32,000 per person, couple PKR 75,000, breakfast and dinner included.",
    intro: "Cold blue lakes, a high desert that can turn white, and Shigar's old fort, with two full days in the valley.",
    stops: ["Chilas", "Shangrila", "Upper Kachura Lake", "Manthoka Waterfall", "Shigar", "Sarfaranga"],
    itinerary: [
      { title: "Islamabad to Chilas", text: "Leave Islamabad at 5:00 AM by the Hazara Motorway and Besham, then follow the Karakoram Highway through Kohistan. Dinner and night in Chilas." },
      { title: "Chilas to Skardu", text: "Drive through Jaglot beside the Indus River. Stop where the three mountain ranges meet and at Astak Nala. Night in Skardu." },
      { title: "Shangrila and Upper Kachura Lake", text: "Visit Shangrila Resort and Upper Kachura Lake, with time for walks and photos by the water. Night in Skardu." },
      { title: "Manthoka, Shigar and Sarfaranga", text: "Visit Manthoka Waterfall, Shigar Fort and the Sarfaranga Cold Desert. Quad bikes, jeep safari and horse riding are paid separately. Night in Skardu." },
      { title: "Skardu to Chilas", text: "Check out after breakfast and drive back through Jaglot and the Karakoram Highway, with photo stops. Night in Chilas." },
      { title: "Chilas to Islamabad", text: "Leave Chilas very early and travel through Dasu, Besham and the Hazara Motorway. Evening drop-off in Islamabad." },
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
    stops: ["Chilas", "Karimabad", "Attabad Lake", "Passu", "Shangrila", "Shigar", "Sarfaranga"],
    itinerary: [
      { title: "Islamabad to Chilas", text: "Leave Islamabad at 5:00 AM by the Hazara Motorway and Besham, then follow the Karakoram Highway through Kohistan. Dinner and night in Chilas." },
      { title: "Chilas to Hunza", text: "Travel through Jaglot and Gilgit. Stop where the three mountain ranges meet and at the Rakaposhi viewpoint. Visit Baltit Fort or the bazaar in Karimabad. Night in Hunza." },
      { title: "Attabad Lake, Passu and Hussaini", text: "Visit Attabad Lake, Gulmit, Passu and Hussaini where access is safe. See Altit Fort or Eagle's Nest if time allows. Night in Hunza." },
      { title: "Hunza to Skardu", text: "Leave early through Gilgit and the Skardu road, with scenic stops along the Indus River. Night in Skardu." },
      { title: "Shangrila and Upper Kachura Lake", text: "Visit Shangrila Resort and Upper Kachura Lake, with time for walks and photos by the water. Night in Skardu." },
      { title: "Manthoka, Shigar and Sarfaranga", text: "Visit Manthoka Waterfall, Shigar Fort and the Sarfaranga Cold Desert. Quad bikes, jeep safari and horse riding are paid separately. Night in Skardu." },
      { title: "Skardu to Chilas", text: "Check out after breakfast and drive back through Jaglot and the Karakoram Highway, with photo stops. Night in Chilas." },
      { title: "Chilas to Islamabad", text: "Leave Chilas very early and travel through Dasu, Besham and the Hazara Motorway. Evening drop-off in Islamabad." },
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
