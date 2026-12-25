/**
 * Page content for tour and destination pages: plan, price notes, best season and questions.
 * Fixed prices come from tour-packages.ts. A route without a package there shows "On request".
 */
export type RouteGuide = {
  title: string;
  metaTitle: string;
  description: string;
  intro: string;
  image?: string;
  imageAlt?: string;
  duration: string;
  start: string;
  planHeading: string;
  /** Used only when no package with an approved itinerary exists. */
  plan: { label: string; text: string }[];
  priceFactors: string[];
  season: string;
  seasonText: string[];
  goodToKnow: string[];
  faqs: { question: string; answer: string }[];
};

/** Keyed by the last part of the tour page address. */
export const tourRouteGuides: Record<string, RouteGuide> = {
  "ormara-beach-packages": {
    title: "Ormara Beach tour packages",
    metaTitle: "Ormara Beach Tour from Karachi: 2-Day Camping",
    description: "Weekend Ormara beach camping from Karachi along the Makran Coastal Highway, with the day plan, price per person, best months and what to pack.",
    intro: "Leave Karachi on Saturday morning and fall asleep to the sound of the Arabian Sea. The drive is half the trip: the Makran Coastal Highway runs past Kund Malir, Buzi Pass and the wind-carved rocks of Hingol before it reaches Ormara.",
    duration: "2 days, 1 night",
    start: "Karachi, Saturday morning",
    planHeading: "Weekend plan",
    plan: [],
    priceFactors: ["Weekend group seat or a private weekday trip", "Camp or room, where rooms are available", "Group size: private weekday trips are for 12 to 20 people"],
    season: "October to March",
    seasonText: ["Winter days are mild and the nights are cool enough for a bonfire. From April the coast is hot and humid. In the monsoon months, roughly June to September, the sea is rough and swimming is not safe."],
    goodToKnow: ["Expect about eight hours on the road each way, with breaks", "Fuel, food and mobile signal are limited after Zero Point, so carry water and a power bank", "Bring your CNIC, as there are checkpoints on the way", "Pack a light jacket, a torch, slippers and a spare set of clothes", "Take your rubbish home. There is no regular collection on the beach"],
    faqs: [
      { question: "Can families join the weekend trip?", answer: "Yes. Tell us about children or older travellers first, because it is a long drive and washrooms on the way are basic." },
      { question: "Can we swim at Ormara?", answer: "Stay in shallow water and follow the trip leader. There are no lifeguards, and currents can be strong." },
      { question: "Does the trip stop at the Princess of Hope?", answer: "Yes. The stop is planned on the way back on Day 2, together with the Kund Malir view point." },
      { question: "What happens if the highway is closed?", answer: "We move the date or change the route, and tell you before departure. The coastal road can close for security or weather." },
    ],
  },
  "gorakh-hill-packages": {
    title: "Gorakh Hill tour packages",
    metaTitle: "Gorakh Hill Station Tour from Karachi: 2 Days",
    description: "Two-day Gorakh Hill tour from Karachi: jeep ride from Wahi Pandhi, sunset at about 5,600 feet, prices by room type and the best months to go.",
    intro: "Gorakh is Sindh's hill station, about 5,600 feet up in the Kirthar range in Dadu district. People come for the sunset, the stars and the surprise of needing a jacket in Sindh.",
    duration: "2 days, 1 night",
    start: "Karachi",
    planHeading: "Two-day plan",
    plan: [],
    priceFactors: ["How many people share a room", "Weekend or private weekday trip", "Jeep from Wahi Pandhi, which your quote lists as included or separate"],
    season: "October to March",
    seasonText: ["Nights are cold in December and January, and frost is possible. Summer evenings at the top are pleasant, but the plains below are among the hottest places in Pakistan, so the drive is hard on children and older people."],
    goodToKnow: ["The drive from Karachi takes about eight hours before the jeep section", "The last part from Wahi Pandhi is a steep, rough track of about three hours by 4x4", "Rooms, water and electricity at the top are limited", "Carry warm layers, snacks and any medicine you need", "Tell us before booking if anyone has back trouble or gets car sick"],
    faqs: [
      { question: "Can we drive our own car to the top?", answer: "We do not advise it. A 4x4 and a driver who knows the track are the normal way up from Wahi Pandhi." },
      { question: "Does it snow at Gorakh Hill?", answer: "Rarely. Come for cold nights and clear skies, and treat snow as luck." },
      { question: "Is one night enough?", answer: "Yes, for a weekend. You see one sunset and one sunrise. A second night gives you a slower day, and we can quote for it." },
      { question: "Is there mobile signal?", answer: "It is weak or missing on much of the route. Tell your family your plan before you leave." },
    ],
  },
  "quetta-ziyarat-packages": {
    title: "Quetta and Ziarat tour packages",
    metaTitle: "Quetta and Ziarat Tour: Residency and Junipers",
    description: "Plan a Quetta and Ziarat trip: Quaid-e-Azam Residency, juniper forest, Hanna Lake, a suggested 4-day route, best months and a quote on request.",
    intro: "Apple orchards, some of the oldest juniper forest in the world and the wooden Residency where Quaid-e-Azam spent his last months. Quetta and Ziarat feel like another country after the heat of Karachi.",
    image: "/images/gallery/gallery-026.webp",
    imageAlt: "A Hodophile group outside the Quaid-e-Azam Residency in Ziarat",
    duration: "4 days, 3 nights (suggested)",
    start: "Quetta, or Karachi with travel added",
    planHeading: "Suggested four-day route",
    plan: [
      { label: "Day 1: Quetta", text: "Arrive by air, train or road. See Hanna Lake in the afternoon and eat sajji or rosh for dinner." },
      { label: "Day 2: Quetta to Ziarat", text: "Drive up through orchards and hills. Visit the Residency and walk in the juniper forest before sunset." },
      { label: "Day 3: Ziarat", text: "Prospect Point for the wide valley view, then a gorge or picnic spot chosen for the season. Return to Quetta or stay a second night." },
      { label: "Day 4: Departure", text: "Morning at Liaquat Bazaar for dry fruit and embroidery, then travel home." },
    ],
    priceFactors: ["Flight, train or road travel to Quetta", "Hotel level in Quetta and rooms in Ziarat", "Group size and vehicle", "Heating and road conditions in winter"],
    season: "April to October",
    seasonText: ["May to September is mild while the rest of the south is hot, and the fruit harvest comes in late summer. December to February brings snow and freezing nights. It is beautiful, but roads and water pipes can both freeze."],
    goodToKnow: ["We check road and security conditions with local contacts before confirming dates, and we may postpone", "Foreign visitors need to check their government's advice and permission rules for Balochistan first", "Carry your CNIC and expect checkpoints", "Ziarat is high and dry, so bring lip balm, a jacket and water", "Junipers grow extremely slowly. Do not break branches or light fires under them"],
    faqs: [
      { question: "How much does this trip cost?", answer: "There is no fixed package at the moment. Send your dates and group size, and we will give you a written price." },
      { question: "Can we see Ziarat in one day from Quetta?", answer: "It is possible with an early start, but you spend much of the day driving. One night in Ziarat is far better." },
      { question: "Is the Residency open every day?", answer: "Opening times can change on public holidays and for official visits. We check before your trip." },
      { question: "Will we see snow?", answer: "Most likely in January and February, but no one can promise it." },
    ],
  },
  "moola-chotok-packages": {
    title: "Moola Chotok tour packages",
    metaTitle: "Moola Chotok Tour from Karachi: Canyon Camping",
    description: "Plan a Moola Chotok trip from Karachi: the canyon and waterfalls near Khuzdar, a suggested 3-day route, jeep track, safety and a quote on request.",
    intro: "Moola Chotok is a hidden canyon in Khuzdar district, where clear water drops between high rock walls into pools. Reaching it takes a long road, a rough track and a night under the stars.",
    duration: "3 days, 2 nights (suggested)",
    start: "Karachi",
    planHeading: "Suggested three-day route",
    plan: [
      { label: "Day 1: Karachi to Khuzdar", text: "Take the highway through Bela to Khuzdar, about five to six hours plus breaks. Rest or continue, depending on arrival time." },
      { label: "Day 2: Jeep track and canyon", text: "Change to 4x4 vehicles. The track crosses the river bed and takes around four to six hours. Walk into the canyon, swim where the guide says it is safe, and camp nearby." },
      { label: "Day 3: Return", text: "Start early for the track back to Khuzdar and the highway to Karachi. Expect to arrive late." },
    ],
    priceFactors: ["Number of 4x4 jeeps, the largest single cost", "Camping equipment, food and water carried in", "Group size", "A guesthouse night in Khuzdar if you want a slower trip"],
    season: "October to March",
    seasonText: ["The canyon is most comfortable in autumn and early spring. Winter nights are cold for camping. Avoid the monsoon and any week with rain in the hills, because water can rise in a narrow canyon very quickly."],
    goodToKnow: ["There is no mobile signal once you leave Khuzdar", "You need to walk on wet rock and through water, so wear shoes with a grip", "There is no shop, clinic or washroom at the canyon", "We check security and weather first and may postpone the trip", "It is not suitable for small children or anyone who needs quick medical access"],
    faqs: [
      { question: "How much does this trip cost?", answer: "There is no fixed package at the moment. The price depends mostly on the number of jeeps. Send your group size for a written quote." },
      { question: "Do I need to know how to swim?", answer: "No, but tell the leader if you cannot. You can enjoy the canyon from the edges, and life jackets should be arranged in advance." },
      { question: "Can it be done in two days?", answer: "Some groups try. It means driving through the night, so we suggest three days." },
      { question: "Can my own 4x4 join?", answer: "Possibly. The track is hard on vehicles, so talk to us about clearance, tyres and recovery equipment first." },
    ],
  },
  "charna-island-packages": {
    title: "Charna Island tour packages",
    metaTitle: "Charna Island Trip from Karachi: Snorkelling Day",
    description: "Plan a Charna Island day trip from Karachi: boat from Mubarak Village, snorkelling, best sea months, safety rules and a quote on request.",
    intro: "A bare rock from above, a coral garden below. Charna lies about 6 km off Mubarak Village, west of Karachi, and is the closest place to the city for snorkelling among reef fish.",
    duration: "1 day",
    start: "Karachi, early morning",
    planHeading: "How the day runs",
    plan: [
      { label: "Early morning: drive", text: "Leave Karachi for Mubarak Village before the city gets busy. Parts of the road are rough." },
      { label: "Morning: boat and briefing", text: "Fit your life jacket and mask, listen to the safety talk, then take the boat to the island." },
      { label: "Midday: snorkelling", text: "Swim with a guide in the sheltered area chosen for that day's sea. Other activities depend on conditions and are priced separately." },
      { label: "Afternoon: lunch and return", text: "Come back to shore for food and a rest, and reach Karachi by evening." },
    ],
    priceFactors: ["Shared or private boat", "Snorkelling only, or diving and other activities", "Food and transport from Karachi", "Group size"],
    season: "October to April",
    seasonText: ["The sea is usually calm and clear in the cooler months. During the monsoon, roughly June to September, strong waves stop most boats. Even in season, the captain decides on the morning."],
    goodToKnow: ["Charna was declared a marine protected area in 2024, so do not touch or collect coral and shells", "Wear a life jacket all the time you are on the boat, even if you swim well", "Ask your doctor first if you are pregnant or have asthma, epilepsy or heart problems", "Take a seasickness tablet before the boat, not after you feel ill", "Bring a towel, dry clothes, sunscreen and water"],
    faqs: [
      { question: "How much does this trip cost?", answer: "There is no fixed package at the moment. Tell us your date, group size and activities for a written price." },
      { question: "Can non-swimmers go?", answer: "Yes, with a life jacket and a guide close by. You can also stay on the boat." },
      { question: "What if the sea is rough?", answer: "The boat does not go. We will offer another date or the arrangement written in your booking." },
      { question: "Can women book a private boat?", answer: "Yes. Ask for a private boat, and tell us if you prefer a woman instructor so we can check availability." },
    ],
  },
  "bhit-khori-day-packages": {
    title: "Bhit Khori day trip packages",
    metaTitle: "Bhit Khori Beach Day Trip from Karachi",
    description: "Plan a Bhit Khori day trip from Karachi: a quiet rocky cove near Mubarak Village, day plan, best months, what to bring and a quote on request.",
    intro: "Bhit Khori is a small rocky cove beside Mubarak Village, about 60 km from Karachi. It has blue water, golden cliffs and far fewer people than Hawke's Bay, and you are home by dinner.",
    duration: "1 day",
    start: "Karachi, morning",
    planHeading: "How the day runs",
    plan: [
      { label: "Morning: drive to Mubarak Village", text: "The road is slow in places. We stop once for tea and meet the local boatmen or guide." },
      { label: "Late morning: reach the cove", text: "From the village it is a walk of about 15 to 30 minutes over uneven ground, or a short boat ride if the sea is calm and boats are available." },
      { label: "Afternoon: beach time", text: "Explore the rocks, eat lunch and relax in the shade we carry with us. There is little natural shade." },
      { label: "Before sunset: return", text: "Walk back in daylight and drive to Karachi." },
    ],
    priceFactors: ["Vehicle and group size", "Lunch or barbecue", "Boat ride, if you want one", "Shade, chairs and extra equipment"],
    season: "October to March",
    seasonText: ["Winter gives you clear skies and an easy walk. April and May are hot by late morning. Do not plan a swim in the monsoon months, when waves hit the rocks hard."],
    goodToKnow: ["There are no shops, washrooms or lifeguards at the cove", "Wear closed shoes for the walk and carry slippers for the sand", "Bring at least two litres of water for each person", "Respect the fishing village: ask before taking photos of people and dress modestly", "Take every bag and bottle back with you"],
    faqs: [
      { question: "How much does this trip cost?", answer: "There is no fixed package at the moment. Send your date and group size, and we will reply with a written price." },
      { question: "Is it good for small children?", answer: "Older children enjoy it. For toddlers, the walk, sun and lack of washrooms make a hut at Hawke's Bay easier." },
      { question: "Can we swim?", answer: "Only near the shore, when the leader says it is calm. There are rocks under the water." },
      { question: "Day trip or night camp?", answer: "Choose the day trip for swimming and photos. Choose the night camp for a bonfire and stars." },
    ],
  },
  "bhit-khori-night-packages": {
    title: "Bhit Khori night camping packages",
    metaTitle: "Bhit Khori Night Camping from Karachi",
    description: "Plan a Bhit Khori beach camping night near Karachi: evening plan, bonfire, tents, best months, safety and a quote on request for your group.",
    intro: "Two hours from the noise of Karachi you can lie on the sand and see the stars. A night at Bhit Khori means a sunset walk to the cove, a barbecue, a bonfire and an early swim.",
    duration: "1 night",
    start: "Karachi, afternoon",
    planHeading: "How the night runs",
    plan: [
      { label: "Afternoon: leave Karachi", text: "Set off early enough to walk from Mubarak Village to the cove in daylight." },
      { label: "Sunset: set up camp", text: "Choose a dry spot above the tide line, put up tents and watch the sun go down over the water." },
      { label: "Night: barbecue and bonfire", text: "Dinner on the beach, tea and quiet time. The team keeps the camp together and checks the tide." },
      { label: "Morning: breakfast and return", text: "Wake with the light, take a walk or a short dip, clean the camp and drive back before the heat." },
    ],
    priceFactors: ["Group size", "Tents, mattresses and sleeping bags", "Barbecue menu and breakfast", "Vehicle and carrying equipment to the cove"],
    season: "November to February",
    seasonText: ["These are the best months for camping, with cool nights and dry air. October and March also work. Summer nights are humid, and we do not suggest camping here in the monsoon."],
    goodToKnow: ["Bring a warm layer, a torch and a power bank", "There are no washrooms, so ask us what we can set up for your group", "Mobile signal is weak", "Local permission for camping can change, and we check it before confirming", "Families and private groups can ask for a separate camp"],
    faqs: [
      { question: "How much does camping cost?", answer: "There is no fixed package at the moment. Tell us your group size and food choice for a written price." },
      { question: "Is it safe at night?", answer: "Go with a team that knows the village and the tide. Stay near the camp and do not swim after dark." },
      { question: "Do you provide tents?", answer: "Tents can be included. Your quote lists the tents, bedding and how many people share." },
      { question: "Can a family have a private camp?", answer: "Yes, ask for a private booking. We keep it separate from other groups." },
    ],
  },
  "astor-valley-tour-packages": {
    title: "Astore Valley tour packages",
    metaTitle: "Astore Valley Tour: Rama Meadows and Rama Lake",
    description: "Plan an Astore Valley trip to Rama Meadows and Rama Lake: a suggested 6-day route from Islamabad, best months, jeep tracks and a quote on request.",
    intro: "Astore sits on the quiet side of Nanga Parbat. Pine forest opens onto Rama Meadows, a jeep track climbs to a glacier-fed lake, and you can spend a morning there without hearing a car.",
    image: "/images/astore-ready.webp?v=2",
    imageAlt: "Mountains and forest in Astore Valley",
    duration: "6 days, 5 nights (suggested)",
    start: "Islamabad",
    planHeading: "Suggested six-day route",
    plan: [
      { label: "Day 1: Islamabad to Chilas or Naran", text: "Drive north. The route depends on whether Babusar Pass is open." },
      { label: "Day 2: Astore", text: "Follow the Karakoram Highway, then turn into the narrow Astore road. Overnight in Astore or at Rama." },
      { label: "Day 3: Rama Meadows and Rama Lake", text: "Spend the day in the pine forest and go up to the lake by jeep or on foot, as the track allows." },
      { label: "Day 4: Tarishing", text: "See the village below the Rupal side of Nanga Parbat. The last part of the road is rough." },
      { label: "Day 5: Return south", text: "Drive back to Chilas or Naran for the night." },
      { label: "Day 6: Islamabad", text: "Reach the city by evening." },
    ],
    priceFactors: ["Vehicle, plus local jeeps for Rama Lake and Tarishing", "Hotel level, which is simple in Astore", "Group size", "Extra days for Minimerg, Rainbow Lake or Deosai"],
    season: "June to September",
    seasonText: ["June and July are the greenest months at Rama. May and October can be lovely, but expect cold nights and possible snow on high tracks. In winter the upper valley is mostly closed to visitors."],
    goodToKnow: ["Rama is at about 3,300 metres, so take the first day slowly", "Hotels are few, and hot water and electricity are not constant", "Minimerg needs separate permission, so tell us early if you want to add it", "Carry cash, because ATMs may not work", "Keep one spare day in case of a landslide"],
    faqs: [
      { question: "How much does this trip cost?", answer: "There is no fixed Astore package at the moment. Send your dates and group size, and we will give you a written price." },
      { question: "Can Astore be joined with Skardu?", answer: "Yes. In summer you can cross the Deosai Plains, usually from July to September. It needs a 4x4 and at least two more days." },
      { question: "Is Astore good for families?", answer: "Yes, for families used to long drives. With small children, stay at Rama and leave out the harder tracks." },
      { question: "How is it different from Fairy Meadows?", answer: "You can reach Rama by vehicle. Fairy Meadows needs a jeep and then a walk of several hours." },
    ],
  },
};

/** Keyed by destination address. Prices on these pages come from the matching packages. */
export const destinationGuides: Record<string, { plan: { label: string; text: string }[]; cost: string; season: string; tips: string[]; faqs: { question: string; answer: string }[] }> = {
  hunza: {
    plan: [
      { label: "Day 1", text: "Reach Karimabad and rest. Walk to the bazaar for walnut cake and a first look at Rakaposhi." },
      { label: "Day 2", text: "Baltit Fort and Altit Fort, then sunset from Eagle's Nest in Duikar." },
      { label: "Day 3", text: "Attabad Lake, Hussaini Bridge and the Passu Cones in Upper Hunza." },
      { label: "Day 4", text: "Khunjerab Pass if the road is open and everyone feels well at 4,693 metres." },
      { label: "Day 5", text: "Hopper Glacier in Nagar, or a free day before the drive back." },
    ],
    cost: "Hunza is usually sold together with Naran or Skardu, because the road from Islamabad takes two days each way. The packages on this page show the current starting prices. A private trip costs more for each person than a group seat, and you choose the hotel and pace.",
    season: "Blossom comes from mid-March to mid-April. May to September is green and busy. October brings golden poplars and clear air. In winter many hotels close, and nights are far below freezing.",
    tips: ["Book Karimabad rooms early for blossom season, Eid and October", "Buy a SIM that works in Gilgit-Baltistan before you go up", "Keep a spare day, as landslides close the highway without warning", "Ask before photographing local women"],
    faqs: [
      { question: "Should I fly or drive?", answer: "Flights go to Gilgit in clear weather only. The road is reliable but takes two days. Have a road plan even if you book a flight." },
      { question: "Is Khunjerab Pass always open?", answer: "No. Snow can close it in winter, and rules at the border change. Check a few days before your visit." },
    ],
  },
  astore: {
    plan: [
      { label: "Day 1", text: "Arrive from Chilas or Gilgit on the narrow valley road and settle in at Astore or Rama." },
      { label: "Day 2", text: "Walk in the pine forest at Rama Meadows and go up to Rama Lake by jeep or on foot." },
      { label: "Day 3", text: "Visit Tarishing, the village below the Rupal side of Nanga Parbat." },
      { label: "Day 4", text: "Return, or continue across Deosai to Skardu when the plains are open in summer." },
    ],
    cost: "There is no fixed Astore price at the moment. The cost depends on the vehicle, the local jeeps for Rama Lake and Tarishing, the hotel and your group size. Send your dates for a written quote.",
    season: "Go from June to September for open tracks and green meadows. May and October are quieter and colder. Heavy snow closes the upper valley in winter.",
    tips: ["Rama is at about 3,300 metres, so drink water and climb slowly", "Take cash, warm layers and basic medicine", "Rooms are simple, and hot water is not certain", "Ask early about permission if you want to visit Minimerg"],
    faqs: [
      { question: "Can a normal car reach Rama Meadows?", answer: "Some cars manage in dry weather, but a jeep is safer. The lake track needs a jeep or a walk." },
      { question: "Can I see Nanga Parbat from Astore?", answer: "Yes, on a clear day. The views are best from the upper meadows and near Tarishing." },
    ],
  },
  khaplu: {
    plan: [
      { label: "Day 1", text: "Drive from Skardu along the Shyok River, about two and a half to three hours. See Khaplu Palace in the evening light." },
      { label: "Day 2", text: "Walk up to Chaqchan Mosque, one of the oldest in Baltistan, and through the lanes of the old town." },
      { label: "Day 3", text: "Take a side trip towards Hushe or Machulu for views of Masherbrum, or spend a slow day by the river." },
    ],
    cost: "Khaplu is part of our longer Skardu route, and the package on this page shows its starting price. A night in the restored palace costs more than a guesthouse. Tell us which you prefer when you ask for a quote.",
    season: "April has apricot blossom. June to September is warm and best for Hushe. October has yellow poplars and quiet hotels. Winter is very cold, and some places close.",
    tips: ["Stay at least one night, as a day trip from Skardu feels rushed", "Dress modestly near mosques and khanqahs", "Carry your CNIC or passport for checkpoints", "Foreign visitors should ask about permission before going beyond the main town"],
    faqs: [
      { question: "How far is Khaplu from Skardu?", answer: "It is about 100 km. Allow around three hours with photo stops." },
      { question: "Can we stay inside Khaplu Palace?", answer: "Part of the palace is a hotel. Rooms are few, so ask early and we will check for your dates." },
    ],
  },
  ormara: {
    plan: [
      { label: "Saturday", text: "Meet in Karachi at 8:00 AM, stop at Winder and arrive around 5:00 PM. Spend the evening on the beach with a bonfire." },
      { label: "Sunday", text: "See the sunrise, eat breakfast and drive back past the Princess of Hope and Kund Malir. Reach Karachi around 6:00 PM." },
    ],
    cost: "The weekend camping trip is listed on this page with its price per person. Private weekday trips are for groups of 12 to 20 people and are quoted separately.",
    season: "October to March is the comfortable season. Summer is hot and humid, and the sea is dangerous during the monsoon from about June to September.",
    tips: ["Carry water, snacks and a full power bank, because shops are few after Zero Point", "Keep your CNIC with you for checkpoints", "Do not swim far out, as there are no lifeguards", "Take your rubbish back to the city"],
    faqs: [
      { question: "How far is Ormara from Karachi?", answer: "About 350 km by the Makran Coastal Highway. With stops, plan a full day of travel each way." },
      { question: "Can we visit Hingol National Park too?", answer: "You pass its rock formations on the highway. A separate visit to the mud volcanoes or Hinglaj needs an extra day." },
    ],
  },
};
