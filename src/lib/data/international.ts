/** Set to true only after a native speaker has approved /id/wisata-pakistan. It turns on indexing, hreflang and links. */
export const bahasaPageApproved = false;

export const internationalPaths = { en: "/international", id: "/id/wisata-pakistan" } as const;

/** hreflang needs both pages to be live, so it stays empty until the Bahasa page is approved. */
export const internationalLanguages = bahasaPageApproved
  ? { en: internationalPaths.en, id: internationalPaths.id, "x-default": internationalPaths.en }
  : undefined;

export type InternationalSection = { heading: string; paragraphs?: string[]; list?: string[]; link?: { href: string; label: string } };

export type InternationalPage = {
  slug: string;
  menuLabel: string;
  title: string;
  metaTitle: string;
  description: string;
  intro: string;
  image: string;
  imageAlt: string;
  isTour: boolean;
  itinerary?: { day: string; title: string; text: string }[];
  sections: InternationalSection[];
  faqs: { question: string; answer: string }[];
};

export const visaPortal = "https://visa.nadra.gov.pk/tourist-visa/";
export const visaOperatorList = "https://visa.nadra.gov.pk/list-of-tour-operators/";

/** The same answers apply to every tour until fixed USD rates and dates are supplied. */
export const internationalTourFacts = [
  ["Price", "Quote on request, in US dollars. Send the form with your group size and hotel choice, and we will reply with a written price."],
  ["Dates", "On request. Choose your own dates, and we will confirm road, flight and hotel availability."],
  ["What the quote lists", "Hotels, meals, vehicle, guide, entry tickets and domestic flights, each marked as included or not included."],
  ["Deposit", "Group trips need 50% in advance and private trips need 100%. The payment method and due date are in your quote."],
  ["Refund", "Sent with your quote and written in your booking confirmation. Read them before you pay."],
  ["Airport pickup", "Send us your flight number. The pickup point, driver contact and any charge are confirmed in the quote."],
] as const;

export const internationalPages: InternationalPage[] = [
  {
    slug: "hunza-cherry-blossom-tour",
    menuLabel: "Hunza cherry blossom tour",
    title: "Hunza cherry blossom tour",
    metaTitle: "Hunza Cherry Blossom Tour 2027 from Abroad",
    description: "Plan a private Hunza cherry blossom tour for spring 2027: when the trees flower, an 8-day route from Islamabad, what to pack and how to get a USD quote.",
    intro: "For a few weeks each spring, the terraces of Hunza and Nagar turn white and pink with cherry, apricot and almond blossom while the peaks behind are still under snow. This is an 8-day private route from Islamabad that gives you time to follow the flowers.",
    image: "/images/featured-tours/hunza-naltar.jpg.webp",
    imageAlt: "Altit Fort above the old village in Hunza",
    isTour: true,
    itinerary: [
      { day: "Day 1", title: "Arrive in Islamabad", text: "Meet at the airport and rest. If you land early, see Faisal Mosque and the Margalla Hills." },
      { day: "Day 2", title: "Islamabad to Gilgit or Chilas", text: "Fly to Gilgit if the weather allows and continue to Hunza. If the flight is cancelled, drive the Karakoram Highway and stop overnight on the way." },
      { day: "Day 3", title: "Karimabad", text: "An easy day after travel. Walk the orchards below Karimabad, then see Baltit Fort and the bazaar." },
      { day: "Day 4", title: "Altit and Nagar", text: "Visit Altit Fort and its old village in the morning. Cross to the Nagar side for terraces facing Rakaposhi." },
      { day: "Day 5", title: "Gulmit, Attabad Lake and Passu", text: "Go higher into Gojal, where trees flower later than in central Hunza. Stop at Attabad Lake and the Passu Cones." },
      { day: "Day 6", title: "Blossom day", text: "A free day kept open on purpose. Your guide checks which villages are at their best and takes you there in the morning light." },
      { day: "Day 7", title: "Return towards Islamabad", text: "Fly from Gilgit, or start the drive back with an overnight stop." },
      { day: "Day 8", title: "Islamabad and departure", text: "Arrive by road or enjoy a free day in the city before your flight home." },
    ],
    sections: [
      {
        heading: "When do the trees flower?",
        paragraphs: [
          "The season usually runs from the middle of March to the middle of April. Lower and sunnier villages flower first, and higher places such as Gulmit follow later. In some years blossom lasts to the end of April at altitude.",
          "Nobody can promise an exact day, because a warm week or late snow moves the season. Late March to the first week of April is a sensible middle point. Leave a spare day in your flights home.",
        ],
      },
      {
        heading: "What the weather is like",
        paragraphs: ["Days can be mild in the sun, but mornings and nights are cold, and rain or snow is possible. This feels very different if you are coming from a tropical country."],
        list: ["A warm jacket, a fleece and thermal layers", "Closed shoes with a good grip", "A light waterproof layer", "Sunglasses and sunscreen", "A power bank, because electricity can be interrupted"],
      },
      {
        heading: "Flight or road?",
        paragraphs: [
          "The flight to Gilgit is short and beautiful, but it only operates in clear weather and is often cancelled at short notice. The road journey is long and is best split over two days.",
          "We plan every spring trip so that it still works by road. Your quote shows what changes if the flight does not operate.",
        ],
      },
      {
        heading: "Ramadan and Eid in 2027",
        paragraphs: ["Ramadan is expected from about 8 February to 9 March 2027, with Eid al-Fitr around 10 March. Both depend on the moon. The blossom season should therefore begin after Eid, but domestic holiday travel can fill hotels and flights in the days around it."],
      },
    ],
    faqs: [
      { question: "Can you guarantee cherry blossom?", answer: "No. Flowering depends on that year's weather. We lower the risk by visiting villages at different heights and keeping one day open." },
      { question: "How much does the tour cost?", answer: "Quote on request, in US dollars, once we know your dates, group size and hotel level. Tell us these in the form and we will send a written price." },
      { question: "Is the tour suitable for parents or grandparents?", answer: "Often, yes. Most stops are close to the road, but there are steps at both forts and long hours in the car. Tell us about any mobility or health concern first." },
      { question: "When should I book?", answer: "As early as you can. The season is short, and good rooms in Karimabad go first. Apply for your visa well before you travel." },
    ],
  },
  {
    slug: "pakistan-tours-from-malaysia",
    menuLabel: "From Malaysia",
    title: "Pakistan tours from Malaysia",
    metaTitle: "Pakistan Tours from Malaysia: Private Trips",
    description: "Plan a private Pakistan trip from Malaysia: visa steps, best months, time difference, plugs, halal food and a written quote in US dollars.",
    intro: "Travelling from Kuala Lumpur, Penang or Johor? We plan private trips for families, friends and office groups, with one contact from your first message until your flight home.",
    image: "/images/northern-air-tours/skardu-hunza-8-days.webp",
    imageAlt: "The Passu Cones above the road in Upper Hunza",
    isTour: true,
    sections: [
      {
        heading: "Trips that suit a first visit",
        list: ["Hunza in blossom, March to April, 8 days", "Hunza and Skardu in summer, 8 to 10 days", "Swat and Kalam for a shorter family trip, 4 to 5 days in the valley", "Lahore and Islamabad for food, mosques and Mughal history"],
        link: { href: "/tours", label: "See all tour routes" },
      },
      {
        heading: "Before you fly",
        list: [
          "Malaysia is on Pakistan's list of countries that can apply for a visa online",
          "Pakistan is three hours behind Malaysia",
          "Malaysian three-pin plugs do not fit most Pakistani sockets, so bring a type C or D adapter",
          "Carry some cash in rupees. Cards are less useful in mountain villages",
          "Fly into Islamabad for the north, or Lahore for a city trip",
        ],
        link: { href: "/international/pakistan-visa-guide", label: "Read the visa guide" },
      },
      {
        heading: "Choosing your month",
        paragraphs: ["Go in March and April for blossom, June to September for the high passes and Deosai, or October for autumn colour. Expect cold nights in the mountains in every season except high summer. December to February is for snow, with more road closures."],
      },
      {
        heading: "Food and prayer",
        paragraphs: ["Food will feel familiar in one way and new in another: it is halal almost everywhere, with more bread, lentils and grilled meat than rice and sambal. Tell us if someone needs mild food, as many dishes are spicy or oily. Prayer stops are easy to arrange on road days."],
        link: { href: "/international/halal-and-family-travel", label: "Halal and family travel" },
      },
    ],
    faqs: [
      { question: "Do Malaysians need a visa for Pakistan?", answer: "Apply online through the official Pakistan Online Visa System before you book fixed plans. Malaysia is on its list of eligible countries. Check the portal for the current fee and rules." },
      { question: "Can we pay in ringgit?", answer: "We quote in US dollars. The payment method for your booking is written in your quote. Do not send money to an account that is not named in it." },
      { question: "Can you plan for a group of office friends?", answer: "Yes. Tell us the number of people, rooms and your dates. A larger group changes the vehicle and the price for each person." },
      { question: "Will the guide speak English?", answer: "Tell us which language you need. We confirm the guide's name and languages before the trip." },
    ],
  },
  {
    slug: "pakistan-tours-from-indonesia",
    menuLabel: "From Indonesia",
    title: "Pakistan tours from Indonesia",
    metaTitle: "Pakistan Tours from Indonesia: Private Trips",
    description: "Plan a private Pakistan trip from Indonesia: online visa, routes to Hunza and Skardu, best season, halal food and a written quote in US dollars.",
    intro: "From Jakarta, Surabaya or Medan to the foot of the Karakoram. We plan private trips to Hunza, Skardu, Swat and the old cities, at a pace that suits your group.",
    image: "/images/northern-air-tours/skardu-deosai-8-days.webp",
    imageAlt: "Tents and wildflowers on the Deosai Plains",
    isTour: true,
    sections: [
      {
        heading: "Three ways to see the north",
        list: ["Spring in Hunza, for blossom and quiet villages", "Summer in Skardu and Deosai, for lakes, wildflowers and high plains", "Autumn in Hunza, for golden poplars and clear mountain views"],
        link: { href: "/international/hunza-cherry-blossom-tour", label: "See the blossom route" },
      },
      {
        heading: "Practical points for Indonesian travellers",
        list: [
          "Indonesia is on Pakistan's list of countries that can apply for a visa online",
          "Pakistan is two hours behind Jakarta time",
          "Two-pin type C plugs fit many sockets, but some need a larger type D plug, so pack an adapter",
          "Most trips need a connecting flight. Compare total travel time, not only the fare",
          "Buy a local SIM on arrival and expect weak signal in some valleys",
        ],
        link: { href: "/international/pakistan-visa-guide", label: "Read the visa guide" },
      },
      {
        heading: "Mountains here are different",
        paragraphs: [
          "If you have climbed Rinjani or Semeru, you will still find the Karakoram surprising. The roads themselves pass below 7,000-metre peaks. Skardu town is at about 2,200 metres, and Deosai is above 4,000 metres, so we build in slow days and plenty of water.",
          "You do not need to be a trekker. Most of the best views on our routes are a short walk from the road.",
        ],
      },
      {
        heading: "Halal food and prayer stops",
        paragraphs: ["Pakistan is a Muslim-majority country, so halal food is the normal choice and mosques are close by on most routes. Drivers are used to stopping for prayer. Bring sambal or instant noodles if a child is a careful eater, as mountain menus are short."],
        link: { href: "/international/halal-and-family-travel", label: "Halal and family travel" },
      },
    ],
    faqs: [
      { question: "Do Indonesians need a visa for Pakistan?", answer: "Apply online through the official Pakistan Online Visa System before you travel. Indonesia is on its list of eligible countries. The portal has the current fee and conditions." },
      { question: "How many days do we need?", answer: "Allow at least eight days in Pakistan for Hunza or Skardu, plus your international flights. Ten or more gives you both valleys without rushing." },
      { question: "Can we combine Umrah with a Pakistan tour?", answer: "Ask us about dates and flights for both. The Umrah visa and the Pakistan visa are separate applications." },
      { question: "Is the price per person or for the group?", answer: "Your quote shows both, in US dollars, with what is included and what is not." },
    ],
  },
  {
    slug: "pakistan-visa-guide",
    menuLabel: "Visa guide",
    title: "Pakistan tourist visa guide",
    metaTitle: "Pakistan Tourist Visa Guide for 2027 Trips",
    description: "How to apply for a Pakistan tourist visa online: the official website, documents, processing time and mistakes to avoid. Checked on 25 December 2026.",
    intro: "You apply for a tourist visa online, on the government's own website. We checked these details on that site on 25 December 2026. Rules change, so read the official page again before you apply.",
    image: "/images/editorial/editorial-2.webp",
    imageAlt: "A river valley and mountains in northern Pakistan",
    isTour: false,
    sections: [
      {
        heading: "Use the official website",
        paragraphs: ["The Pakistan Online Visa System is run for the Ministry of Interior at visa.nadra.gov.pk. It is open to citizens of 192 countries, including Malaysia and Indonesia. Other sites may look similar and charge extra."],
        link: { href: visaPortal, label: "Open the official tourist visa page" },
      },
      {
        heading: "What you need for a tourist visa",
        list: ["A photograph that follows the portal's guide", "Your passport", "Hotel booking details", "A card to pay the visa fee"],
        paragraphs: ["The single-entry tourist visa covers a stay of up to three months. The fee depends on your nationality, so check the fee page on the portal."],
      },
      {
        heading: "How long it takes",
        paragraphs: [
          "The portal lists 7 to 10 working days for a tourist entry visa. If your application is sent back for a correction, that time starts again when you resubmit. You have seven days to do so before the application is cancelled.",
          "Apply at least a month ahead to leave room for this. The government asks travellers to plan travel only after the visa has been granted.",
        ],
      },
      {
        heading: "How we help",
        paragraphs: ["We can give you the hotel and route details your application asks for once your trip is booked. Hodophile Adventures appears on the visa system's own list of tour operators. We cannot approve a visa or speed up a decision."],
        link: { href: visaOperatorList, label: "See the official list of tour operators" },
      },
      {
        heading: "Mistakes that cause delays",
        list: ["A blurred passport scan or a photo with shadows", "Names or dates that do not match the passport", "Hotel dates that do not match your travel dates", "Missing an email that asks for a correction", "Booking flights that cannot be changed before the visa arrives"],
      },
    ],
    faqs: [
      { question: "Can I get the visa when I land?", answer: "Do not rely on that. Apply online and have your visa before you fly, unless the official portal says something different for your nationality." },
      { question: "Is the visa enough to visit Hunza and Skardu?", answer: "Main tourist areas such as Karimabad and Skardu are normally open to visitors with a valid visa. Areas close to borders, and some treks and climbs, need separate permission. Tell us your full route so we can check." },
      { question: "Who decides my application?", answer: "Only the Government of Pakistan. No tour company can promise an approval." },
    ],
  },
  {
    slug: "safety-in-pakistan",
    menuLabel: "Safety",
    title: "Is Pakistan safe for tourists?",
    metaTitle: "Is Pakistan Safe for Tourists? A Plain Guide",
    description: "A plain answer on travel safety in Pakistan: government advice, mountain roads, health, women and solo travellers, and what we do before a trip.",
    intro: "It depends on where you go and when. Many visitors have a warm, trouble-free trip in the north and the big cities. Some regions carry serious risks. Here is how to decide with open eyes.",
    image: "/images/gallery/gallery-016.webp",
    imageAlt: "A Hodophile group beside their coach",
    isTour: false,
    sections: [
      {
        heading: "Read your government's advice first",
        paragraphs: [
          "Your foreign ministry publishes travel advice for Pakistan by region. Read it before you pay, and again the week before you fly. Some governments, including the United Kingdom, currently advise against all travel to Balochistan and against all but essential travel to some other areas, including Gilgit-Baltistan.",
          "This matters for insurance too. Many policies do not pay if you travel against official advice, so ask your insurer in writing.",
        ],
        link: { href: "https://www.gov.uk/foreign-travel-advice/pakistan", label: "See an example: UK advice on Pakistan" },
      },
      {
        heading: "The most common risk is the road",
        paragraphs: ["Mountain roads are narrow, and landslides, snow and rain can close them. We avoid long night drives in the mountains where we can, and we change the plan when a road is unsafe. Wear a seat belt and tell the driver if you feel uncomfortable."],
      },
      {
        heading: "Health and altitude",
        list: ["Drink bottled or treated water", "Bring your own medicine and a copy of the prescription", "Rest on your first day above 3,000 metres and tell your guide about headache, sickness or dizziness", "Hospitals in mountain towns are basic, so choose insurance that covers evacuation"],
      },
      {
        heading: "Questions from solo travellers",
        paragraphs: ["You can book a private trip for one person. It costs more for each day because the vehicle and guide are not shared. Share your route with someone at home, and expect to show your passport and visa copies at checkpoints. In Gilgit-Baltistan, foreign visitors may have to register with local authorities."],
      },
      {
        heading: "Questions from women",
        paragraphs: ["Tell us what would make you comfortable: a hotel with a staffed reception, a room away from the entrance, no shared transport, or a woman on the team if one is available. Loose clothes and a scarf for mosques work well almost everywhere. You may get stares in busy bazaars, and going with a guide usually helps."],
      },
      {
        heading: "Know who is guiding you",
        paragraphs: ["Ask us for your guide's name, photo, languages and experience before the trip. We share the driver and guide contacts with you before departure, so you know exactly who to expect."],
      },
    ],
    faqs: [
      { question: "Do you run tours in areas with a travel warning?", answer: "We tell you when an official warning applies to your route, and you decide with that information. If conditions become unsafe, we change or postpone the plan." },
      { question: "What number do I call in an emergency?", answer: "Call 15 for police and 1122 for rescue and ambulance in many areas. Call your guide too, as signal and coverage are limited in the mountains." },
      { question: "Do I need travel insurance?", answer: "We strongly recommend it. Insurance is not part of our tour price. Check that it covers Pakistan, your activities, altitude and medical evacuation." },
    ],
  },
  {
    slug: "halal-and-family-travel",
    menuLabel: "Halal and family travel",
    title: "Halal and family travel in Pakistan",
    metaTitle: "Halal and Family Travel in Pakistan",
    description: "Travelling in Pakistan with children or parents: halal food, prayer stops, Ramadan 2027 dates, room types, car time and easier routes.",
    intro: "Pakistan is an easy choice for Muslim families in many ways. Halal food is standard, mosques are everywhere, and children are welcomed warmly. A little planning makes the long roads easier.",
    image: "/images/gallery/gallery-030.webp",
    imageAlt: "Travellers on a Hodophile group trip in the hills",
    isTour: false,
    sections: [
      {
        heading: "Food",
        paragraphs: ["Restaurants serve halal meat as normal. Ask for mild food for children, and carry snacks for road days. In small mountain towns the choice is often chicken, lentils, vegetables, eggs and bread. Tell us about allergies in writing before you travel."],
      },
      {
        heading: "Prayer",
        paragraphs: ["Drivers can stop for prayers, and most service areas have a prayer place. Facilities for women vary, so tell us in advance and we will plan better stops. Friday prayers can close shops and forts for part of the afternoon."],
      },
      {
        heading: "Ramadan and Eid",
        paragraphs: ["Ramadan 2027 is expected from about 8 February to 9 March, and Eid al-Fitr around 10 March, depending on the moon. Many restaurants close in the day during Ramadan. In the days around Eid, roads and hotels are at their busiest."],
      },
      {
        heading: "Easier routes for children and parents",
        list: ["Swat and Kalam: green valleys and shorter drives from Islamabad", "Karimabad in Hunza: many views close to the hotel, once you arrive", "Islamabad and Lahore: good hotels, hospitals and restaurants", "Leave Deosai and long jeep tracks for older children and fit adults"],
        link: { href: "/tours/northern-tours/swat-valley-tour-packages", label: "See Swat tours" },
      },
      {
        heading: "Rooms and vehicles",
        paragraphs: ["Tell us the ages of your children and who will share. Family rooms are limited in the mountains, so we may suggest two rooms side by side. Ask about child seats early, as they are not standard in Pakistan. You may prefer to bring your own."],
      },
    ],
    faqs: [
      { question: "How long is a normal driving day?", answer: "In Swat it can be two or three hours. Between Islamabad and Hunza the road journey takes two days. We mark the hours on your itinerary so you can judge it." },
      { question: "Can grandparents join a mountain trip?", answer: "Yes, on the right route. Choose lower towns, fewer hotel changes and rooms on the ground floor. Ask a doctor first if anyone has a heart or breathing condition." },
      { question: "Is alcohol served?", answer: "It is not generally sold to Muslims or served in ordinary restaurants. Family places are alcohol-free." },
    ],
  },
];

export function getInternationalPage(slug: string) {
  return internationalPages.find((page) => page.slug === slug);
}
