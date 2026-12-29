import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { resolve } from "node:path";

import { destinationTourPageRedirects, tourMenu } from "../site";
import { featuredTourCards, getFeaturedTourBySlug, indexableFeaturedTourRoutePaths } from "./featured-tour-cards";
import { getPackagePath, packageRouteEntries, packageRouteRedirects } from "./package-routes";
import { tourDiscoveryIdeas } from "./tour-discovery-ideas";
import { getHeritageTourPackages, getTourPackagesForDestination, getTourPackagesForRegion, tourPackages } from "./tour-packages";

const expectedJourneyIds = [
  "swat-kalam-malam-jabba-4-days",
  "skardu-deosai-air-3-days",
  "skardu-khaplu-deosai-basho-air-7-days",
  "skardu-hunza-air-7-days",
  "ormara-beach-camping",
  "kashmir-swat-shogran-7-days",
  "swat-kalam-shogran-10-days",
  "kashmir-arangkel-4-days",
  "kashmir-shogran-9-days",
  "hunza-skardu-naran-12-days",
  "skardu-deosai-naran-10-days",
  "seasonal-11",
  "seasonal-53",
  "kumrat-jahaz-banda-4-days",
];

test("the canonical list contains exactly the 14 unique journeys with required source fields", () => {
  const ids = tourPackages.map((tourPackage) => tourPackage.id);
  const titles = tourPackages.map((tourPackage) => tourPackage.title);
  const images = tourPackages.map((tourPackage) => tourPackage.image);

  assert.deepEqual(ids, expectedJourneyIds);
  assert.equal(new Set(ids).size, ids.length, "journey ids must be unique");
  assert.equal(new Set(titles).size, titles.length, "canonical journey titles must be unique");
  assert.equal(new Set(images).size, images.length, "each journey must use a unique image");

  for (const tourPackage of tourPackages) {
    assert.ok(["northern", "southern"].includes(tourPackage.region));
    assert.ok(tourPackage.destinationSlugs.length > 0);
    assert.ok(tourPackage.routeStops.length > 0);
    assert.ok(tourPackage.description.trim().length > 0);
    assert.ok(tourPackage.image.startsWith("/"));
    assert.ok(existsSync(resolve(process.cwd(), "public", tourPackage.image.slice(1).split("?")[0])), `missing image for ${tourPackage.id}`);
    assert.ok(Number.isFinite(tourPackage.pricePerPerson) && tourPackage.pricePerPerson > 0);
    assert.ok(Number.parseInt(tourPackage.duration, 10) > 0);
    assert.ok(tourPackage.travelStyles.length > 0);
    assert.ok(tourPackage.experiences.length > 0);
    assert.ok(Array.isArray(tourPackage.departures));
    if (tourPackage.departureAvailability === "confirmed") assert.ok(tourPackage.departures.length > 0);
    const renderedJourneyText = [
      tourPackage.title,
      tourPackage.description,
      ...tourPackage.routeStops,
      ...(tourPackage.routeHighlights ?? []),
      ...(tourPackage.notes ?? []),
      ...(tourPackage.scheduleNote ? [tourPackage.scheduleNote] : []),
    ];
    assert.ok(
      renderedJourneyText.every((value) => !/\broute\s+route\b/i.test(value)),
      `${tourPackage.id} contains a duplicated route suffix`,
    );
  }
});

test("all package URLs use unique name-based slugs and redirect previous ID URLs", () => {
  const packageableIdeas = tourDiscoveryIdeas.filter((idea) => !idea.detailHref);
  const expectedPackageCount = 30;

  assert.equal(packageRouteEntries.length, expectedPackageCount);
  assert.equal(new Set(packageRouteEntries.map((entry) => entry.id)).size, expectedPackageCount);
  assert.equal(new Set(packageRouteEntries.map((entry) => entry.slug)).size, expectedPackageCount);
  for (const idea of packageableIdeas) {
    assert.ok(packageRouteEntries.some((entry) => entry.id === idea.id), `${idea.id} needs a detail route`);
  }
  assert.equal(getPackagePath("hunza-skardu-naran-12-days"), "/packages/hunza-skardu-and-basho");
  assert.equal(getPackagePath("ready-kashmir"), "/packages/3-days-kashmir-ready-to-book");
  assert.equal(getPackagePath("swat-kalam-shogran-10-days"), "/packages/swat-shogran-and-khanpur-dam");
  for (const [source, destination] of [
    ["/packages/skardu-basho-6-days", "/tours/northern-tours/skardu-valley-tour-packages"],
    ["/packages/skardu-and-basho-by-road-6-days", "/tours/northern-tours/skardu-valley-tour-packages"],
    ["/packages/skardu-deosai-basho-air-5-days", "/tours/northern-tours/skardu-valley-tour-packages"],
    ["/packages/ranikot-fort-2-days", "/tours"],
    ["/packages/ranikot-fort-weekend", "/tours"],
    ["/packages/charo-machi-2-days", "/tours"],
    ["/packages/charo-machi-weekend", "/tours"],
    ["/packages/seasonal-54", "/tours"],
    ["/packages/02-days-moola-chotok", "/tours"],
    ["/packages/swat-kalam-malam-jabba-khanpur-4-days", "/packages/swat-kalam-and-malam-jabba"],
    ["/packages/swat-kalam-malam-jabba-balakot-and-shogran", "/packages/swat-shogran-and-khanpur-dam"],
  ] as const) {
    assert.ok(packageRouteRedirects.some(
      (redirect) =>
        redirect.source === source &&
        redirect.destination === destination,
    ));
  }
  assert.ok(!packageRouteEntries.some((entry) => entry.id === "skardu-basho-6-days"));
});

test("the heritage collection includes only packages with explicit historic itinerary stops", () => {
  const heritagePackages = getHeritageTourPackages();

  assert.deepEqual(
    heritagePackages.map((tourPackage) => tourPackage.id),
    [
      "skardu-deosai-air-3-days",
      "skardu-khaplu-deosai-basho-air-7-days",
      "kashmir-shogran-9-days",
      "hunza-skardu-naran-12-days",
      "skardu-deosai-naran-10-days",
    ],
  );

  for (const tourPackage of heritagePackages) {
    const listedHistoricSites = [
      ...(tourPackage.routeHighlights ?? []),
      ...(tourPackage.itinerary ?? []).map((day) => day.description),
    ].join(" ");
    assert.match(listedHistoricSites, /\b(?:fort|mosque|bazaar)\b/i, `${tourPackage.id} needs a named historic stop`);
  }
});

test("the tour discovery catalog restores unique historical route ideas without stale prices or dates", () => {
  const journeys = [...tourPackages, ...tourDiscoveryIdeas];
  const ids = journeys.map((journey) => journey.id);
  const images = journeys.map((journey) => journey.image);
  const routeDurations = journeys.map((journey) =>
    `${[...journey.destinationSlugs].sort().join(",")}|${[...journey.routeStops].sort().join(",")}|${Number.parseInt(journey.duration, 10)}`,
  );

  assert.equal(journeys.length, 21);
  assert.ok(!ids.includes("ranikot-fort-2-days"));
  assert.ok(!ids.includes("charo-machi-2-days"));
  assert.equal(new Set(ids).size, ids.length, "journey ids must be unique across catalog and ideas");
  assert.equal(new Set(images).size, images.length, "each journey must use a unique image");
  assert.equal(new Set(routeDurations).size, routeDurations.length, "the same destination set and duration must not be listed twice");

  for (const idea of tourDiscoveryIdeas) {
    assert.ok(idea.title.trim().length > 0);
    assert.ok(idea.description.trim().length > 0);
    assert.ok(idea.destinationSlugs.length > 0);
    assert.ok(idea.routeStops.length > 0);
    assert.ok(idea.experiences.length > 0);
    assert.ok(idea.routeHighlights.length > 0);
    assert.ok(idea.bestFor.trim().length > 0);
    assert.ok(existsSync(resolve(process.cwd(), "public", idea.image.slice(1).split("?")[0])), `missing image for ${idea.id}`);
    if (idea.id === "hunza-naltar-10-days") {
      assert.equal(idea.pricePerPerson, 39000);
      assert.equal(idea.detailHref, "/tours/featured/hunza-naltar");
    } else if (idea.id === "swat-kalam-malam-jabba-8-days") {
      assert.equal(idea.pricePerPerson, 33700);
      assert.equal(idea.pricingGroups?.length, 2);
    } else if (idea.id === "kashmir-arangkel-3-days") {
      assert.equal(idea.pricePerPerson, 22000);
    } else if (idea.id === "hunza-skardu-12-days") {
      assert.equal(idea.pricePerPerson, 55000);
      assert.deepEqual(idea.pricingGroups?.[0]?.rows.map((row) => row.price), [
        "PKR 55,000 per person",
        "PKR 59,500 per person",
        "PKR 128,000 per couple",
        "PKR 90,000 per person",
      ]);
    } else if (idea.id === "skardu-manthoka-basho-10-days") {
      assert.equal(idea.pricePerPerson, 45000);
      assert.deepEqual(idea.pricingGroups?.[0]?.rows.map((row) => row.price), [
        "PKR 45,000 per person",
        "PKR 49,000 per person",
        "PKR 75,000 per couple",
        "PKR 65,000 per person",
      ]);
    } else {
      assert.ok(!("pricePerPerson" in idea), `${idea.id} must not expose historical pricing`);
    }
    assert.ok(!/\b(?:departure|dates?)\s*[:(]/i.test(idea.title), `${idea.id} must not include an old departure date`);
  }
});

test("the new Swat and Neelum Valley posters have complete, name-based package details", () => {
  const swat = tourDiscoveryIdeas.find((idea) => idea.id === "swat-kalam-malam-jabba-8-days");
  const kashmir = tourDiscoveryIdeas.find((idea) => idea.id === "kashmir-arangkel-3-days");

  assert.ok(swat);
  assert.equal(swat.title, "Swat, Kalam & Malam Jabba · 8 Days");
  assert.equal(swat.duration, "8 Days / 7 Nights");
  assert.equal(swat.pricePerPerson, 33700);
  assert.deepEqual(swat.itinerary?.map((day) => day.day), Array.from({ length: 8 }, (_, index) => `Day ${index + 1}`));
  assert.deepEqual(swat.pricingGroups?.map((group) => group.rows.map((row) => row.price)), [
    ["PKR 33,700 per person", "PKR 35,700 per person", "PKR 39,500 per person", "PKR 58,700 per person"],
    ["PKR 36,900 per person", "PKR 114,000 per person", "PKR 49,000 per person", "PKR 114,000 per couple"],
  ]);
  assert.ok(swat.includes?.includes("Jeep ride to Mahodand Lake"));
  assert.equal(getPackagePath(swat.id), "/packages/swat-kalam-and-malam-jabba-8-days");

  assert.ok(kashmir);
  assert.equal(kashmir.title, "Neelum Valley, Kel & Arang Kel");
  assert.equal(kashmir.duration, "3 Days / 2 Nights");
  assert.equal(kashmir.pricePerPerson, 22000);
  assert.deepEqual(kashmir.itinerary?.map((day) => day.day), ["Day 1", "Day 2", "Day 3"]);
  assert.ok(kashmir.includes?.includes("Luxury transport"));
  assert.equal(getPackagePath(kashmir.id), "/packages/neelum-valley-kel-and-arang-kel");
});

test("the Skardu and Khaplu journey starts in Karachi and includes Chilas on its route", () => {
  const journey = tourPackages.find((tourPackage) => tourPackage.id === "skardu-khaplu-deosai-basho-air-7-days");

  assert.ok(journey);
  assert.equal(journey.routeStops[0], "Karachi");
  assert.ok(journey.routeStops.includes("Chilas"));
  assert.match(journey.description, /from Karachi through Chilas/i);
});

test("the seven-day Skardu and Hunza by-air tour is listed at PKR 55,000 per person", () => {
  const journey = tourPackages.find((tourPackage) => tourPackage.id === "skardu-hunza-air-7-days");

  assert.ok(journey);
  assert.equal(journey.title, "Skardu & Hunza by Air");
  assert.equal(journey.duration, "7 Days");
  assert.equal(journey.pace, "Moderate");
  assert.equal(journey.pricePerPerson, 55000);
  assert.deepEqual(
    journey.itinerary?.map((day) => day.day),
    Array.from({ length: 7 }, (_, index) => `Day ${index + 1}`),
  );
  assert.match(journey.scheduleNote ?? "", /Skardu Airport.*Gilgit Airport.*Islamabad/);
  assert.match(journey.itinerary?.[6]?.description ?? "", /Gilgit Airport.*Islamabad.*subject to flight availability/i);
});

test("the eight-day Hunza, Skardu and Basho road tour uses the supplied poster route and rates", () => {
  const journey = tourPackages.find((tourPackage) => tourPackage.id === "hunza-skardu-naran-12-days");

  assert.ok(journey);
  assert.equal(journey.title, "Hunza, Skardu & Basho");
  assert.equal(journey.duration, "8 Days / 7 Nights");
  assert.equal(journey.pricePerPerson, 55000);
  assert.equal(journey.couplePrice, 128000);
  assert.deepEqual(journey.sharingPrices, { quad: 55000, triple: 59000, twin: 64000, solo: 100000 });
  assert.deepEqual(journey.sharingPricesWithoutIslamabadStay, { quad: 52000, triple: 56000, twin: 60000, solo: 87000 });
  assert.ok(journey.destinationSlugs.includes("basho"));
  assert.deepEqual(journey.itinerary?.map((day) => day.day), ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5", "Day 6", "Day 7", "Day 8"]);
});

test("the Naran, Hunza, and Naltar listing uses its detailed tour page and listed group rate", () => {
  const idea = tourDiscoveryIdeas.find((item) => item.id === "hunza-naltar-10-days");
  const detail = getFeaturedTourBySlug("hunza-naltar");

  assert.ok(idea);
  assert.ok(detail);
  assert.equal(idea.title, detail.title);
  assert.equal(idea.pricePerPerson, 39000);
  assert.equal(idea.detailHref, "/tours/featured/hunza-naltar");
  assert.equal(detail.pricingGroups?.[1]?.rows[0]?.price, "Rs. 39,000");
  assert.equal(detail.itinerary.length, 10);
});

test("the relaxed 10-day Swat, Kalam, Malam Jabba and Shogran package has all itinerary days", () => {
  const journey = tourDiscoveryIdeas.find((item) => item.id === "swat-kalam-malam-jabba-shogran-10-days");

  assert.ok(journey);
  assert.equal(journey.title, "Swat, Kalam, Malam Jabba & Shogran");
  assert.equal(journey.duration, "10 Days / 9 Nights");
  assert.equal(journey.pace, "Relaxed");
  assert.deepEqual(
    journey.itinerary?.map((day) => day.day),
    Array.from({ length: 10 }, (_, index) => `Day ${index + 1}`),
  );
  assert.match(journey.itinerary?.[0]?.description ?? "", /Islamabad.*Mingora.*5–6 hours/);
  assert.match(journey.itinerary?.[5]?.description ?? "", /4x4.*Mahodand Lake.*weather.*road conditions/i);
  assert.match(journey.itinerary?.[6]?.description ?? "", /Kalam.*Shogran.*9–11 hours/i);
  assert.match(journey.itinerary?.[9]?.description ?? "", /Shogran.*Islamabad.*Hazara Motorway/i);
});

test("the relaxed 10-day Skardu, Manthoka and Basho package has all itinerary days", () => {
  const journey = tourDiscoveryIdeas.find((item) => item.id === "skardu-manthoka-basho-10-days");

  assert.ok(journey);
  assert.equal(journey.title, "Skardu, Manthoka & Basho");
  assert.equal(journey.duration, "10 Days / 9 Nights");
  assert.equal(journey.pace, "Relaxed");
  assert.equal(journey.pricePerPerson, 45000);
  assert.deepEqual(journey.pricingGroups?.[0]?.rows.map((row) => row.price), [
    "PKR 45,000 per person",
    "PKR 49,000 per person",
    "PKR 75,000 per couple",
    "PKR 65,000 per person",
  ]);
  assert.deepEqual(
    journey.itinerary?.map((day) => day.day),
    Array.from({ length: 10 }, (_, index) => `Day ${index + 1}`),
  );
  assert.match(journey.itinerary?.[4]?.description ?? "", /Manthoka Waterfall.*2–2.5 hours each way/);
  assert.match(journey.itinerary?.[6]?.description ?? "", /Basho Suspension Bridge.*4x4 jeep.*basic/i);
  assert.match(journey.itinerary?.[9]?.description ?? "", /Skardu Airport.*flight.*Islamabad/i);
});

test("the relaxed 12-day Hunza and Skardu package has seasonal routing and all itinerary days", () => {
  const journey = tourDiscoveryIdeas.find((item) => item.id === "hunza-skardu-12-days");

  assert.ok(journey);
  assert.equal(journey.title, "Hunza & Skardu");
  assert.equal(journey.duration, "12 Days / 11 Nights");
  assert.equal(journey.pace, "Relaxed");
  assert.equal(journey.pricePerPerson, 55000);
  assert.deepEqual(journey.pricingGroups?.[0]?.rows.map((row) => row.price), [
    "PKR 55,000 per person",
    "PKR 59,500 per person",
    "PKR 128,000 per couple",
    "PKR 90,000 per person",
  ]);
  assert.deepEqual(
    journey.itinerary?.map((day) => day.day),
    Array.from({ length: 12 }, (_, index) => `Day ${index + 1}`),
  );
  assert.match(journey.itinerary?.[1]?.description ?? "", /Babusar Top.*seasonal.*Besham/i);
  assert.match(journey.itinerary?.[10]?.description ?? "", /4x4.*Deosai.*summer.*Sadpara Lake/i);
  assert.match(journey.itinerary?.[11]?.description ?? "", /Skardu Airport.*flight.*Islamabad/i);
});

test("the relaxed Naran and Shogran package is five days with the supplied itinerary", () => {
  const journey = tourDiscoveryIdeas.find((item) => item.id === "naran-shogran-9-days");

  assert.ok(journey);
  assert.equal(journey.title, "Naran & Shogran");
  assert.equal(journey.duration, "5 Days / 4 Nights");
  assert.equal(journey.pace, "Relaxed");
  assert.deepEqual(journey.packagePrice, { amount: 140000, label: "Private package" });
  assert.equal(journey.pricePerPerson, undefined);
  assert.deepEqual(journey.pricingGroups?.[0]?.rows, [
    { label: "Total package price", price: "PKR 140,000" },
  ]);
  assert.deepEqual(
    journey.itinerary?.map((day) => day.day),
    ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5"],
  );
  assert.match(journey.itinerary?.[0]?.description ?? "", /Islamabad.*Naran.*6–8 hours/);
  assert.match(journey.itinerary?.[1]?.description ?? "", /Saif-ul-Malook.*weather.*snow.*track conditions/i);
  assert.match(journey.itinerary?.[2]?.description ?? "", /Kewai.*4x4.*Shogran/i);
  assert.match(journey.itinerary?.[4]?.description ?? "", /Shogran.*Kewai.*Balakot.*Islamabad/i);
});

test("the seven-day Kashmir, Swat and Shogran package uses the supplied itinerary and poster rate", () => {
  const journey = tourPackages.find((tourPackage) => tourPackage.id === "kashmir-swat-shogran-7-days");

  assert.ok(journey);
  assert.equal(journey.duration, "7 Days / 6 Nights");
  assert.equal(journey.pricePerPerson, 50000);
  assert.equal(journey.couplePrice, 114000);
  assert.deepEqual(journey.sharingPrices, { quad: 50000, triple: 54000, twin: 57000, solo: 75000 });
  assert.deepEqual(journey.sharingPricesWithoutIslamabadStay, { quad: 47000, triple: 51000, twin: 55000, solo: 72000 });
  assert.deepEqual(journey.itinerary?.map((day) => day.day), ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5", "Day 6", "Day 7"]);
});

test("the four-day Kashmir and Arang Kel package uses the supplied itinerary and poster rate", () => {
  const journey = tourPackages.find((tourPackage) => tourPackage.id === "kashmir-arangkel-4-days");

  assert.ok(journey);
  assert.equal(journey.duration, "4 Days / 3 Nights");
  assert.equal(journey.pricePerPerson, 32000);
  assert.equal(journey.couplePrice, 74000);
  assert.deepEqual(journey.sharingPrices, { quad: 32000, triple: 35000, twin: 37000, solo: 53000 });
  assert.deepEqual(journey.sharingPricesWithoutIslamabadStay, { quad: 30000, triple: 33000, twin: 35000, solo: 51000 });
  assert.deepEqual(journey.itinerary?.map((day) => day.day), ["Day 1", "Day 2", "Day 3", "Day 4"]);
});

test("the catalog keeps one canonical four-day Swat, Kalam, and Malam Jabba package", () => {
  const journeys = tourPackages.filter((tourPackage) =>
    tourPackage.destinationSlugs.includes("swat") &&
    tourPackage.duration === "4 Days / 3 Nights" &&
    tourPackage.destinationSlugs.includes("kalam") &&
    tourPackage.destinationSlugs.includes("malam-jabba"),
  );

  assert.equal(journeys.length, 1);
  const journey = journeys[0];
  assert.ok(journey);
  assert.equal(journey.id, "swat-kalam-malam-jabba-4-days");
  assert.equal(journey.duration, "4 Days / 3 Nights");
  assert.equal(journey.pricePerPerson, 33500);
  assert.equal(journey.couplePrice, 38500);
  assert.deepEqual(journey.sharingPrices, { quad: 33500, triple: 36500, twin: 38500, solo: 54500 });
  assert.deepEqual(journey.sharingPricesWithoutIslamabadStay, { quad: 30500, triple: 34500, twin: 35500, solo: 51500 });
  assert.equal(journey.priceOnRequest, undefined);
  assert.deepEqual(journey.itinerary?.map((day) => day.day), ["Day 1", "Day 2", "Day 3", "Day 4"]);
  assert.ok(journey.includes?.includes("Breakfast"));
});

test("Ormara Beach Night Camping uses its dedicated beach-camping image", () => {
  const journey = tourPackages.find((tourPackage) => tourPackage.id === "ormara-beach-camping");

  assert.ok(journey);
  assert.equal(journey.image, "/images/package-cards/images__tour-packages__ormara-beach-camping.webp");
});

test("provided Ormara and Skardu-Deosai-Naran itineraries match their listed trip durations", () => {
  const expectedItineraryDays = {
    "ormara-beach-camping": 2,
    "skardu-deosai-naran-10-days": 10,
  };

  for (const [journeyId, dayCount] of Object.entries(expectedItineraryDays)) {
    const journey = tourPackages.find((tourPackage) => tourPackage.id === journeyId);
    assert.ok(journey, `missing journey ${journeyId}`);
    assert.equal(journey.itinerary?.length, dayCount, `${journeyId} should list every itinerary day`);
    assert.deepEqual(
      journey.itinerary?.map((day) => day.day),
      Array.from({ length: dayCount }, (_, index) => `Day ${index + 1}`),
    );
  }
});

test("poster-matched packages use the supplied names, durations, itinerary, and current price status", () => {
  const posterJourneys = [
    { id: "skardu-deosai-air-3-days", title: "Skardu, Deosai & Naran — Private 6-Day Road Tour", days: 6, priceOnRequest: true },
    { id: "swat-kalam-shogran-10-days", title: "Swat, Shogran & Khanpur Dam", days: 6, priceOnRequest: undefined },
    { id: "kashmir-shogran-9-days", title: "Kashmir, Shogran & Murree", days: 6, priceOnRequest: true },
    { id: "hunza-skardu-naran-12-days", title: "Hunza, Skardu & Basho", days: 8, priceOnRequest: undefined },
  ];

  for (const expected of posterJourneys) {
    const journey = tourPackages.find((tourPackage) => tourPackage.id === expected.id);
    assert.ok(journey, `missing journey ${expected.id}`);
    assert.equal(journey.title, expected.title);
    assert.ok(journey.duration.startsWith(`${expected.days} Days`));
    assert.equal(journey.itinerary?.length, expected.days);
    assert.equal(journey.priceOnRequest, expected.priceOnRequest);
  }

  const swatShogranJourney = tourPackages.find((tourPackage) => tourPackage.id === "swat-kalam-shogran-10-days");
  assert.ok(swatShogranJourney);
  assert.equal(swatShogranJourney.pricePerPerson, 47500);
  assert.equal(swatShogranJourney.couplePrice, 109000);
  assert.deepEqual(swatShogranJourney.sharingPrices, { quad: 47500, triple: 51500, twin: 54500, solo: 72500 });
  assert.deepEqual(swatShogranJourney.sharingPricesWithoutIslamabadStay, { quad: 45000, triple: 49500, twin: 52500, solo: 68500 });
  assert.equal(swatShogranJourney.duration, "6 Days / 5 Nights");
  assert.deepEqual(swatShogranJourney.itinerary?.map((day) => day.day), Array.from({ length: 6 }, (_, index) => `Day ${index + 1}`));
  assert.deepEqual(swatShogranJourney.itinerary?.map((day) => day.title), [
    "Islamabad → Malam Jabba → Fizagat",
    "Fizagat → Madyan → Bahrain → Kalam",
    "Kalam → Ushu Forest → Fizagat",
    "Fizagat → Chakdara → Mansehra → Balakot",
    "Balakot → Kiwai → Shogran → Balakot",
    "Balakot → Khanpur Dam → Islamabad",
  ]);
  assert.ok(swatShogranJourney.itinerary?.[0]?.description.includes("Overnight in Fizagat"));
  assert.ok(swatShogranJourney.itinerary?.[1]?.description.includes("Overnight in Kalam"));
  assert.ok(swatShogranJourney.itinerary?.[2]?.description.includes("Overnight in Fizagat"));
  assert.ok(swatShogranJourney.itinerary?.[3]?.description.includes("Overnight in Balakot"));
  assert.ok(swatShogranJourney.itinerary?.[4]?.description.includes("Overnight in Balakot"));
  assert.ok(swatShogranJourney.itinerary?.[5]?.description.includes("Tour ends"));

  const pricedPosterJourney = tourPackages.find((tourPackage) => tourPackage.id === "skardu-deosai-naran-10-days");
  assert.ok(pricedPosterJourney);
  assert.equal(pricedPosterJourney.priceOnRequest, undefined);
  assert.equal(pricedPosterJourney.pricePerPerson, 47500);
  assert.equal(pricedPosterJourney.priceWithoutIslamabadStay, 43500);
  assert.equal(pricedPosterJourney.couplePrice, 109000);
  assert.deepEqual(pricedPosterJourney.itinerary?.map((day) => day.day), Array.from({ length: 10 }, (_, index) => `Day ${index + 1}`));
});

test("Gorakh Hill includes a complete two-day itinerary", () => {
  const journey = tourPackages.find((tourPackage) => tourPackage.id === "seasonal-53");
  assert.ok(journey);
  assert.equal(journey.itinerary?.length, 2);
  assert.deepEqual(journey.itinerary?.map((day) => day.day), ["Day 1", "Day 2"]);
  assert.ok(!tourPackages.some((tourPackage) => tourPackage.id === "seasonal-54"));
});

test("Kashmir Arang Kel and Taobat follows the supplied five-day poster itinerary", () => {
  const journey = tourPackages.find((tourPackage) => tourPackage.id === "seasonal-11");

  assert.ok(journey);
  assert.equal(journey.title, "Kashmir with Arang Kel & Taobat");
  assert.equal(journey.duration, "5 Days");
  assert.equal(journey.itinerary?.length, 5);
  assert.deepEqual(
    journey.itinerary?.map((day) => day.day),
    ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5"],
  );
  assert.deepEqual(journey.routeStops, ["Islamabad", "Sharda", "Kel", "Arang Kel", "Taobat", "Keran", "Kutton Waterfall"]);
});

test("destination relationships are explicit and never fall back to unrelated packages", () => {
  for (const item of tourMenu.flatMap((group) => group.items)) {
    const matches = getTourPackagesForDestination(item.destinationSlug);
    assert.ok(matches.every((tourPackage) => tourPackage.destinationSlugs.includes(item.destinationSlug)));
  }

  for (const destinationSlug of ["gorakh", "ormara"]) {
    const matchingIds = getTourPackagesForDestination(destinationSlug).map((tourPackage) => tourPackage.id);
    assert.ok(matchingIds.length > 0, `${destinationSlug} should retain its canonical package relation`);
    assert.ok(!matchingIds.includes("swat-kalam-shogran-10-days"), `${destinationSlug} must not include the Swat journey`);
  }

  assert.deepEqual(getTourPackagesForDestination("moola"), []);
  assert.deepEqual(getTourPackagesForDestination("unmapped-destination"), []);
});

test("the eight audited destinations resolve only their canonical journeys", () => {
  const expectedByDestination = {
    hunza: ["skardu-hunza-air-7-days", "hunza-skardu-naran-12-days"],
    skardu: [
      "skardu-deosai-air-3-days",
      "skardu-khaplu-deosai-basho-air-7-days",
      "skardu-hunza-air-7-days",
      "hunza-skardu-naran-12-days",
      "skardu-deosai-naran-10-days",
    ],
    naran: ["skardu-deosai-air-3-days", "skardu-deosai-naran-10-days"],
    swat: ["swat-kalam-malam-jabba-4-days", "kashmir-swat-shogran-7-days", "swat-kalam-shogran-10-days"],
    kashmir: ["kashmir-swat-shogran-7-days", "kashmir-arangkel-4-days", "kashmir-shogran-9-days", "seasonal-11"],
    ormara: ["ormara-beach-camping"],
    gorakh: ["seasonal-53"],
    moola: [],
  };

  for (const [destinationSlug, expectedIds] of Object.entries(expectedByDestination)) {
    assert.deepEqual(
      getTourPackagesForDestination(destinationSlug).map((tourPackage) => tourPackage.id),
      expectedIds,
      `unexpected journey relationship for ${destinationSlug}`,
    );
  }
});

test("missing southern guide slugs redirect only to their explicit destination categories", () => {
  for (const [destinationSlug, href] of Object.entries(destinationTourPageRedirects)) {
    const category = tourMenu.flatMap((group) => group.items).find((item) => item.destinationSlug === destinationSlug);
    assert.equal(category?.href, href);
    const matches = getTourPackagesForDestination(destinationSlug);
    assert.ok(matches.every((tourPackage) => tourPackage.region === "southern"));
  }
});

test("southern and northern destination relations stay in their canonical regions", () => {
  const southernJourneyIds = ["ormara-beach-camping", "seasonal-53"];
  const northernStops = new Set(["Hunza", "Skardu", "Naran", "Kashmir", "Swat", "Kalam", "Shogran"]);
  for (const id of southernJourneyIds) {
    const tourPackage = tourPackages.find((item) => item.id === id);
    assert.ok(tourPackage, `missing ${id}`);
    assert.equal(tourPackage.region, "southern");
    assert.ok(!tourPackage.routeStops.some((stop) => northernStops.has(stop)), `${id} contains a northern route stop`);
  }

  assert.deepEqual(getTourPackagesForRegion("southern").map((item) => item.id), southernJourneyIds);
  assert.ok(getTourPackagesForRegion("northern").every((item) => item.region === "northern"));
  assert.deepEqual(getTourPackagesForDestination("moola"), []);
  assert.equal(getTourPackagesForDestination("gorakh")[0]?.id, "seasonal-53");
  assert.equal(getTourPackagesForDestination("ormara")[0]?.id, "ormara-beach-camping");
});

test("every listed departure belongs to exactly one canonical journey", () => {
  const departures = tourPackages.flatMap((tourPackage) => tourPackage.departures);
  const departureIds = departures.map((departure) => departure.id);

  assert.equal(new Set(departureIds).size, departureIds.length, "departure ids must be unique");
  for (const departure of departures) {
    const owner = tourPackages.find((tourPackage) => tourPackage.id === departure.journeyId);
    assert.ok(owner, `orphan departure ${departure.id}`);
    assert.ok(owner.departures.some((record) => record.id === departure.id));
    assert.ok(departure.destinationSlugs.length > 0);
    assert.ok(departure.destinationSlugs.every((destinationSlug) => owner.destinationSlugs.includes(destinationSlug)));
    assert.ok(departure.label.trim().length > 0);
    assert.ok(Number.isFinite(departure.pricePerPerson) && departure.pricePerPerson > 0);
  }
});

test("overlapping featured routes project canonical journey facts", () => {
  const aliases = {
    "kashmir-taobat": "seasonal-11",
    "hunza-skardu": "hunza-skardu-naran-12-days",
  };

  for (const [slug, packageId] of Object.entries(aliases)) {
    const featuredCard = featuredTourCards.find((tour) => tour.slug === slug);
    const tourPackage = tourPackages.find((item) => item.id === packageId);
    assert.ok(featuredCard, `missing featured alias ${slug}`);
    assert.ok(tourPackage, `missing canonical journey ${packageId}`);
    assert.equal(featuredCard.canonicalPackageId, tourPackage.id);
    assert.equal(featuredCard.title, tourPackage.title);
    assert.equal(featuredCard.description, tourPackage.description);
    assert.equal(featuredCard.duration, tourPackage.duration);
    assert.equal(featuredCard.homeImage, tourPackage.image);
    assert.deepEqual(featuredCard.attractions, tourPackage.routeStops);
    assert.ok(featuredCard.priceFrom?.includes(`PKR ${tourPackage.pricePerPerson.toLocaleString()} per person`));
    assert.deepEqual(featuredCard.itinerary, tourPackage.itinerary ?? []);
    assert.ok(!indexableFeaturedTourRoutePaths.includes(`/tours/featured/${slug}`));
  }
});
