"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  CalendarDays,
  CarFront,
  Check,
  Compass,
  Heart,
  Sparkles,
  Hotel as HotelIcon,
  Baby,
  ArrowDown,
  ArrowUp,
  Map,
  MapPin,
  Phone,
  PlaneTakeoff,
  BedDouble,
  User,
  Users,
  TriangleAlert,
} from "lucide-react";
import { calculateQuotation, type QuotationBreakdown, type QuotationInput } from "@/lib/pricingEngine";
import { formatPKR } from "@/lib/currency";
import {
  getHotelById,
  getHotelsByCity,
  getRoomOccupancyError,
  type Hotel,
} from "@/lib/data/hotels";
import {
  getCitiesWithOvernightStays,
  getCustomCityHotelLocation,
  getHotelStayLabel,
  getKashmirStayLocations,
  getMinimumCustomCityNights,
  isTaobatAvailable,
  type CustomCityHotelStay,
  type KashmirStayLocation,
  type ShogranStayLocation,
} from "@/lib/data/custom-city-stays";
import { routes, type PackagePricing, type Route, type RouteItineraryDay } from "@/lib/data/routes";
import {
  excludeConflictingRoadStopovers,
  getCustomRoadStopoverCities,
  getSeasonalSkarduStays,
  isExcludedRoadStopover,
  isNaranStopoverSeason,
  shouldExcludeRoadStopovers,
} from "@/lib/data/seasonal-skardu-itinerary";
import { getMandatoryJeepCost } from "@/lib/data/routeActivities";
import { getPackageJeepRideOptions } from "@/lib/data/jeeps";
import { sortedCitiesWithHotels } from "@/lib/data/cities";
import {
  isDestinationSelectionLocked,
  withRequiredCustomDestinations,
} from "@/lib/data/destination-selection";
import COMBO_ITINERARIES from "@/lib/data/combo-itineraries";
import { normalizeComboKey as toCombinationKey } from "@/lib/data/combo-keys";
import { orderedFeaturedTourCards } from "@/lib/data/featured-tour-cards";
import { ROUTE_GRAPH, validateRoute } from "@/lib/data/custom-itinerary";
import { getCustomRoadStops } from "@/lib/transport/itinerary";
import { getTransportLocation } from "@/lib/transport/locations";
import {
  AIR_DESTINATIONS,
  AIR_DESTINATION_ERROR,
  buildAirRoadStops,
  isAirDestination,
} from "@/lib/transport/air-routing";
import type { RoadRouteEstimate } from "@/lib/transport/route-service";
import { whatsappUrl } from "@/lib/site";
import { PROMOTIONS } from "@/lib/promotions/promotion-config";
import type { PromotionSummary, PromoValidationResult } from "@/lib/promotions/promotion-types";
import { JourneySummary } from "@/components/make-my-trip/journey-summary";
import { HotelCardPicker } from "@/components/make-my-trip/hotel-card-picker";
import { RouteVisualizer } from "@/components/make-my-trip/route-visualizer";
import { TripPlannerProgress } from "@/components/make-my-trip/trip-planner-progress";
import { ItineraryViewer } from "@/components/make-my-trip/itinerary-viewer";
import {
  generateItinerary,
  getItineraryAttractionRouteGroups,
  type ItineraryAttractionRouteGroup,
  type ItineraryAttractionRouteLeg,
  type ItineraryGeneratorInput,
  type ItineraryPace,
} from "@/lib/itinerary-generator";
import { encodeBase64Json } from "@/lib/base64-json";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isMapCoordinate(value: unknown): value is [number, number] {
  return Array.isArray(value) &&
    value.length === 2 &&
    value.every((coordinate) => typeof coordinate === "number" && Number.isFinite(coordinate));
}

function isRoadRouteEstimate(value: unknown): value is RoadRouteEstimate {
  if (!isRecord(value)) return false;
  return typeof value.itineraryKey === "string" &&
    Array.isArray(value.stops) &&
    value.stops.every((stop) => typeof stop === "string") &&
    Array.isArray(value.legs) &&
    value.legs.every((leg) =>
      isRecord(leg) &&
      typeof leg.from === "string" &&
      typeof leg.to === "string" &&
      typeof leg.distanceKm === "number" &&
      (leg.durationSeconds === null || typeof leg.durationSeconds === "number") &&
      Array.isArray(leg.geometry) &&
      leg.geometry.every(isMapCoordinate)
    ) &&
    Array.isArray(value.geometry) &&
    value.geometry.every(isMapCoordinate) &&
    typeof value.baseDistanceKm === "number" && Number.isFinite(value.baseDistanceKm) &&
    typeof value.estimatedDistanceKm === "number" && Number.isFinite(value.estimatedDistanceKm) &&
    typeof value.allowanceKm === "number" && Number.isFinite(value.allowanceKm) &&
    (value.durationSeconds === null || (typeof value.durationSeconds === "number" && Number.isFinite(value.durationSeconds))) &&
    (value.source === "OPENROUTESERVICE" || value.source === "MANUAL");
}

function isAttractionRouteGroups(value: unknown): value is ItineraryAttractionRouteGroup[] {
  return Array.isArray(value) && value.every((group) =>
    isRecord(group) &&
    typeof group.city === "string" &&
    Array.isArray(group.attractionIds) &&
    group.attractionIds.every((id) => typeof id === "string"),
  );
}

function isAttractionRouteResponse(
  value: unknown,
): value is { routes: Array<{ city: string; legs: ItineraryAttractionRouteLeg[] }> } {
  return isRecord(value) && Array.isArray(value.routes) && value.routes.every((route) =>
    isRecord(route) &&
    typeof route.city === "string" &&
    Array.isArray(route.legs) &&
    route.legs.every((leg) =>
      isRecord(leg) &&
      typeof leg.fromAttractionId === "string" &&
      typeof leg.toAttractionId === "string" &&
      typeof leg.distanceKm === "number" &&
      Number.isFinite(leg.distanceKm) &&
      (leg.durationSeconds === null ||
        (typeof leg.durationSeconds === "number" && Number.isFinite(leg.durationSeconds))),
    ),
  );
}

// Map featured tours to their corresponding route slugs
const PREPLANNED_TRIP_MAP: Record<string, string> = {
  "kashmir-taobat": "kashmir-taobat",
  "skardu-deosai": "skardu-shigar-shangrila",
  "hunza-skardu": "naran-hunza-skardu-deosai",
  "hunza-naltar": "naran-hunza-naltar",
};

// Get cities for a multi-city route
function getCitiesForRoute(route: Route): string[] {
  if (route.city === "Multi-City") {
    // Extract cities from the route name or itinerary
    if (route.slug.includes("hunza") && route.slug.includes("skardu")) {
      return ["Naran", "Hunza", "Skardu"];
    }
    if (route.slug.includes("hunza") && route.slug.includes("naltar")) {
      return ["Naran", "Hunza", "Naltar"];
    }
  }
  return [route.city];
}

const CUSTOM_AVAILABLE_VEHICLES = [
  { name: "Toyota Corolla", price: 0 },
  { name: "Honda BRV", price: 0 },
  { name: "Prado", price: 0 },
  { name: "Grand Cabin Petrol", price: 0 },
  { name: "Grand Cabin Diesel", price: 0 },
  { name: "Coaster 4C", price: 0 },
  { name: "Coaster 5C", price: 0 },
];

const phoneRegex13Digit = /^\+92\d{10}$/;
const phoneRegex11Digit = /^03\d{9}$/;
const LABEL_ICON_CLASS = "h-4 w-4 shrink-0 text-black";
const VALIDATION_ICON_CLASS = "h-4 w-4 shrink-0 text-black";

function getKashmirHotelsForLocation(
  location: KashmirStayLocation,
  category: string,
  isLuxury: boolean,
): Hotel[] {
  return getHotelsByCity(location).filter((hotel) =>
    hotel.rooms.some((room) =>
      room.name.toLowerCase().includes(category.toLowerCase()) &&
      (!isLuxury || /executive/i.test(room.name))
    )
  );
}

function makeKashmirHotelStay(
  location: KashmirStayLocation,
  previousStay: CustomCityHotelStay | undefined,
  category: string,
  isLuxury: boolean,
): CustomCityHotelStay {
  const hotels = getKashmirHotelsForLocation(location, category, isLuxury);
  const previousHotel = hotels.find((hotel) => hotel.id === previousStay?.hotelId);
  const selectedHotel = previousHotel ?? hotels[0];
  const allowedRooms = selectedHotel?.rooms.filter((room) =>
    room.name.toLowerCase().includes(category.toLowerCase()) &&
    (!isLuxury || /executive/i.test(room.name))
  ) ?? [];
  const previousRoom = allowedRooms.find((room) => room.name === previousStay?.roomId);

  return {
    city: "Kashmir",
    location,
    hotelId: selectedHotel?.id ?? "",
    roomId: previousRoom?.name ?? allowedRooms[0]?.name ?? "",
    nights: 1,
  };
}

const destinationCardDetails: Record<string, { image?: string; description: string }> = {
  Hunza: { image: "/images/package-cards/images__destinations__hunza-custom.webp", description: "Mountain valleys" },
  Skardu: { image: "/images/custom-skardu.jpg", description: "Lakes and highlands" },
  Naran: { image: "/images/package-cards/images__destinations__naran.webp", description: "Alpine lakes" },
  Astore: { image: "/images/custom-astore.jpg", description: "Remote valley routes" },
  Kashmir: { image: "/images/package-cards/destination-kashmir-valley-planner.webp", description: "Forests and valleys" },
  Swat: { image: "/images/package-cards/destination-swat-valley-planner.webp", description: "Green mountain valleys" },
  "Malam Jabba": { image: "/images/custom-malam-jabba.jpg", description: "Ski resort and mountain views" },
  "Fairy Meadows": { image: "/images/package-cards/destination-fairy-meadows-planner.webp", description: "Alpine meadow journeys" },
  Shogran: { image: "/images/custom-shogran.jpg", description: "Meadows and mountain views" },
  "Nathia Gali": { image: "/images/custom-nathia-gali.png", description: "Forest-covered hills" },
  Murree: { image: "/images/package-cards/images__honeymoon__murree-tour.webp", description: "Hill-station escapes" },
};

const plannerInspirations = [
  { city: "Hunza", image: "/images/package-cards/hero-images__hunza.avif", description: "Terraced valleys beneath towering peaks." },
  { city: "Skardu", image: "/images/package-cards/hero-images__skurdu.webp", description: "Glacial lakes, wide skies, and mountain roads." },
  { city: "Naran", image: "/images/package-cards/hero-images__Naran.webp", description: "Alpine rivers and quiet lakeside mornings." },
  { city: "Kashmir", image: "/images/package-cards/hero-images__kashmir.webp", description: "Forest trails and green valley hideaways." },
  { city: "Swat", image: "/images/package-cards/hero-images__Sawat.webp", description: "A slower escape among cedar-covered hills." },
] as const;

function getCustomRouteValidationRoute(startingPointValue: string, cities: string[]) {
  const start = startingPointValue.trim() || "Islamabad";
  const cleanedCities = cities.map((city) => city.trim()).filter(Boolean);
  return [start, ...cleanedCities, start];
}

function isValidCustomRoute(startingPointValue: string, cities: string[]) {
  if (!cities || cities.length === 0) return true;
  const route = getCustomRouteValidationRoute(startingPointValue, cities);
  return validateRoute(route, ROUTE_GRAPH).length === 0;
}

function getPromotionForTour(tourId: string) {
  return Object.values(PROMOTIONS).find((promotion) => promotion.eligibleTourIds.includes(tourId));
}

function RouteItineraryPreview({ days, pricing }: { days?: RouteItineraryDay[]; pricing?: PackagePricing }) {
  if (!days?.length && !pricing) return null;

  return (
    <details className="mt-3 rounded-[14px] border border-stone-200 bg-stone-50 p-3">
      <summary className="cursor-pointer text-xs font-semibold uppercase tracking-[0.12em] text-stone-800">Day-by-day itinerary</summary>
      {days?.length ? <div className="mt-3 space-y-3 border-l border-[#fcc000] pl-3">
        {days.map((day) => (
          <div key={day.day}>
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8b6b00]">{day.day}</p>
            <p className="mt-1 text-sm font-semibold text-stone-900">{day.title}</p>
            <p className="mt-1 text-xs leading-5 text-stone-600">{day.description}</p>
          </div>
        ))}
      </div> : null}
      {pricing ? (
        <div className="mt-4 border-t border-stone-200 pt-3 text-xs text-stone-700">
          <p className="font-semibold text-stone-900">Listed package pricing</p>
          <p className="mt-1">With Islamabad stay: PKR {pricing.quadPerPerson.toLocaleString()} per person · PKR {pricing.coupleTotal.toLocaleString()} per couple</p>
          {pricing.withoutIslamabadStay ? <p className="mt-1">Without Islamabad stay: PKR {pricing.withoutIslamabadStay.quadPerPerson.toLocaleString()} per person · PKR {pricing.withoutIslamabadStay.coupleTotal.toLocaleString()} per couple</p> : null}
        </div>
      ) : null}
    </details>
  );
}

export function MakeMyTripForm() {
  const router = useRouter();
  const reduceMotion = useReducedMotion();
  const plannerFormRef = useRef<HTMLFormElement>(null);
  const [plannerStep, setPlannerStep] = useState(1);
  const [activePlannerDestination, setActivePlannerDestination] = useState<string>(plannerInspirations[0].city);
  const [stepError, setStepError] = useState("");
  const [plannerSourceMessage, setPlannerSourceMessage] = useState("");
  
  // Form state
  const [tripDate, setTripDate] = useState("");
  const [startingPoint, setStartingPoint] = useState("");
  const [otherStartingPoint, setOtherStartingPoint] = useState("");
  const [hideAutoIslamabad, setHideAutoIslamabad] = useState(false);
  const [routeId, setRouteId] = useState("");
  const [selectedCities, setSelectedCities] = useState<string[]>([]); // For individual city selection
  const [selectedPackageJeepRideIds, setSelectedPackageJeepRideIds] = useState<string[]>([]);
  const [customCityNights, setCustomCityNights] = useState<Record<string, number>>({});
  const [kashmirHotelStays, setKashmirHotelStays] = useState<CustomCityHotelStay[]>([]);
  const [shogranStayLocation, setShogranStayLocation] = useState<ShogranStayLocation | null>(null);
  const [hotelCategory, setHotelCategory] = useState("standard"); // standard, deluxe, executive
  const [hotelId, setHotelId] = useState("");
  const [roomId, setRoomId] = useState("");
  const [singleCityHotelStays, setSingleCityHotelStays] = useState<Array<{ hotelId: string; roomId: string; nights: number }>>([]);
  const [multiCityHotels, setMultiCityHotels] = useState<Record<string, { hotelId: string; roomId: string }>>({});
  const [vehicleName, setVehicleName] = useState("");
  const [tourType, setTourType] = useState("private");
  const [travelMode, setTravelMode] = useState<"road" | "air">("road");
  const [itineraryPace, setItineraryPace] = useState<ItineraryPace>("balanced");
  const [numberOfRooms, setNumberOfRooms] = useState(0);
  const [adults, setAdults] = useState(0);
  const [kids, setKids] = useState(0);
  const [kidsAges, setKidsAges] = useState<string[]>([]);
  const computedJeepCount = adults + kids > 0 ? Math.ceil((adults + kids) / 6) : 0;
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [selectedPreplannedTrip, setSelectedPreplannedTrip] = useState("");
  const [preplannedRoute, setPreplannedRoute] = useState<Route | null>(null);
  const [showLuxuryDropdown, setShowLuxuryDropdown] = useState(false);
  const [selectedLuxuryPackage, setSelectedLuxuryPackage] = useState<string | null>(null);
  const [showHoneymoonDropdown, setShowHoneymoonDropdown] = useState(false);
  const [selectedHoneymoonTour, setSelectedHoneymoonTour] = useState<string | null>(null);

  // Luxury planning packages mapping
  const luxuryPackages: Record<string, { label: string; routeSlug: string; cities: string[] }> = {
    "skardu-deosai": { label: "5 Days Skardu & Deosai", routeSlug: "skardu-shigar-shangrila", cities: ["Skardu"] },
    "hunza-skardu": { label: "8 Day Hunza & Skardu", routeSlug: "naran-hunza-skardu-deosai", cities: ["Hunza", "Skardu"] },
  };

  // UI state
  const [quotation, setQuotation] = useState<QuotationBreakdown | null>(null);
  const [quoteError, setQuoteError] = useState("");
  const [roadRouteResult, setRoadRouteResult] = useState<{
    itineraryKey: string;
    route: RoadRouteEstimate | null;
    error: string;
  } | null>(null);
  const [attractionRouteResult, setAttractionRouteResult] = useState<{
    itineraryKey: string;
    routeLegs: ItineraryAttractionRouteLeg[];
    error: string;
  } | null>(null);
  const [promoInput, setPromoInput] = useState("");
  const [promoCode, setPromoCode] = useState("");
  const [promoValidation, setPromoValidation] = useState<PromotionSummary | null>(null);
  const [promoError, setPromoError] = useState("");
  const [isApplyingPromo, setIsApplyingPromo] = useState(false);
  const promoQuoteRequestRef = useRef(0);
  const customQuoteRequestRef = useRef(0);
  const customQuoteTimeoutRef = useRef<number | null>(null);
  const customQuoteAbortRef = useRef<AbortController | null>(null);
  const roadRouteRequestRef = useRef(0);
  const attractionRouteRequestRef = useRef(0);
  const [availableHotels, setAvailableHotels] = useState<Hotel[]>([]);
  const [availableRooms, setAvailableRooms] = useState<any[]>([]);
  const [availableVehicles, setAvailableVehicles] = useState<Array<{ name: string; price: number }>>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [mandatoryJeepCost, setMandatoryJeepCost] = useState(0);
  const [showCelebration, setShowCelebration] = useState(false);
  const [isInvalidCombination, setIsInvalidCombination] = useState(false);
  const [offRouteChargePKR, setOffRouteChargePKR] = useState(0);
  const previousQuotationRef = useRef<QuotationBreakdown | null>(null);
  const luxuryDropdownRef = useRef<HTMLDivElement | null>(null);
  const honeymoonDropdownRef = useRef<HTMLDivElement | null>(null);

  // Close luxury dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (luxuryDropdownRef.current && !luxuryDropdownRef.current.contains(event.target as Node)) {
        setShowLuxuryDropdown(false);
      }
      if (honeymoonDropdownRef.current && !honeymoonDropdownRef.current.contains(event.target as Node)) {
        setShowHoneymoonDropdown(false);
      }
    };
    if (showLuxuryDropdown || showHoneymoonDropdown) {
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [showLuxuryDropdown, showHoneymoonDropdown]);

  // Handle luxury package selection
  const handleLuxuryPackageSelect = (packageKey: string) => {
    const packageData = luxuryPackages[packageKey];
    if (!packageData) return;

    // Clear other packages when luxury is selected
    setSelectedHoneymoonTour(null);
    setSelectedPreplannedTrip("");
    
    setSelectedLuxuryPackage(packageKey);
    setShowLuxuryDropdown(false);
    
    // Select the route
    const matchedRoute = routes.find((r) => r.slug === packageData.routeSlug);
    if (matchedRoute) {
      const cities = withRequiredCustomDestinations(packageData.cities);
      // Automatically set travel mode to "By Air"
      setTravelMode("air");

      // Auto-select Prado as vehicle
      setVehicleName("Prado");

      // Set hotel category to executive
      setHotelCategory("executive");

      // Set default trip date if not already set (use today's date or next week)
      if (!tripDate) {
        const defaultDate = new Date();
        defaultDate.setDate(defaultDate.getDate() + 7);
        setTripDate(defaultDate.toISOString().split('T')[0]);
      }

      // For luxury packages we treat the form as a custom-city selection so
      // the UI shows per-city executive hotel lists and we can set exact days.
      // Clear any routeId so isCustomCitySelection() becomes true.
      setRouteId("");

      // Use package cities (e.g., ["Skardu"] or ["Hunza","Skardu"]).
      setSelectedCities(cities);
      setShogranStayLocation(null);

      // Set total days based on package and distribute nights across cities.
      const packageDays = packageKey === "skardu-deosai" ? 5 : packageKey === "hunza-skardu" ? 8 : matchedRoute.duration;
      const totalNights = Math.max(1, packageDays - 1);
      const base = Math.floor(totalNights / cities.length);
      let rem = totalNights % cities.length;
      const nightsPerCity: Record<string, number> = {};
      for (const city of cities) {
        const nightsForCity = Math.max(
          getMinimumCustomCityNights(city, cities),
          base + (rem > 0 ? 1 : 0),
        );
        rem = Math.max(0, rem - 1);
        nightsPerCity[city] = nightsForCity;
      }
      setCustomCityNights(nightsPerCity);

      // Auto-initialize multi-city hotels with executive category for each package city
      const defaults: Record<string, { hotelId: string; roomId: string }> = {};
      for (const city of cities) {
        const hotelsForCity = getHotelsByCity(city).filter((h) => h.rooms?.some((r) => /executive/i.test(r.name)));
        if (hotelsForCity.length > 0) {
          const defaultHotelId = selectHotelByCategory(hotelsForCity, "executive");
          const selectedHotel = hotelsForCity.find((h) => h.id === defaultHotelId);
          const defaultRoom = selectedHotel ? selectRoomByCategory(selectedHotel.rooms.filter((r) => /executive/i.test(r.name)), "executive") : "";
          defaults[city] = { hotelId: defaultHotelId, roomId: defaultRoom };
        }
      }
      setMultiCityHotels(defaults);

      // Clear error message
      setSubmitError("");
    }
  };

  // Handle honeymoon tour selection from featured tours
  const handleHoneymoonTourSelect = (tourSlug: string) => {
    const routeSlug = PREPLANNED_TRIP_MAP[tourSlug];
    const matchedRoute = routes.find((r) => r.slug === routeSlug);
    if (matchedRoute) {
      // Clear other packages when honeymoon is selected
      setSelectedLuxuryPackage(null);
      setSelectedPreplannedTrip("");
      
      setSelectedHoneymoonTour(tourSlug);
      setShowHoneymoonDropdown(false);
      setRouteId(matchedRoute.id);
      // For package routes we want the package flow (routeId present, no individual cities selected)
      setSelectedCities([]);
      setShogranStayLocation(null);
      setHotelCategory("standard");
      setVehicleName("");
      setMultiCityHotels({});
      // User can now select travel mode, vehicle, hotel, etc.
    }
  };

  // Handle preplanned trip selection
  useEffect(() => {
    if (selectedPreplannedTrip) {
      const routeSlug = PREPLANNED_TRIP_MAP[selectedPreplannedTrip];
      const matchedRoute = routes.find((r) => r.slug === routeSlug);
      if (matchedRoute) {
        // Clear other packages when preplanned is selected
        setSelectedLuxuryPackage(null);
        setSelectedHoneymoonTour(null);
        
        setPreplannedRoute(matchedRoute);
        setRouteId(matchedRoute.id);
        setTourType("private"); // Lock to private tours
        setHideAutoIslamabad(false); // Reset Islamabad toggle
        
        // For multi-city routes, cities are defined in multiCityConfig
        // For single-city routes, use the route's city
        // Use package flow: clear selectedCities so hotel selection uses route-based options
        setSelectedCities([]);
        setShogranStayLocation(null);
        setCustomCityNights({}); // Clear custom nights - they'll be set by hotel selection
        
        // Clear hotel selections - they'll be auto-populated when route loads
        setHotelId("");
        setRoomId("");
        setMultiCityHotels({});
        setVehicleName("");
      }
    } else {
      setPreplannedRoute(null);
      setRouteId("");
      setSelectedCities([]);
      setShogranStayLocation(null);
      setCustomCityNights({});
    }
  }, [selectedPreplannedTrip]);

  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const destinationSlug = query.get("destination");
    const inspiration = query.get("inspiration");
    if (!inspiration) return;

    const selectedCity = sortedCitiesWithHotels.find(
      (city) => city.toLowerCase().replace(/\s+/g, "-") === destinationSlug?.toLowerCase(),
    );

    if (selectedCity) {
      setSelectedCities(withRequiredCustomDestinations(
        selectedCity === "Malam Jabba" ? ["Swat"] : [selectedCity],
      ));
      setShogranStayLocation(null);
      setPlannerSourceMessage(`${inspiration} selected as your route inspiration. Confirm your dates and trip details below.`);
      return;
    }

    setPlannerSourceMessage(`${inspiration} selected as your route inspiration. Choose a supported destination below to continue.`);
  }, []);

  // Smart room selection based on price tier (not exact name matching)
  const selectRoomByCategory = (rooms: any[], category: string): string => {
    if (!rooms || rooms.length === 0) return "";

    // Calculate price for each room for comparison
    const roomsWithPrice = rooms.map((room: any) => ({
      name: room.name,
      price:
        room.price ||
        room.peak ||
        room.high ||
        (Array.isArray(room.high) ? room.high[0] : 0) ||
        room.double ||
        room.low ||
        (Array.isArray(room.low) ? room.low[0] : 0) ||
        0,
    }));

    // Sort by price
    roomsWithPrice.sort((a, b) => a.price - b.price);

    // Select based on category
    if (category === "standard") {
      // Cheapest room
      return roomsWithPrice[0]?.name || "";
    } else if (category === "deluxe") {
      // Middle room
      const midIndex = Math.floor(roomsWithPrice.length / 2);
      return roomsWithPrice[midIndex]?.name || "";
    } else if (category === "executive") {
      // Most expensive room
      return roomsWithPrice[roomsWithPrice.length - 1]?.name || "";
    }

    return roomsWithPrice[0]?.name || "";
  };

  // Get first hotel for the city (simplified auto-select)
  const getDefaultHotel = (hotels: Hotel[]): string => {
    return hotels.length > 0 ? hotels[0].id : "";
  };

  // Filter hotels to show only those with rooms matching the selected category
  const filterHotelsByCategory = (hotels: Hotel[], category: string): Hotel[] => {
    const categoryLower = category.toLowerCase();
    return hotels.filter((hotel) =>
      hotel.rooms.some((room) => room.name.toLowerCase().includes(categoryLower))
    );
  };

  // Filter rooms to show only those matching the selected category
  const filterRoomsByCategory = (rooms: any[], category: string): any[] => {
    const categoryLower = category.toLowerCase();
    return rooms.filter((room) => room.name.toLowerCase().includes(categoryLower));
  };

  // Get cheapest hotel for a category
  const selectHotelByCategory = (hotels: Hotel[], category: string): string => {
    if (!hotels || hotels.length === 0) return "";

    const hotelsWithPrice = hotels.map((hotel) => {
      // Get first room's cheapest price
      const firstRoom = hotel.rooms[0];
      let price = 0;
      if (firstRoom) {
        price =
          firstRoom.price ||
          firstRoom.peak ||
          firstRoom.high ||
          (Array.isArray(firstRoom.high) ? firstRoom.high[0] : 0) ||
          firstRoom.double ||
          firstRoom.low ||
          (Array.isArray(firstRoom.low) ? firstRoom.low[0] : 0) ||
          0;
      }
      return { id: hotel.id, price };
    });

    // Sort by price
    hotelsWithPrice.sort((a, b) => a.price - b.price);

    if (category === "standard") {
      // Cheapest hotel
      return hotelsWithPrice[0]?.id || "";
    } else if (category === "deluxe") {
      // Middle-priced hotel
      const midIndex = Math.floor(hotelsWithPrice.length / 2);
      return hotelsWithPrice[midIndex]?.id || "";
    } else if (category === "executive") {
      // Most expensive hotel
      return hotelsWithPrice[hotelsWithPrice.length - 1]?.id || "";
    }

    return hotelsWithPrice[0]?.id || "";
  };

  // Calculate rooms needed (max 4 people per room)
  const calculateRoomsNeeded = (guestCount: number): number => {
    return Math.ceil(guestCount / 4);
  };

  const formatRoomOptionLabel = (room: any): string => {
    const price =
      room.price ??
      room.peak ??
      (Array.isArray(room.high) ? room.high[0] : room.high) ??
      (Array.isArray(room.low) ? room.low[0] : room.low) ??
      room.double ??
      room.triple ??
      room.quad;

    if (typeof price === "number" && !Number.isNaN(price) && price > 0) {
      return `${room.name} - PKR ${price.toLocaleString()} / night`;
    }

    return room.name;
  };

  const getActualStartingPoint = (): string => {
    return startingPoint === "Other" ? otherStartingPoint.trim() : startingPoint;
  };

  // Check if Islamabad hotel is mandatory
  const isIslamabadHotelMandatory = (): boolean => {
    if (!isMultiCityTour()) return false;
    if (travelMode === "air") return false;
    const config = multiCityConfig[routeId as keyof typeof multiCityConfig];
    if (!config || !config.cities.includes("Islamabad")) return false;
    const startingPointLower = getActualStartingPoint().toLowerCase().trim();
    return (
      startingPointLower !== "islamabad" &&
      startingPointLower !== "lahore" &&
      startingPointLower !== "rawalpindi"
    );
  };

  // Multi-city itinerary configuration
  const multiCityConfig: Record<string, { cities: string[]; nights: number[] }> = {
    "skardu-hunza-8days": {
      cities: ["Skardu"],
      nights: [7],
    },
    "skardu-basho-6days": {
      cities: ["Skardu"],
      nights: [5],
    },
    "naran-hunza-skardu-deosai-12days": {
      cities: ["Islamabad", "Skardu", "Hunza", "Naran"],
      nights: [0, 3, 2, 1], // Islamabad is for optional pre-tour stay
    },
    "skardu-shigar-shangrila-10days": {
      cities: ["Islamabad", "Chilas", "Skardu", "Naran"],
      nights: [2, 1, 4, 1], // Karachi members: ISB stay + tour nights
    },
    "naran-hunza-naltar-10days": {
      cities: ["Islamabad", "Chilas", "Hunza", "Naran"],
      nights: [2, 1, 3, 1], // Karachi members: ISB stay + tour nights
    },
    "kashmir-taobat-9days": {
      cities: ["Islamabad", "Sharda", "Taobat", "Arangkel", "Keran"],
      nights: [2, 1, 1, 1, 1], // Karachi flow: 2 ISB nights + Sharda/Taobat/Arangkel/Keran
    },
  };

  // Route-specific hotel curation for location-accurate group tours.
  const routeCityHotelPreferences: Record<string, Record<string, string[]>> = {
    "kashmir-taobat-9days": {
      Islamabad: ["hotel-index-islamabad", "hotel-redline-islamabad", "grand-hotel-islamabad"],
      Sharda: ["sharda-lodge-kashmir"],
      Taobat: ["corner-view-cottage-taobat", "shangrila-taobat"],
      Arangkel: ["corner-cottage-arangkel", "arangkel-wanderlust-resort", "arangkel-wanderlust-resort-second"],
      Keran: ["ibex-cottage-keran", "keran-resort-kashmir", "timber-resort-keran"],
    },
  };

  const getHotelsForRouteCity = (selectedRouteId: string, city: string): Hotel[] => {
    const baseCity = city.includes("(") ? city.split("(")[0].trim() : city;
    const baseHotels = getHotelsByCity(baseCity);
    const preferredIds = routeCityHotelPreferences[selectedRouteId]?.[baseCity];

    if (!preferredIds || preferredIds.length === 0) {
      return baseHotels;
    }

    const preferred = baseHotels.filter((hotel) => preferredIds.includes(hotel.id));
    return preferred.length > 0 ? preferred : baseHotels;
  };

  const ensureSeasonalRoadStopsInMultiCityData = (
    hotels: Record<string, { hotelId: string; roomId: string }>,
    nights: Record<string, number> | undefined,
    cities: string[],
  ) => {
    const stopoverCities = getCustomRoadStopoverCities(selectedCities, travelMode as "road" | "air", selectedTripMonth);
    const nextNights = { ...(nights || {}) };
    const nextHotels = Object.fromEntries(
      Object.entries(hotels).filter(([city]) => (nextNights[city] ?? 0) > 0),
    );
    if (stopoverCities.length === 0) {
      return { multiCityHotels: nextHotels, multiCityNights: nextNights, customCities: cities };
    }

    const nextCities = [...cities];

    for (const stopoverCity of stopoverCities) {
      const baseCity = stopoverCity.includes("(") ? stopoverCity.split("(")[0].trim() : stopoverCity;
      if (!nextHotels[stopoverCity]) {
        let stopoverHotels = getHotelsByCity(baseCity);
        if (selectedLuxuryPackage) {
          stopoverHotels = stopoverHotels.filter((hotel) => hotel.rooms?.some((room) => /executive/i.test(room.name)));
        }
        const hotelId = selectHotelByCategory(stopoverHotels, hotelCategory) || stopoverHotels[0]?.id || "";
        const hotel = stopoverHotels.find((item) => item.id === hotelId);
        nextHotels[stopoverCity] = {
          hotelId,
          roomId: hotel ? selectRoomByCategory(hotel.rooms, hotelCategory) : "",
        };
      }
      if ((nextNights[stopoverCity] ?? 0) < 1) nextNights[stopoverCity] = 1;
      if (!nextCities.includes(stopoverCity)) nextCities.push(stopoverCity);
    }

    return { multiCityHotels: nextHotels, multiCityNights: nextNights, customCities: nextCities };
  };

  const isMultiCityTour = (): boolean => {
    return multiCityConfig[routeId] !== undefined;
  };

  const getVisibleMultiCityConfig = (selectedRouteId: string) => {
    const config = multiCityConfig[selectedRouteId as keyof typeof multiCityConfig];
    if (!config) return null;

    const seasonalStays = getSeasonalSkarduStays(
      config.cities.map((city, index) => ({ city, nights: config.nights[index] })),
      travelMode as "road" | "air",
      selectedTripMonth,
    );
    const visibleStays = seasonalStays.filter(
      (stay) => stay.city !== "Islamabad" || (travelMode !== "air" && isIslamabadHotelMandatory()),
    );

    return {
      cities: visibleStays.map((stay) => stay.city),
      nights: visibleStays.map((stay) => stay.nights),
    };
  };

  // Initialize multi-city hotels with defaults
  const initializeMultiCityHotels = (route: Route) => {
    const config = getVisibleMultiCityConfig(route.id);
    if (config) {
      const defaults: Record<string, { hotelId: string; roomId: string }> = {};
      for (const city of config.cities) {
        let hotelsForCity = getHotelsForRouteCity(route.id, city);
        // Filter by selected category
        hotelsForCity = filterHotelsByCategory(hotelsForCity, hotelCategory);
        if (hotelsForCity.length > 0) {
          // Use category-based hotel selection
          const defaultHotelId = selectHotelByCategory(hotelsForCity, hotelCategory);
          const selectedHotel = hotelsForCity.find((h) => h.id === defaultHotelId);
          const defaultRoom = selectedHotel
            ? selectRoomByCategory(selectedHotel.rooms, hotelCategory)
            : "";

          defaults[city] = {
            hotelId: defaultHotelId,
            roomId: defaultRoom,
          };
        }
      }
      setMultiCityHotels(defaults);
    }
  };

  // Vehicle capacity mapping
  const vehicleCapacity: { [key: string]: { min: number; max: number; seats: number } } = {
    "Toyota Corolla": { min: 1, max: 4, seats: 4 },
    "Honda BRV": { min: 1, max: 6, seats: 6 },
    "Prado": { min: 1, max: 7, seats: 7 },
    "Grand Cabin Petrol": { min: 1, max: 13, seats: 13 },
    "Grand Cabin Diesel": { min: 1, max: 13, seats: 13 },
    "Coaster 4C": { min: 1, max: 35, seats: 35 },
    "Coaster 5C": { min: 1, max: 50, seats: 50 },
  };

  // Check if a vehicle is suitable for the number of guests
  const isVehicleSuitable = (vehicleName: string, totalGuests: number): boolean => {
    const capacity = vehicleCapacity[vehicleName];
    if (!capacity) return true; // Allow if not in mapping
    return totalGuests <= capacity.max;
  };

  // Get vehicle capacity info
  const getVehicleCapacityInfo = (vehicleName: string): string | null => {
    const capacity = vehicleCapacity[vehicleName];
    if (!capacity) return null;
    return `${capacity.seats} seats`;
  };

  const totalGuests = adults + kids;
  const roomCapacityError = getRoomOccupancyError(totalGuests, numberOfRooms);

  // Check if user is using custom city selection instead of a package route
  const isCustomCitySelection = (): boolean => {
    return selectedCities.length > 0 && !routeId;
  };

  const selectedTripMonth = tripDate ? Number(tripDate.slice(5, 7)) : 5;
  const isFixedPackageSelection = Boolean(selectedLuxuryPackage || selectedHoneymoonTour || selectedPreplannedTrip);
  const seasonalRoadStopoverCities = useMemo(() => {
    if (!isCustomCitySelection() || isFixedPackageSelection) return [];
    return getCustomRoadStopoverCities(selectedCities, travelMode as "road" | "air", selectedTripMonth);
  }, [selectedCities, routeId, isFixedPackageSelection, travelMode, selectedTripMonth]);
  const usesSeasonalRoadStopovers = seasonalRoadStopoverCities.length > 0;
  const seasonalRoadStopoverDescription = isNaranStopoverSeason(selectedTripMonth)
    ? "By road, stay in Naran on the way out and return from June through October."
    : "By road, stay in Chilas on the way out and Besham on the return from November through May.";

  // Check if user is using a package route
  const isPackageRoute = (): boolean => {
    return !!routeId && selectedCities.length === 0;
  };

  const selectedRoute = useMemo(() => (routeId ? routes.find((route) => route.id === routeId) : undefined), [routeId]);
  const isSkarduPackage = Boolean(
    selectedRoute &&
    (selectedRoute.city === "Skardu" || multiCityConfig[routeId]?.cities.includes("Skardu")),
  );
  const tourStartingPoint = travelMode === "air" ? "Skardu Airport" : getActualStartingPoint();
  const skarduRoutePlanDescription = travelMode === "air"
    ? "By air, the tour starts at Skardu Airport. Naran, Chilas, and Besham stopover stays are not included."
    : !isSkarduPackage
      ? ""
      : isNaranStopoverSeason(selectedTripMonth)
      ? "By road, stay in Naran on the way out and return from June through October."
      : "By road, stay in Chilas on the way out and Besham on the return from November through May.";
  const singleCityNightCount = Math.max(1, (selectedRoute?.duration || 1) - 1);
  const supportsMultipleHotelsInSingleCity = Boolean(
    selectedRoute && !isMultiCityTour() && !isCustomCitySelection() && singleCityNightCount > 2
  );
  // Check if this is truly a single non-CHILLAS-group city (Hunza/Skardu/etc auto-inject Chilas, making it multi-city)
  const isSingleCustomCity = isCustomCitySelection() && selectedCities.length === 1 && !usesSeasonalRoadStopovers;
  const startingPointLower = getActualStartingPoint().toLowerCase().trim();
  const autoAddsIslamabad =
    isCustomCitySelection() &&
    travelMode !== "air" &&
    startingPointLower !== "islamabad" &&
    startingPointLower !== "lahore" &&
    startingPointLower !== "rawalpindi" &&
    startingPointLower !== "" &&
    !hideAutoIslamabad &&
    !selectedCities.includes("Islamabad");
  const customCityEffectiveCount = selectedCities.length + (autoAddsIslamabad ? 1 : 0);
  const customSingleCityNightCount = selectedCities.length === 1 && !usesSeasonalRoadStopovers
    ? Math.max(
      getMinimumCustomCityNights(selectedCities[0], selectedCities),
      customCityNights[selectedCities[0]] ?? getMinimumCustomCityNights(selectedCities[0], selectedCities),
    )
    : 0;
  const supportsMultipleHotelsInCustomSingleCity = Boolean(
    isCustomCitySelection() &&
    selectedCities[0] !== "Kashmir" &&
    customCityEffectiveCount === 1 &&
    !usesSeasonalRoadStopovers &&
    customSingleCityNightCount > 2
  );

  const vehicleOptions = routeId
    ? availableVehicles
    : isCustomCitySelection()
    ? CUSTOM_AVAILABLE_VEHICLES
    : [];

  const refreshPromoQuotation = (quotationInput: QuotationInput, requestId: number) => {
    setQuotation(null);
    setQuoteError("");
    setPromoValidation(null);
    void fetch("/api/quote/calc", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...quotationInput, promoCode }),
    })
      .then(async (response) => ({ response, data: await response.json() }))
      .then(({ response, data }) => {
        if (promoQuoteRequestRef.current !== requestId) return;
        if (!response.ok || !data.success || !data.quotation?.promotion) {
          setPromoError(data.error || "This promo code could not be applied to the current quote.");
          if (quotationInput.travelMode === "air") {
            setQuoteError(data.error || "Unable to calculate the By Air road route. Please try again.");
          }
          setPromoCode("");
          setPromoValidation(null);
          return;
        }
        setPromoValidation(data.quotation.promotion as PromotionSummary);
        setQuotation(data.quotation as QuotationBreakdown);
        setPromoError("");
      })
      .catch(() => {
        if (promoQuoteRequestRef.current !== requestId) return;
        setPromoError("Unable to refresh the discounted quote. Please try again.");
        if (quotationInput.travelMode === "air") {
          setQuoteError("Unable to calculate the By Air road route. Please try again.");
        }
        setPromoCode("");
        setPromoValidation(null);
      });
  };

  const refreshCustomQuotation = (quotationInput: QuotationInput, requestId: number) => {
    setQuotation(null);
    setQuoteError("");
    if (customQuoteTimeoutRef.current !== null) {
      window.clearTimeout(customQuoteTimeoutRef.current);
    }
    customQuoteAbortRef.current?.abort();

    customQuoteTimeoutRef.current = window.setTimeout(() => {
      const controller = new AbortController();
      customQuoteAbortRef.current = controller;
      void fetch("/api/quote/calc", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(quotationInput),
        signal: controller.signal,
      })
        .then(async (response) => ({
          response,
          body: await response.json() as { success?: boolean; quotation?: QuotationBreakdown; error?: string },
        }))
        .then(({ response, body }) => {
          if (customQuoteRequestRef.current !== requestId) return;
          if (!response.ok || !body.success || !body.quotation) {
            console.error("Custom itinerary quotation failed:", body.error || response.status);
            if (quotationInput.travelMode === "air") {
              setQuoteError(body.error || "Unable to calculate the By Air road route. Please try again.");
              return;
            }
            setQuotation(calculateQuotation(quotationInput));
            return;
          }
          setQuotation(body.quotation);
          setQuoteError("");
        })
        .catch((error: unknown) => {
          if (controller.signal.aborted || customQuoteRequestRef.current !== requestId) return;
          console.error("Custom itinerary quotation request failed:", error);
          if (quotationInput.travelMode === "air") {
            setQuoteError("Unable to calculate the By Air road route. Please try again.");
            return;
          }
          setQuotation(calculateQuotation(quotationInput));
        });
    }, 300);
  };

  const refreshQuotationForMode = (quotationInput: QuotationInput, requestId: number) => {
    if (quotationInput.travelMode === "air") {
      refreshCustomQuotation(quotationInput, requestId);
      return;
    }

    setQuoteError("");
    setQuotation(calculateQuotation(quotationInput));
  };

  const shouldAutoIncludeIslamabad = (): boolean => {
    if (!isCustomCitySelection()) return false;
    if (travelMode === "air") return false;

    const startingPointLower = getActualStartingPoint().toLowerCase().trim();
    const needsIslamabad =
      startingPointLower !== "islamabad" &&
      startingPointLower !== "lahore" &&
      startingPointLower !== "rawalpindi" &&
      startingPointLower !== "";

    return needsIslamabad && !hideAutoIslamabad;
  };

  const effectiveSelectedCities = useMemo(() => {
    let base = excludeConflictingRoadStopovers(selectedCities);

    if (shouldAutoIncludeIslamabad() && !base.includes("Islamabad")) {
      base = [...base, "Islamabad"];
    }

    if (seasonalRoadStopoverCities.length === 0) return base;

    const islamabadStays = base.filter((city) => city === "Islamabad");
    const selectedDestinations = base.filter((city) => city !== "Islamabad");
    const outboundStops = seasonalRoadStopoverCities.filter(
      (city) => city === "Chilas (Arrival)" || city === "Naran (Outbound)",
    );
    const returnStops = seasonalRoadStopoverCities.filter(
      (city) => city !== "Chilas (Arrival)" && city !== "Naran (Outbound)",
    );
    return [...islamabadStays, ...outboundStops, ...selectedDestinations, ...returnStops];
  }, [selectedCities, startingPoint, otherStartingPoint, routeId, hideAutoIslamabad, travelMode, seasonalRoadStopoverCities]);

  const effectiveCustomCityNights = useMemo(() => {
    const next = { ...customCityNights };
    for (const city of selectedCities) {
      if (next[city] === undefined) next[city] = getMinimumCustomCityNights(city, selectedCities);
    }

    if (shouldAutoIncludeIslamabad() && !next["Islamabad"]) {
      next["Islamabad"] = 2;
    }

    for (const stopoverCity of seasonalRoadStopoverCities) {
      if (!next[stopoverCity]) next[stopoverCity] = 1;
    }

    return next;
  }, [customCityNights, selectedCities, startingPoint, otherStartingPoint, routeId, hideAutoIslamabad, travelMode, seasonalRoadStopoverCities]);

  const customHotelStayCities = useMemo(
    () => getCitiesWithOvernightStays(effectiveSelectedCities, effectiveCustomCityNights)
      .filter((city) => city !== "Kashmir"),
    [effectiveSelectedCities, effectiveCustomCityNights],
  );
  const usesKashmirCustomStays = isCustomCitySelection() && selectedCities.includes("Kashmir");
  const requiredKashmirNights = usesKashmirCustomStays
    ? effectiveCustomCityNights.Kashmir ?? getMinimumCustomCityNights("Kashmir")
    : 0;
  const kashmirHotelStaysForPlanner = useMemo(() => {
    if (!usesKashmirCustomStays) return [];

    const month = tripDate ? Number(tripDate.slice(5, 7)) : 5;
    return Array.from({ length: requiredKashmirNights }, (_, index) => {
      const allowedLocations = getKashmirStayLocations(index + 1, month);
      const previousStay = kashmirHotelStays[index];
      const previousLocation = previousStay && allowedLocations.includes(previousStay.location)
        ? previousStay.location
        : undefined;
      const location = previousLocation && getKashmirHotelsForLocation(
        previousLocation,
        hotelCategory,
        Boolean(selectedLuxuryPackage),
      ).length > 0
        ? previousLocation
        : allowedLocations.find((option) => getKashmirHotelsForLocation(
            option,
            hotelCategory,
            Boolean(selectedLuxuryPackage),
          ).length > 0)
          ?? allowedLocations[0]
          ?? "Keran";
      return makeKashmirHotelStay(location, previousStay, hotelCategory, Boolean(selectedLuxuryPackage));
    });
  }, [
    usesKashmirCustomStays,
    requiredKashmirNights,
    tripDate,
    kashmirHotelStays,
    hotelCategory,
    selectedLuxuryPackage,
  ]);
  const kashmirHotelStaysComplete = !usesKashmirCustomStays || (
    kashmirHotelStaysForPlanner.length === requiredKashmirNights &&
    kashmirHotelStaysForPlanner.every((stay, index) =>
      stay.city === "Kashmir" &&
      stay.nights === 1 &&
      getKashmirStayLocations(index + 1, selectedTripMonth).includes(stay.location) &&
      getHotelsByCity(stay.location).some((hotel) =>
        hotel.id === stay.hotelId &&
        hotel.rooms.some((room) => room.name === stay.roomId)
      )
    )
  );
  const getCustomHotelCity = (city: string) =>
    getCustomCityHotelLocation(city, effectiveSelectedCities, shogranStayLocation ?? undefined);

  const effectiveMultiCityHotels = useMemo(() => {
    let next = { ...multiCityHotels };

    if (isMultiCityTour()) {
      const visibleCities = getVisibleMultiCityConfig(routeId)?.cities ?? [];
      for (const city of visibleCities) {
        if (next[city]?.hotelId && next[city]?.roomId) continue;

        let hotelsForCity = filterHotelsByCategory(getHotelsForRouteCity(routeId, city), hotelCategory);
        if (selectedLuxuryPackage) {
          hotelsForCity = hotelsForCity.filter((hotel) => hotel.rooms?.some((room) => /executive/i.test(room.name)));
        }
        const hotelId = selectHotelByCategory(hotelsForCity, hotelCategory) || hotelsForCity[0]?.id || "";
        const hotel = hotelsForCity.find((item) => item.id === hotelId);
        next[city] = {
          hotelId,
          roomId: hotel ? selectRoomByCategory(hotel.rooms, hotelCategory) : "",
        };
      }
    }

    // Ensure Islamabad default when needed
    if (shouldAutoIncludeIslamabad() && !next["Islamabad"]) {
      let hotelsForIsb = getHotelsByCity("Islamabad");
      if (selectedLuxuryPackage) {
        hotelsForIsb = hotelsForIsb.filter((h) => h.rooms?.some((r) => /executive/i.test(r.name)));
      }
      const defaultHotelId = selectHotelByCategory(hotelsForIsb, hotelCategory);
      const selectedHotel = hotelsForIsb.find((h) => h.id === defaultHotelId);
      const defaultRoom = selectedHotel ? selectRoomByCategory(selectedHotel.rooms, hotelCategory) : "";
      next["Islamabad"] = { hotelId: defaultHotelId, roomId: defaultRoom };
    }

    for (const stopoverCity of seasonalRoadStopoverCities) {
      if (next[stopoverCity]?.hotelId && next[stopoverCity]?.roomId) continue;

      const baseCity = stopoverCity.includes("(") ? stopoverCity.split("(")[0].trim() : stopoverCity;
      let stopoverHotels = getHotelsByCity(baseCity);
      if (selectedLuxuryPackage) {
        stopoverHotels = stopoverHotels.filter((hotel) => hotel.rooms?.some((room) => /executive/i.test(room.name)));
      }
      const defaultHotelId = selectHotelByCategory(stopoverHotels, hotelCategory) || stopoverHotels[0]?.id || "";
      const selectedHotel = stopoverHotels.find((hotel) => hotel.id === defaultHotelId);
      next[stopoverCity] = {
        hotelId: defaultHotelId,
        roomId: selectedHotel ? selectRoomByCategory(selectedHotel.rooms, hotelCategory) : "",
      };
    }

    return next;
  }, [multiCityHotels, hotelCategory, startingPoint, otherStartingPoint, routeId, hideAutoIslamabad, travelMode, seasonalRoadStopoverCities, selectedLuxuryPackage]);

  const selectedAirDestinations = useMemo(() => {
    if (isCustomCitySelection()) return effectiveSelectedCities;
    if (selectedRoute) {
      const configuredDestinations = getVisibleMultiCityConfig(routeId)?.cities ?? [selectedRoute.city];
      const namedDestinations = AIR_DESTINATIONS.filter((city) =>
        selectedRoute.name.toLocaleLowerCase("en").includes(city.toLocaleLowerCase("en")),
      );
      return [...new Set([...configuredDestinations, ...namedDestinations])];
    }
    return selectedCities;
  }, [effectiveSelectedCities, routeId, selectedCities, selectedRoute, travelMode, tripDate]);
  const packageJeepDestinations = useMemo(
    () => travelMode === "air"
      ? selectedAirDestinations
      : isCustomCitySelection()
        ? effectiveSelectedCities
        : selectedRoute
          ? getVisibleMultiCityConfig(routeId)?.cities ?? [selectedRoute.city]
          : [],
    [effectiveSelectedCities, routeId, selectedAirDestinations, selectedCities, selectedRoute, travelMode, tripDate],
  );
  const availablePackageJeepRides = useMemo(
    () => getPackageJeepRideOptions(packageJeepDestinations, travelMode, selectedTripMonth),
    [packageJeepDestinations, selectedTripMonth, travelMode],
  );
  const selectedPackageJeepRides = useMemo(
    () => availablePackageJeepRides.filter((ride) => selectedPackageJeepRideIds.includes(ride.id)),
    [availablePackageJeepRides, selectedPackageJeepRideIds],
  );
  const selectedPackageJeepAddons = useMemo(
    () => selectedPackageJeepRides.map((ride) => ({
      id: ride.id,
      quantity: computedJeepCount,
    })),
    [computedJeepCount, selectedPackageJeepRides],
  );

  // Detect if a package (luxury / honeymoon / preplanned) is currently chosen
  const chosenPackage = useMemo<{ type: "luxury" | "honeymoon" | "preplanned"; key: string; label: string } | null>(() => {
    if (selectedLuxuryPackage) {
      const pkg = luxuryPackages[selectedLuxuryPackage];
      return { type: "luxury", key: selectedLuxuryPackage, label: pkg?.label ?? selectedLuxuryPackage };
    }
    if (selectedHoneymoonTour) {
      const card = orderedFeaturedTourCards.find((c) => c.slug === selectedHoneymoonTour);
      return { type: "honeymoon", key: selectedHoneymoonTour, label: card?.title ?? selectedHoneymoonTour };
    }
    if (selectedPreplannedTrip) {
      const card = orderedFeaturedTourCards.find((c) => c.slug === selectedPreplannedTrip);
      return { type: "preplanned", key: selectedPreplannedTrip, label: card?.title ?? selectedPreplannedTrip };
    }
    return null;
  }, [selectedLuxuryPackage, selectedHoneymoonTour, selectedPreplannedTrip]);

  const isPreplannedTripsLocked = Boolean(selectedLuxuryPackage || selectedHoneymoonTour);

  const availableTravelModes = ["road", "air"] as const;

  const initializeSingleCityHotelStays = (route: Route) => {
    let hotels = getHotelsByCity(route.city).filter(
      (hotel) => hotel.city !== "Islamabad" || isIslamabadHotelMandatory(),
    );
    if (selectedLuxuryPackage) {
      hotels = hotels.filter((h) => h.rooms?.some((r) => /executive/i.test(r.name)));
    }

    // Filter hotels by selected category
    hotels = filterHotelsByCategory(hotels, hotelCategory);

    setAvailableHotels(hotels);

    if (supportsMultipleHotelsInSingleCity) {
      const defaultHotelId = selectHotelByCategory(hotels, hotelCategory);
      const selectedHotel = hotels.find((hotel) => hotel.id === defaultHotelId);
      const defaultRoom = selectedHotel ? selectRoomByCategory(selectedHotel.rooms, hotelCategory) : "";

      setSingleCityHotelStays((currentStays) =>
        currentStays.length > 0
          ? currentStays
          : [
              {
                hotelId: defaultHotelId,
                roomId: defaultRoom,
                nights: singleCityNightCount,
              },
            ]
      );
      setHotelId("");
      setRoomId("");
    } else {
      setSingleCityHotelStays([]);
      const defaultHotelId = selectHotelByCategory(hotels, hotelCategory);
      setHotelId(defaultHotelId);
      setRoomId("");
    }
  };

  const initializeCustomSingleCityHotelStays = (city: string, nights: number) => {
    let hotels = getHotelsByCity(city).filter((hotel) => hotel.city !== "Islamabad" || isIslamabadHotelMandatory());
    if (selectedLuxuryPackage) {
      hotels = hotels.filter((h) => h.rooms?.some((r) => /executive/i.test(r.name)));
    }

    // Filter hotels by selected category
    hotels = filterHotelsByCategory(hotels, hotelCategory);

    setAvailableHotels(hotels);

    if (singleCityHotelStays.length === 0) {
      const defaultHotelId = selectHotelByCategory(hotels, hotelCategory);
      const selectedHotel = hotels.find((hotel) => hotel.id === defaultHotelId);
      const defaultRoom = selectedHotel ? selectRoomByCategory(selectedHotel.rooms, hotelCategory) : "";
      setSingleCityHotelStays([
        {
          hotelId: defaultHotelId,
          roomId: defaultRoom,
          nights,
        },
      ]);
    }
  };

  useEffect(() => {
    if (!supportsMultipleHotelsInCustomSingleCity) return;
    initializeCustomSingleCityHotelStays(selectedCities[0], customSingleCityNightCount);
  }, [supportsMultipleHotelsInCustomSingleCity, selectedCities, customSingleCityNightCount, hotelCategory]);

  useEffect(() => {
    if (selectedCities.length === 0) return;

    setCustomCityNights((currentNights) => {
      let hasChanges = false;
      const nextNights = { ...currentNights };

      // Apply each destination's minimum night requirement.
      for (const city of selectedCities) {
        const minimumNights = getMinimumCustomCityNights(city, selectedCities);
        if ((nextNights[city] ?? minimumNights) < minimumNights) {
          nextNights[city] = minimumNights;
          hasChanges = true;
        }
      }

      // Preserve active seasonal stopovers while removing stale generated nights.
      const preserveKeys = new Set(selectedCities);
      seasonalRoadStopoverCities.forEach((city) => preserveKeys.add(city));

      for (const city of Object.keys(nextNights)) {
        if (!preserveKeys.has(city)) {
          delete nextNights[city];
          hasChanges = true;
        }
      }

      return hasChanges ? nextNights : currentNights;
    });
  }, [selectedCities, startingPoint, seasonalRoadStopoverCities]);


  // Check if the selected city combination is valid using the itinerary graph.
  useEffect(() => {
    const isValid = travelMode === "air"
      ? effectiveSelectedCities.every(isAirDestination)
      : isValidCustomRoute(getActualStartingPoint(), effectiveSelectedCities);
    setIsInvalidCombination(!isValid && effectiveSelectedCities.length > 0);
  }, [selectedCities, effectiveSelectedCities, startingPoint, otherStartingPoint, travelMode]);

  // If the selected combination matches a pre-defined itinerary, auto-fill nights and show itinerary
  useEffect(() => {
    const key = toCombinationKey(selectedCities.filter((c) => c && c.trim() !== ""));
    const combo = COMBO_ITINERARIES[key];
    if (!combo) return;

    // compute effective total nights (days - 1), adjust for Islamabad start
    const startReduction = getActualStartingPoint().toLowerCase().trim() === "islamabad" ? (combo.reduceIfStartsIslamabad || 0) : 0;
    const totalDays = Math.max(1, combo.totalDays - startReduction);
    const totalNights = Math.max(1, totalDays - 1);

    // Distribute nights across the selected cities (exclude Islamabad/Chilas markers)
    const cities = selectedCities.filter((c) => c && c.trim() !== "" && !c.startsWith("Chilas") && c !== "Islamabad");
    if (cities.length === 0) return;

    const base = Math.floor(totalNights / cities.length);
    let rem = totalNights % cities.length;
    const nights: Record<string, number> = {};
    for (const city of cities) {
      nights[city] = Math.max(getMinimumCustomCityNights(city, selectedCities), base + (rem > 0 ? 1 : 0));
      rem = Math.max(0, rem - 1);
    }

    setCustomCityNights((prev) => ({ ...prev, ...nights }));
  }, [selectedCities, startingPoint, otherStartingPoint]);

  // Off-route combinations are blocked; keep charge at 0
  useEffect(() => {
    setOffRouteChargePKR(0);
  }, [selectedCities, vehicleName, isInvalidCombination]);

  useEffect(() => {
    if (!supportsMultipleHotelsInCustomSingleCity) return;

    if (travelMode !== "air") {
      const totalSelectedNights = singleCityHotelStays.reduce((sum, stay) => sum + Math.max(0, stay.nights), 0);
      const remainingNights = customSingleCityNightCount - totalSelectedNights;
      const lastStay = singleCityHotelStays[singleCityHotelStays.length - 1];
      const hasSelectableLastStay = Boolean(lastStay?.hotelId && lastStay?.roomId);

      if (remainingNights > 0 && hasSelectableLastStay) {
        const trailingBlankStay = singleCityHotelStays[singleCityHotelStays.length - 1];
        if (!trailingBlankStay || trailingBlankStay.hotelId || trailingBlankStay.roomId) {
          setSingleCityHotelStays((current) => [...current, { hotelId: "", roomId: "", nights: remainingNights }]);
        }
      }
      return;
    }

    setSingleCityHotelStays((current) => {
      if (current.length === 0) return current;

      const lastIndex = current.length - 1;
      const lastStay = current[lastIndex];
      if (!lastStay.hotelId || !lastStay.roomId) return current;

      const previousNights = current
        .slice(0, lastIndex)
        .reduce((sum, stay) => sum + Math.max(0, stay.nights), 0);
      const adjustedLastStayNights = customSingleCityNightCount - previousNights;
      if (adjustedLastStayNights < 1 || adjustedLastStayNights === lastStay.nights) return current;

      return current.map((stay, index) =>
        index === lastIndex ? { ...stay, nights: adjustedLastStayNights } : stay,
      );
    });
  }, [supportsMultipleHotelsInCustomSingleCity, singleCityHotelStays, customSingleCityNightCount, travelMode]);

  const toggleCitySelection = (city: string) => {
    setSelectedCities((currentCities) => {
      if (currentCities.includes(city)) {
        const updatedCities = withRequiredCustomDestinations(
          currentCities.filter((selectedCity) => selectedCity !== city),
        );
        const removedCities = currentCities.filter((selectedCity) => !updatedCities.includes(selectedCity));
        if (removedCities.includes("Shogran")) setShogranStayLocation(null);
        if (removedCities.includes("Kashmir")) setKashmirHotelStays([]);
        setMultiCityHotels((currentHotels) => {
          const nextHotels = { ...currentHotels };
          removedCities.forEach((removedCity) => delete nextHotels[removedCity]);
          return nextHotels;
        });
        if (removedCities.includes("Islamabad")) {
          setHideAutoIslamabad(false);
        }
        setCustomCityNights((currentNights) => {
          const nextNights = { ...currentNights };
          removedCities.forEach((removedCity) => delete nextNights[removedCity]);
          return nextNights;
        });
        return updatedCities;
      }

      if (isDestinationSelectionLocked(currentCities, city)) return currentCities;
      if (isExcludedRoadStopover(currentCities, city)) return currentCities;

      const proposed = excludeConflictingRoadStopovers(
        withRequiredCustomDestinations([...currentCities, city]),
      );
      if (travelMode === "air" && !isAirDestination(city)) return currentCities;
      if (travelMode !== "air" && !isValidCustomRoute(getActualStartingPoint(), proposed)) {
        // Reject off-route combination silently
        return currentCities;
      }

      const removedStops = currentCities.filter((selectedCity) => !proposed.includes(selectedCity));
      if (removedStops.length > 0) {
        if (removedStops.includes("Shogran")) setShogranStayLocation(null);
        if (removedStops.includes("Kashmir")) setKashmirHotelStays([]);
        setMultiCityHotels((currentHotels) => {
          const nextHotels = { ...currentHotels };
          removedStops.forEach((removedCity) => delete nextHotels[removedCity]);
          return nextHotels;
        });
        setCustomCityNights((currentNights) => {
          const nextNights = { ...currentNights };
          removedStops.forEach((removedCity) => delete nextNights[removedCity]);
          return nextNights;
        });
      }

      if (routeId) {
        setRouteId("");
      }

      if (city === "Islamabad") {
        setHideAutoIslamabad(false);
      }

      setCustomCityNights((currentNights) => {
        const nextNights = { ...currentNights };
        for (const selectedCity of proposed) {
          const minimumNights = getMinimumCustomCityNights(selectedCity, proposed);
          nextNights[selectedCity] = Math.max(nextNights[selectedCity] ?? minimumNights, minimumNights);
        }
        return nextNights;
      });

      return proposed;
    });
  };

  const moveSelectedCity = (city: string, direction: -1 | 1) => {
    setSelectedCities((currentCities) => {
      const currentIndex = currentCities.indexOf(city);
      const nextIndex = currentIndex + direction;
      if (currentIndex < 0 || nextIndex < 0 || nextIndex >= currentCities.length) return currentCities;

      const reordered = [...currentCities];
      [reordered[currentIndex], reordered[nextIndex]] = [reordered[nextIndex], reordered[currentIndex]];
      return travelMode === "air" || isValidCustomRoute(getActualStartingPoint(), reordered)
        ? reordered
        : currentCities;
    });
  };

  // Update available vehicles when route changes or when custom cities are selected
  useEffect(() => {
    if (selectedRoute) {
      setAvailableVehicles(selectedRoute.vehicles);
      setVehicleName("");

      // Update mandatory jeep cost and route activities
      const jeepCost = getMandatoryJeepCost(routeId);
      setMandatoryJeepCost(jeepCost);
    }
  }, [selectedRoute, routeId]);

  // Update available hotels when route changes
  useEffect(() => {
    if (selectedRoute) {
      if (isMultiCityTour()) {
        initializeMultiCityHotels(selectedRoute);
        setHotelId(""); // Clear single-city hotel for multi-city tours
      } else if (supportsMultipleHotelsInSingleCity) {
        initializeSingleCityHotelStays(selectedRoute);
      } else {
        let hotels = getHotelsByCity(selectedRoute.city).filter(
          (hotel) => hotel.city !== "Islamabad" || isIslamabadHotelMandatory(),
        );
        if (selectedLuxuryPackage) {
          hotels = hotels.filter((h) => h.rooms?.some((r) => /executive/i.test(r.name)));
        }

        // Filter hotels by selected category
        hotels = filterHotelsByCategory(hotels, hotelCategory);

        setAvailableHotels(hotels);

        // Auto-select hotel based on category (not just first)
        const defaultHotelId = selectHotelByCategory(hotels, hotelCategory);
        setHotelId(defaultHotelId);
        setRoomId("");
      }
    }
  }, [selectedRoute, hotelCategory, startingPoint, otherStartingPoint, supportsMultipleHotelsInSingleCity, travelMode, tripDate]);

  // Update hotel selections when hotel category changes
  useEffect(() => {
    if (!selectedRoute) return;

    if (isMultiCityTour()) {
      initializeMultiCityHotels(selectedRoute);
    } else if (supportsMultipleHotelsInSingleCity) {
      initializeSingleCityHotelStays(selectedRoute);
    } else if (availableHotels.length > 0) {
      // For single-city tours, update hotel selection based on category
      const newHotelId = selectHotelByCategory(availableHotels, hotelCategory);
      setHotelId(newHotelId);
      setRoomId("");
    }
  }, [hotelCategory, selectedRoute, supportsMultipleHotelsInSingleCity]);

  // Re-filter hotels when hotel category changes
  useEffect(() => {
    if (!selectedRoute || isMultiCityTour() || supportsMultipleHotelsInSingleCity) return;

    // Get fresh hotels without category filter and re-apply category filter
    let hotels = getHotelsByCity(selectedRoute.city).filter(
      (hotel) => hotel.city !== "Islamabad" || isIslamabadHotelMandatory(),
    );
    if (selectedLuxuryPackage) {
      hotels = hotels.filter((h) => h.rooms?.some((r) => /executive/i.test(r.name)));
    }

    // Apply the new category filter
    hotels = filterHotelsByCategory(hotels, hotelCategory);
    setAvailableHotels(hotels);

    // Reset hotel selection since available hotels changed
    if (hotels.length > 0) {
      const defaultHotelId = selectHotelByCategory(hotels, hotelCategory);
      setHotelId(defaultHotelId);
    } else {
      setHotelId("");
    }
    setRoomId("");
  }, [hotelCategory, selectedRoute, selectedLuxuryPackage, isIslamabadHotelMandatory(), isMultiCityTour, supportsMultipleHotelsInSingleCity]);

  // Update available rooms when hotel changes
  useEffect(() => {
    if (hotelId) {
      const selectedHotel = availableHotels.find((h) => h.id === hotelId);
      if (selectedHotel) {
        // If luxury package active, only expose rooms that explicitly include 'executive' in the name
        let roomsToShow = selectedLuxuryPackage
          ? selectedHotel.rooms.filter((r) => /executive/i.test(r.name))
          : selectedHotel.rooms;
        
        // Filter by selected category
        roomsToShow = filterRoomsByCategory(roomsToShow, hotelCategory);
        
        setAvailableRooms(roomsToShow);

        // Auto-select room based on category using price tier (within filtered rooms)
        const defaultRoom = selectRoomByCategory(roomsToShow, hotelCategory);
        setRoomId(defaultRoom);
      }
    }
  }, [hotelId, availableHotels, hotelCategory, selectedLuxuryPackage]);

  // Validate vehicle based on guest count
  useEffect(() => {
    if (vehicleName && !isVehicleSuitable(vehicleName, totalGuests)) {
      // Find a suitable vehicle for this guest count
      const suitableVehicle = vehicleOptions.find((v) =>
        isVehicleSuitable(v.name, totalGuests)
      );
      
      if (suitableVehicle) {
        setVehicleName(suitableVehicle.name);
      } else {
        setVehicleName("");
      }
    }
  }, [adults, kids, totalGuests, vehicleName, vehicleOptions]);

  // Calculate quotation when key fields change
  useEffect(() => {
    const promoQuoteRequestId = ++promoQuoteRequestRef.current;
    const customQuoteRequestId = ++customQuoteRequestRef.current;
    if (tripDate && vehicleName && numberOfRooms > 0 && adults > 0) {
      if (isCustomCitySelection()) {
        if (supportsMultipleHotelsInCustomSingleCity) {
          const totalSingleCityNights = singleCityHotelStays.reduce((sum, stay) => sum + Math.max(0, stay.nights), 0);
          const allStaysSelected = singleCityHotelStays.length > 0 && singleCityHotelStays.every((stay) => stay.hotelId && stay.roomId && stay.nights > 0);

          if (allStaysSelected && totalSingleCityNights === customSingleCityNightCount) {
            const quotationInput: QuotationInput = {
              routeId: "custom-itinerary",
              vehicleName,
              hotelCategory,
              customCities: effectiveSelectedCities,
              startingPoint: getActualStartingPoint(),
              routeDestinations: travelMode === "air" ? selectedAirDestinations : effectiveSelectedCities,
              includeIslamabadTransit: !hideAutoIslamabad,
              customRouteLabel: effectiveSelectedCities.join(" + "),
              singleCityHotelStays,
              numberOfRooms,
              adults,
              kids,
              tripDate,
              jeepAddons: selectedPackageJeepAddons,
              travelMode: travelMode as "road" | "air",
            };
            refreshCustomQuotation(quotationInput, customQuoteRequestId);
          } else {
            setQuotation(null);
          }
        } else {
          // Custom city selection - treat as multi-city
          const allHotelsSelected = customHotelStayCities.every(
            (city) => effectiveMultiCityHotels[city]?.hotelId && effectiveMultiCityHotels[city]?.roomId
          ) && kashmirHotelStaysComplete;

          if (allHotelsSelected) {
            // Ensure Chilas hotel is added for CHILLAS-related selections
            const hotelSelections = usesKashmirCustomStays
              ? Object.fromEntries(Object.entries(effectiveMultiCityHotels).filter(([city]) => city !== "Kashmir"))
              : effectiveMultiCityHotels;
            const {
              multiCityHotels: _augHotels,
              multiCityNights: _augNights,
              customCities: _augCities,
            } = ensureSeasonalRoadStopsInMultiCityData(hotelSelections, effectiveCustomCityNights, effectiveSelectedCities);

            const quotationInput: QuotationInput = {
              routeId: "custom-itinerary",
              vehicleName,
              hotelCategory,
              customCities: _augCities,
              startingPoint: getActualStartingPoint(),
              routeDestinations: travelMode === "air" ? selectedAirDestinations : effectiveSelectedCities,
              includeIslamabadTransit: !hideAutoIslamabad,
              customRouteLabel: _augCities.join(" + "),
              multiCityHotels: _augHotels,
              multiCityNights: _augNights,
              customCityHotelStays: usesKashmirCustomStays ? kashmirHotelStaysForPlanner : undefined,
              numberOfRooms,
              adults,
              kids,
              tripDate,
              jeepAddons: selectedPackageJeepAddons,
              travelMode: travelMode as "road" | "air",
            };
            refreshCustomQuotation(quotationInput, customQuoteRequestId);
          } else {
            setQuotation(null);
          }
        }
      } else if (selectedRoute) {
        if (isMultiCityTour()) {
            // Build multiCityNights from config
            const config = getVisibleMultiCityConfig(routeId);
            if (config) {
              const multiCityNights: Record<string, number> = {};
              config.cities.forEach((city, index) => {
                multiCityNights[city] = config.nights[index];
              });

              // Check if all hotels are selected
              const allHotelsSelected = config.cities.every(
                (city) => multiCityHotels[city]?.hotelId && multiCityHotels[city]?.roomId
              );

              if (allHotelsSelected) {
                const quotationInput: QuotationInput = {
                  routeId,
                  vehicleName,
                  hotelCategory,
                  customCities: travelMode === "air" ? selectedAirDestinations : undefined,
                  routeDestinations: travelMode === "air" ? selectedAirDestinations : undefined,
                  multiCityHotels,
                  multiCityNights,
                  numberOfRooms,
                  adults,
                  kids,
                  jeepCount: computedJeepCount,
                  tripDate,
                  mandatoryJeepCost,
                  jeepAddons: selectedPackageJeepAddons,
                  travelMode: travelMode as "road" | "air",
                };
                refreshQuotationForMode(quotationInput, customQuoteRequestId);
              } else {
                setQuotation(null);
              }
            }
        } else if (supportsMultipleHotelsInSingleCity) {
          const totalSingleCityNights = singleCityHotelStays.reduce((sum, stay) => sum + Math.max(0, stay.nights), 0);
          const allStaysSelected = singleCityHotelStays.length > 0 && singleCityHotelStays.every((stay) => stay.hotelId && stay.roomId && stay.nights > 0);

          if (allStaysSelected && totalSingleCityNights === singleCityNightCount) {
            const quotationInput: QuotationInput = {
              routeId,
              vehicleName,
              hotelCategory,
              hotelId: singleCityHotelStays[0]?.hotelId,
              roomId: singleCityHotelStays[0]?.roomId,
              singleCityHotelStays,
              routeDestinations: travelMode === "air" ? selectedAirDestinations : undefined,
              numberOfRooms,
              adults,
              kids,
              jeepCount: computedJeepCount,
              tripDate,
              mandatoryJeepCost,
              jeepAddons: selectedPackageJeepAddons,
              travelMode: travelMode as "road" | "air",
            };
            if (promoCode && getPromotionForTour(routeId)) {
              refreshPromoQuotation(quotationInput, promoQuoteRequestId);
            } else {
              refreshQuotationForMode(quotationInput, customQuoteRequestId);
            }
          } else {
            setQuotation(null);
          }
        } else if (hotelId && roomId) {
            // Single-city tour
            const quotationInput: QuotationInput = {
              routeId,
              vehicleName,
              hotelCategory,
              hotelId,
              roomId,
              routeDestinations: travelMode === "air" ? selectedAirDestinations : undefined,
              numberOfRooms,
              adults,
              kids,
              jeepCount: computedJeepCount,
              tripDate,
              mandatoryJeepCost,
              jeepAddons: selectedPackageJeepAddons,
              travelMode: travelMode as "road" | "air",
            };
            if (promoCode && getPromotionForTour(routeId)) {
              refreshPromoQuotation(quotationInput, promoQuoteRequestId);
            } else {
              refreshQuotationForMode(quotationInput, customQuoteRequestId);
            }
          } else {
            setQuotation(null);
          }
      }
    } else {
      setQuotation(null);
    }
    return () => {
      if (customQuoteTimeoutRef.current !== null) {
        window.clearTimeout(customQuoteTimeoutRef.current);
        customQuoteTimeoutRef.current = null;
      }
      customQuoteAbortRef.current?.abort();
    };
  }, [tripDate, routeId, selectedRoute, hotelId, roomId, vehicleName, numberOfRooms, adults, kids, multiCityHotels, customCityNights, mandatoryJeepCost, selectedCities, selectedAirDestinations, effectiveSelectedCities, effectiveCustomCityNights, effectiveMultiCityHotels, customHotelStayCities, singleCityHotelStays, singleCityNightCount, supportsMultipleHotelsInSingleCity, travelMode, promoCode, startingPoint, otherStartingPoint, hideAutoIslamabad, roadRouteResult, selectedPackageJeepAddons, usesKashmirCustomStays, kashmirHotelStaysForPlanner, kashmirHotelStaysComplete]);

  useEffect(() => {
    if (promoCode && !getPromotionForTour(routeId)) {
      setPromoCode("");
      setPromoValidation(null);
      setPromoError("The promo code was removed because this tour is not eligible.");
    }
  }, [routeId, promoCode]);

  const handleKidsCountChange = (value: number) => {
    setKids(value);
    setKidsAges(Array(value).fill(""));
  };

  const handleKidsAgeChange = (index: number, value: string) => {
    const newAges = [...kidsAges];
    newAges[index] = value;
    setKidsAges(newAges);
  };

  const handleApplyPromo = async () => {
    if (!selectedRoute || !getPromotionForTour(routeId)) {
      setPromoError("This tour does not have an active promotional code.");
      return;
    }

    const hotelSelectionsComplete = supportsMultipleHotelsInSingleCity
      ? singleCityHotelStays.length > 0 && singleCityHotelStays.every((stay) => stay.hotelId && stay.roomId && stay.nights > 0)
      : Boolean(hotelId && roomId);
    if (!vehicleName || !hotelSelectionsComplete || !tripDate || adults < 1) {
      setPromoError("Complete the tour, hotel, room, traveller, and date details before applying this code.");
      return;
    }

    setIsApplyingPromo(true);
    setPromoError("");
    setPromoValidation(null);

    try {
      const quotationInput: QuotationInput = {
        routeId,
        vehicleName,
        hotelId: supportsMultipleHotelsInSingleCity ? undefined : hotelId,
        roomId: supportsMultipleHotelsInSingleCity ? undefined : roomId,
        hotelCategory,
        singleCityHotelStays: supportsMultipleHotelsInSingleCity ? singleCityHotelStays : undefined,
        numberOfRooms,
        adults,
        kids,
        tripDate,
        routeDestinations: travelMode === "air" ? selectedAirDestinations : undefined,
        travelMode: travelMode as "road" | "air",
        jeepCount: computedJeepCount,
        mandatoryJeepCost,
        jeepAddons: selectedPackageJeepAddons,
      };
      const response = await fetch("/api/promotions/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tourId: routeId, promoCode: promoInput, quotationInput, phone: customerPhone }),
      });
      const result = await response.json() as PromoValidationResult;

      if (!response.ok || !result.valid) {
        setPromoError(result.valid ? "Unable to apply this promo code." : result.error);
        setPromoCode("");
        return;
      }

      setPromoCode(result.code);
      setPromoValidation(result);
      setPromoInput(result.code);
    } catch {
      setPromoError("Unable to validate this promo code. Please try again.");
    } finally {
      setIsApplyingPromo(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (roomCapacityError) {
      setPlannerStep(3);
      setStepError(roomCapacityError);
      return;
    }
    setIsSubmitting(true);
    setSubmitMessage("");
    setSubmitError("");

    try {
      if (airDestinationError) {
        setSubmitError(airDestinationError);
        setIsSubmitting(false);
        return;
      }

      if (travelMode === "air" && routeStops.length > 1 && routeError) {
        setSubmitError(routeError);
        setIsSubmitting(false);
        return;
      }

      if (attractionRoutesPending) {
        setSubmitError("Please wait for the local attraction route estimates before submitting your itinerary.");
        setIsSubmitting(false);
        return;
      }

      if (!quotation) {
        setSubmitError("Please complete all required fields");
        setIsSubmitting(false);
        return;
      }

      // Validate phone number
      const phoneRegex13Digit = /^\+92\d{10}$/; // +92 followed by 10 digits (13 total)
      const phoneRegex11Digit = /^03\d{9}$/; // 03 followed by 9 digits (11 total)
      
      if (!phoneRegex13Digit.test(customerPhone) && !phoneRegex11Digit.test(customerPhone)) {
        setSubmitError("Phone number must be either +92XXXXXXXXXX (13 digits) or 03XXXXXXXXX (11 digits)");
        setIsSubmitting(false);
        return;
      }

      if (isInvalidCombination) {
        setSubmitError("Please select an on-route city combination.");
        setIsSubmitting(false);
        return;
      }

      // For multi-city, collect all hotels
      let primaryHotelId = hotelId;
      let primaryRoomId = roomId;
      
      let selectedMultiCityNights: Record<string, number> | undefined;
      let selectedCustomCities: string[] | undefined;
      let selectedSingleCityHotelStays: typeof singleCityHotelStays | undefined;
      let selectedKashmirHotelStays: CustomCityHotelStay[] | undefined;
      if (supportsMultipleHotelsInCustomSingleCity) {
        selectedCustomCities = effectiveSelectedCities;
        selectedSingleCityHotelStays = singleCityHotelStays;
        primaryHotelId = "";
        primaryRoomId = "Multiple";
      } else if (isCustomCitySelection()) {
        selectedCustomCities = effectiveSelectedCities;
        selectedMultiCityNights = { ...effectiveCustomCityNights };
        selectedKashmirHotelStays = usesKashmirCustomStays ? kashmirHotelStaysForPlanner : undefined;
        primaryHotelId = "";
        primaryRoomId = "Multiple";
      } else if (supportsMultipleHotelsInSingleCity) {
        selectedSingleCityHotelStays = singleCityHotelStays;
        primaryHotelId = "";
        primaryRoomId = "Multiple";
      } else if (supportsMultipleHotelsInCustomSingleCity) {
        selectedSingleCityHotelStays = singleCityHotelStays;
        primaryHotelId = "";
        primaryRoomId = "Multiple";
      } else if (isMultiCityTour() && routeId in multiCityConfig) {
        const visible = getVisibleMultiCityConfig(routeId) || { cities: [], nights: [] };
        selectedMultiCityNights = Object.fromEntries(
          visible.cities.map((city, i) => [city, visible.nights[i] ?? 0])
        );
        // Also include the package cities so the quotation edit page can render hotel selectors
        selectedCustomCities = visible.cities;
        primaryHotelId = "";
        primaryRoomId = "Multiple";
      }

      // Augment multi-city hotels/nights with Chilas only for true custom itineraries.
      // Fixed package routes already define their itinerary and should not inherit Chilas rows.
      const shouldIncludeMultiCityHotels = isCustomCitySelection() && !supportsMultipleHotelsInCustomSingleCity;
      let augmentedMultiCityHotels: Record<string, { hotelId: string; roomId: string }> | undefined = undefined;
      if (shouldIncludeMultiCityHotels) {
        const hotelsForAug = usesKashmirCustomStays
          ? Object.fromEntries(Object.entries(effectiveMultiCityHotels).filter(([city]) => city !== "Kashmir"))
          : effectiveMultiCityHotels || {};
        const nightsForAug = selectedMultiCityNights;
        const citiesForAug = selectedCustomCities || effectiveSelectedCities;

        const { multiCityHotels: augHotels, multiCityNights: augNights, customCities: augCities } = ensureSeasonalRoadStopsInMultiCityData(
          hotelsForAug,
          nightsForAug,
          citiesForAug,
        );

        // Use augmented values in the outgoing payload
        selectedMultiCityNights = augNights;
        selectedCustomCities = augCities;
        augmentedMultiCityHotels = augHotels;
      }

      const hotelsForSubmission = augmentedMultiCityHotels ?? effectiveMultiCityHotels;
      const selectedMultiCityHotels = Object.fromEntries(
        Object.entries(hotelsForSubmission).filter(
          ([city]) =>
            (!selectedCustomCities || selectedCustomCities.includes(city)) &&
            (!isCustomCitySelection() || supportsMultipleHotelsInCustomSingleCity || (selectedMultiCityNights?.[city] ?? 0) > 0),
        ),
      );

      // Prepare quotation data for edit page
      const quotationData = {
        tripDate,
        startingPoint: getActualStartingPoint(),
        tourStartingPoint: travelMode === "air" ? tourStartingPoint : undefined,
        routeId: isCustomCitySelection() ? "custom-itinerary" : routeId,
        destination: isCustomCitySelection() ? effectiveSelectedCities.join(" + ") : selectedRoute?.city || routeId,
        hotelId: primaryHotelId,
        roomType: primaryRoomId,
        vehicleName,
        numberOfRooms,
        adults,
        kids,
        kidsAges,
        hotelCategory,
        tourType,
        jeepAddons: selectedPackageJeepAddons,
        jeepRideNames: selectedPackageJeepRides.map((ride) => ride.name),
        // Include full breakdown
        transportCost: quotation.transportCost,
        hotelCost: quotation.hotelCost,
        breakfastCost: quotation.breakfastCost,
        jeepAddonsCost: quotation.jeepAddonsCost,
        subtotal: quotation.subtotal,
        markupAmount: quotation.markupAmount,
        totalCost: quotation.totalCost + offRouteChargePKR,
        perPersonCost: quotation.perPersonCost + (offRouteChargePKR / (adults + kids)),
        offRouteChargePKR: offRouteChargePKR,
        isInvalidCombination,
        singleCityHotelStays: selectedSingleCityHotelStays,
        customCityHotelStays: selectedKashmirHotelStays,
        travelMode,
        routeDestinations: travelMode === "air" ? selectedAirDestinations : effectiveSelectedCities,
        // Include multi-city data (use augmented hotels when available)
        multiCityHotels: ((isCustomCitySelection() && !supportsMultipleHotelsInCustomSingleCity) || isMultiCityTour()) ? selectedMultiCityHotels : undefined,
        multiCityNights: selectedMultiCityNights,
        customCities: selectedCustomCities,
        customRouteLabel: isCustomCitySelection() ? effectiveSelectedCities.join(" + ") : undefined,
        customerName,
        customerPhone,
        promoCode: undefined as string | undefined,
        promotion: undefined as PromotionSummary | undefined,
        itineraryConfiguration: generatedItineraryConfiguration,
      };

      // Build a concise description for the receipt: package/route, vehicle, hotels, and prices in PKR
      const findHotelName = (id: string, city?: string) => {
        if (!id) return "";
        try {
          const hotelById = getHotelById(id);
          if (hotelById) return hotelById.name || id;
          if (city) {
            const hotels = getHotelsByCity(city);
            const found = hotels.find((h) => h.id === id);
            if (found) return found.name || id;
          }

          for (const c of sortedCitiesWithHotels) {
            const hotels = getHotelsByCity(c);
            const found = hotels.find((h) => h.id === id);
            if (found) return found.name || id;
          }
        } catch (e) {
          return id;
        }
        return id;
      };

      const packageText = chosenPackage ? chosenPackage.label : (isCustomCitySelection() ? (effectiveSelectedCities.join(' + ') || 'Custom Itinerary') : (selectedRoute?.city || routeId || 'Package'));
      const vehicleText = vehicleName || 'No vehicle selected';

      let hotelsSummary = '';

      if (selectedSingleCityHotelStays && selectedSingleCityHotelStays.length > 0) {
        hotelsSummary = selectedSingleCityHotelStays.map((s) => `${findHotelName(s.hotelId)}${s.nights ? ` (${s.nights} nights)` : ''}`).join(' / ');
      } else if (selectedMultiCityNights && quotationData.multiCityHotels) {
        const parts: string[] = [];

        for (const city of Object.keys(quotationData.multiCityHotels)) {
          const entry = quotationData.multiCityHotels[city];
          const nights = (selectedMultiCityNights as Record<string, number>)?.[city] ?? (effectiveCustomCityNights[city] ?? 0);
          const hotel = getHotelById(entry.hotelId);
          const stayLabel = hotel ? getHotelStayLabel(city, hotel.city) : city;
          parts.push(`${stayLabel}: ${findHotelName(entry.hotelId, city)}${nights ? ` (${nights} nights)` : ''}`);
        }

        hotelsSummary = parts.join(' / ');
      } else if (quotationData.hotelId) {
        const city = selectedRoute?.city || effectiveSelectedCities[0];
        hotelsSummary = findHotelName(quotationData.hotelId, city);
      }
      if (selectedKashmirHotelStays?.length) {
        const kashmirSummary = selectedKashmirHotelStays
          .map((stay, index) => `Kashmir Night ${index + 1} · ${stay.location}: ${findHotelName(stay.hotelId)} (${stay.nights} night)`)
          .join(" / ");
        hotelsSummary = [hotelsSummary, kashmirSummary].filter(Boolean).join(" / ");
      }

      const fmt = (n: number | undefined) => {
        if (typeof n !== 'number' || Number.isNaN(n)) return 'PKR 0';
        return `PKR ${new Intl.NumberFormat('en-US').format(Math.round(n))}`;
      };

      const pricesText = `Total: ${fmt(quotation.totalCost)} | Per person: ${fmt(quotation.perPersonCost)}`;

      // Attach description to quotationData (used by receipt/quotation pages)
      (quotationData as any).description = `${packageText} | Vehicle: ${vehicleText}${hotelsSummary ? ` | Hotels: ${hotelsSummary}` : ''} | ${pricesText}`;

      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tripDate,
          startingPoint: getActualStartingPoint(),
          routeId: isCustomCitySelection() ? "custom-itinerary" : routeId,
          hotelId: primaryHotelId,
          roomId: primaryRoomId,
          vehicleName,
          numberOfRooms,
          adults,
          kids,
          kidsAges,
          promoCode: promoCode || undefined,
          hotelCategory,
          customerName,
          customerPhone,
          tourType,
          mandatoryJeepCost,
          jeepCount: computedJeepCount,
          travelMode,
          singleCityHotelStays: selectedSingleCityHotelStays,
          customCityHotelStays: selectedKashmirHotelStays,
          multiCityHotels: ((isCustomCitySelection() && !supportsMultipleHotelsInCustomSingleCity) || isMultiCityTour()) ? selectedMultiCityHotels : undefined,
          multiCityNights: selectedMultiCityNights,
          customCities: selectedCustomCities,
          routeDestinations: travelMode === "air" ? selectedAirDestinations : effectiveSelectedCities,
          includeIslamabadTransit: !hideAutoIslamabad,
          customRouteLabel: isCustomCitySelection() ? effectiveSelectedCities.join(" + ") : undefined,
          jeepAddons: selectedPackageJeepAddons,
          itinerary: generatedItinerary,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        const serverQuotation = data.quotation as QuotationBreakdown;
        quotationData.transportCost = serverQuotation.transportCost;
        quotationData.hotelCost = serverQuotation.hotelCost;
        quotationData.breakfastCost = serverQuotation.breakfastCost;
        quotationData.jeepAddonsCost = serverQuotation.jeepAddonsCost;
        quotationData.subtotal = serverQuotation.subtotal;
        quotationData.markupAmount = serverQuotation.markupAmount;
        quotationData.totalCost = serverQuotation.totalCost + offRouteChargePKR;
        quotationData.perPersonCost = serverQuotation.perPersonCost + offRouteChargePKR / Math.max(1, adults + kids);
        quotationData.promoCode = serverQuotation.promotion?.code;
        quotationData.promotion = serverQuotation.promotion;
        const serverPricesText = `Total: ${fmt(quotationData.totalCost)} | Per person: ${fmt(quotationData.perPersonCost)}`;
        (quotationData as any).description = `${packageText} | Vehicle: ${vehicleText}${hotelsSummary ? ` | Hotels: ${hotelsSummary}` : ""} | ${serverPricesText}`;
        const encoded = encodeBase64Json(quotationData);
        // Redirect to quotation edit page
        router.push(`/quotation-edit?data=${encoded}`);
      } else {
        // Handle API errors gracefully
        if (response.status === 403) {
          setSubmitError("Request blocked by security filter. Please try again or contact support.");
        } else {
          setSubmitError(data.error || data.details || "Failed to submit quotation");
        }
      }
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "An error occurred");
    } finally {
      setIsSubmitting(false);
    }
  };

  const customerNameValid = customerName.trim().length > 1;
  const customerPhoneValid = phoneRegex13Digit.test(customerPhone.trim()) || phoneRegex11Digit.test(customerPhone.trim());
  const tripDateValid = Boolean(tripDate);
  const startingPointValid = startingPoint === "Other" ? otherStartingPoint.trim().length > 0 : Boolean(startingPoint);
  const airDestinationError = travelMode === "air" &&
    selectedAirDestinations.length > 0 &&
    selectedAirDestinations.some((city) => !isAirDestination(city))
    ? AIR_DESTINATION_ERROR
    : "";
  const destinationValid = (isCustomCitySelection() ? effectiveSelectedCities.length > 0 : Boolean(routeId)) &&
    !airDestinationError;
  const vehicleValid = Boolean(vehicleName);
  const adultsValid = adults > 0;

  const hotelSelectionValid = useMemo(() => {
    if (supportsMultipleHotelsInCustomSingleCity) {
      const totalSingleCityNights = singleCityHotelStays.reduce((sum, stay) => sum + Math.max(0, stay.nights), 0);
      return (
        singleCityHotelStays.length > 0 &&
        totalSingleCityNights === customSingleCityNightCount &&
        singleCityHotelStays.every((stay) => stay.hotelId && stay.roomId && stay.nights > 0)
      );
    }

    if (isCustomCitySelection()) {
      return (
        effectiveSelectedCities.length > 0 &&
        kashmirHotelStaysComplete &&
        customHotelStayCities.every((city) => effectiveMultiCityHotels[city]?.hotelId && effectiveMultiCityHotels[city]?.roomId)
      );
    }

    if (isMultiCityTour()) {
      const config = getVisibleMultiCityConfig(routeId);
      return Boolean(
        config &&
          config.cities.every((city) => effectiveMultiCityHotels[city]?.hotelId && effectiveMultiCityHotels[city]?.roomId)
      );
    }

    if (supportsMultipleHotelsInSingleCity) {
      const totalSingleCityNights = singleCityHotelStays.reduce((sum, stay) => sum + Math.max(0, stay.nights), 0);
      return (
        singleCityHotelStays.length > 0 &&
        totalSingleCityNights === singleCityNightCount &&
        singleCityHotelStays.every((stay) => stay.hotelId && stay.roomId && stay.nights > 0)
      );
    }

    return Boolean(hotelId && roomId);
  }, [
    supportsMultipleHotelsInCustomSingleCity,
    singleCityHotelStays,
    customSingleCityNightCount,
    effectiveSelectedCities,
    customHotelStayCities,
    effectiveMultiCityHotels,
    kashmirHotelStaysComplete,
    isMultiCityTour,
    routeId,
    multiCityHotels,
    supportsMultipleHotelsInSingleCity,
    singleCityNightCount,
    hotelId,
    roomId,
    travelMode,
    tripDate,
    startingPoint,
    otherStartingPoint,
  ]);

  const quotationReady = Boolean(quotation);
  const progressChecklist = [
    customerNameValid,
    customerPhoneValid,
    tripDateValid,
    startingPointValid,
    destinationValid,
    hotelSelectionValid,
    vehicleValid,
    adultsValid,
    quotationReady,
  ];
  const formProgress = Math.round((progressChecklist.filter(Boolean).length / progressChecklist.length) * 100);

  const plannerSteps = [
    { number: 1, label: "Discover" },
    { number: 2, label: "Journey" },
    { number: 3, label: "Travellers" },
    { number: 4, label: "Stay & transport" },
    { number: 5, label: "Review" },
  ];
  const completedPlannerSteps = [
    tripDateValid && startingPointValid,
    destinationValid && !isInvalidCombination,
    adultsValid && numberOfRooms > 0 && !roomCapacityError,
    vehicleValid && hotelSelectionValid,
    customerNameValid && customerPhoneValid && quotationReady,
  ];

  const configuredSummaryStops = (() => {
    let stops: Array<{ name: string; nights?: number }> = [];

    if (isCustomCitySelection()) {
      stops = effectiveSelectedCities.map((city) => ({
        name: city,
        nights: effectiveCustomCityNights[city],
      }));
    } else if (selectedRoute) {
      const multiCity = isMultiCityTour() ? getVisibleMultiCityConfig(routeId) : null;
      stops = multiCity
        ? multiCity.cities.map((city, index) => ({ name: city, nights: multiCity.nights[index] }))
        : [{ name: selectedRoute.city, nights: Math.max(0, selectedRoute.duration - 1) }];
    }

    const origin = tourStartingPoint;
    if (origin && stops.length > 0 && stops[0].name !== origin) {
      stops = [{ name: origin }, ...stops];
    }

    return stops;
  })();
  const routeStops = (() => {
    if (travelMode === "air") {
      return airDestinationError || selectedAirDestinations.length === 0
        ? []
        : buildAirRoadStops(selectedAirDestinations);
    }
    const origin = getActualStartingPoint().trim();
    if (!origin) return [];

    if (selectedCities.length > 0 && !routeId) {
      return getCustomRoadStops(origin, effectiveSelectedCities, "road", !hideAutoIslamabad);
    }

    if (!selectedRoute) return [];
    const destinations = getVisibleMultiCityConfig(routeId)?.cities ?? [selectedRoute.city];
    return [
      origin,
      ...destinations.filter((destination) => destination.toLocaleLowerCase("en") !== origin.toLocaleLowerCase("en")),
    ];
  })();
  const routeStopsKey = routeStops.join("\u001f");
  const unsupportedRouteStop = routeStops.find((stop) => !getTransportLocation(stop));
  const currentRoadRouteResult = roadRouteResult?.itineraryKey === routeStopsKey
    ? roadRouteResult
    : null;
  const roadRoute = currentRoadRouteResult?.route ?? null;
  const routeError = unsupportedRouteStop
    ? `Road routing is not available for "${unsupportedRouteStop}". Choose a supported city or contact Hodophile.`
    : currentRoadRouteResult?.error ?? "";
  useEffect(() => {
    const requestId = ++roadRouteRequestRef.current;
    const stops = routeStopsKey ? routeStopsKey.split("\u001f") : [];
    const unsupportedStop = stops.find((stop) => !getTransportLocation(stop));
    if (stops.length < 2 || unsupportedStop) return;

    const controller = new AbortController();
    const timeout = window.setTimeout(() => {
      void fetch("/api/transport/route", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ stops, travelMode }),
        signal: controller.signal,
      })
        .then(async (response) => {
          const contentType = response.headers.get("content-type") ?? "";
          const responseText = await response.text();
          let body: unknown = null;
          let jsonParseError: unknown = null;
          try {
            body = JSON.parse(responseText);
          } catch (error) {
            jsonParseError = error;
          }
          if (roadRouteRequestRef.current !== requestId) return;
          const payload = isRecord(body) ? body : null;
          if (!response.ok) {
            console.error("Route API returned an error", {
              status: response.status,
              contentType,
              code: payload?.code,
              providerStatus: payload?.providerStatus,
              jsonParseError: jsonParseError instanceof Error ? jsonParseError.message : undefined,
              responsePreview: jsonParseError ? responseText.slice(0, 500) : undefined,
            });
            setRoadRouteResult({
              itineraryKey: routeStopsKey,
              route: null,
              error: typeof payload?.error === "string"
                ? payload.error
                : `Road routing request failed (HTTP ${response.status}). Please try again or contact Hodophile.`,
            });
            return;
          }
          if (!isRoadRouteEstimate(body)) {
            console.error("Route API returned an invalid response", {
              status: response.status,
              contentType,
              responsePreview: responseText.slice(0, 500),
            });
            setRoadRouteResult({
              itineraryKey: routeStopsKey,
              route: null,
              error: `Road routing returned an unexpected response (HTTP ${response.status}). Please try again or contact Hodophile.`,
            });
            return;
          }
          setRoadRouteResult({ itineraryKey: routeStopsKey, route: body, error: "" });
        })
        .catch((error: unknown) => {
          if (controller.signal.aborted || roadRouteRequestRef.current !== requestId) return;
          console.error("Route distance request failed before a valid API response was received", error);
          setRoadRouteResult({
            itineraryKey: routeStopsKey,
            route: null,
            error: "Could not reach the road-distance service. Check the connection and try again, or contact Hodophile.",
          });
        });
    }, 350);

    return () => {
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [routeStopsKey, travelMode]);

  const summaryNights = configuredSummaryStops.reduce((total, stop) => total + (stop.nights ?? 0), 0);
  const summaryDuration = selectedRoute
    ? `${selectedRoute.duration} days · ${summaryNights || Math.max(0, selectedRoute.duration - 1)} nights`
    : summaryNights > 0
      ? `${summaryNights + 1} days · ${summaryNights} nights`
      : "";
  const summaryHotelDetails = (() => {
    const describeStay = (city: string, hotelId: string, roomId: string) => {
      const baseCity = city.includes("(") ? city.split("(")[0].trim() : city;
      const hotel = getHotelById(hotelId)
        ?? getHotelsByCity(baseCity).find((item) => item.id === hotelId)
        ?? availableHotels.find((item) => item.id === hotelId);
      if (!hotel) return "";
      const stayLabel = getHotelStayLabel(city, hotel.city);
      return `${stayLabel}: ${hotel.name}${roomId ? ` · ${roomId}` : ""}`;
    };

    if (supportsMultipleHotelsInCustomSingleCity || supportsMultipleHotelsInSingleCity) {
      const city = selectedCities[0] || selectedRoute?.city || "";
      return singleCityHotelStays
        .map((stay) => describeStay(city, stay.hotelId, stay.roomId))
        .filter(Boolean);
    }

    if (isCustomCitySelection() || isMultiCityTour()) {
      const cities = isCustomCitySelection()
        ? effectiveSelectedCities
        : getVisibleMultiCityConfig(routeId)?.cities ?? [];
      const cityDetails = cities
        .map((city) => {
          if (city === "Kashmir" && usesKashmirCustomStays) return "";
          const selection = effectiveMultiCityHotels[city];
          return selection ? describeStay(city, selection.hotelId, selection.roomId) : "";
        })
        .filter(Boolean);
      const kashmirDetails = usesKashmirCustomStays
        ? kashmirHotelStaysForPlanner.map((stay, index) => {
            const hotel = getHotelById(stay.hotelId);
            return hotel ? `Kashmir night ${index + 1} · ${stay.location}: ${hotel.name}${stay.roomId ? ` · ${stay.roomId}` : ""}` : "";
          }).filter(Boolean)
        : [];
      return [...cityDetails, ...kashmirDetails];
    }

    return hotelId ? [describeStay(selectedRoute?.city || "", hotelId, roomId)].filter(Boolean) : [];
  })();

  const validatePlannerStep = (step: number): string | null => {
    if (step === 1) {
      if (!tripDate) return "Please select your travel date.";
      if (!startingPointValid) return "Please select your starting city.";
    }

    if (step === 2) {
      if (airDestinationError) return airDestinationError;
      if (!destinationValid) return "Please select at least one destination.";
      if (isInvalidCombination) return "Please choose an on-route destination combination.";
      if (travelMode === "air" && routeStops.length > 1) {
        if (routeError) return routeError;
        if (!roadRoute) return "Calculating the Skardu road route. Please wait before continuing.";
      }
    }

    if (step === 3) {
      if (!adultsValid) return "Please add at least one adult traveler.";
      if (numberOfRooms < 1) return "Please select at least one room.";
      if (roomCapacityError) return roomCapacityError;
    }

    if (step === 4) {
      if (!vehicleValid) return "Please select a vehicle for your journey.";
      if (!hotelSelectionValid) return "Please select the hotel and room details for your stay.";
    }

    if (step === 5) {
      if (!customerNameValid) return "Please enter your name.";
      if (!customerPhoneValid) return "Please enter a valid WhatsApp number.";
      if (!quotation) return "Complete your trip preferences to generate an estimate.";
    }

    return null;
  };

  const handlePlannerContinue = () => {
    const error = validatePlannerStep(plannerStep);
    if (error) {
      setStepError(error);
      return;
    }

    setStepError("");
    setPlannerStep((currentStep) => Math.min(5, currentStep + 1));
  };

  const handlePlannerBack = () => {
    setStepError("");
    setPlannerStep((currentStep) => Math.max(1, currentStep - 1));
  };

  const itineraryConfiguration: ItineraryGeneratorInput = (() => {
    let cities: string[] = [];
    let nightsByCity: Record<string, number> = {};
    if (isCustomCitySelection()) {
      cities = effectiveSelectedCities;
      nightsByCity = { ...effectiveCustomCityNights };
      if (supportsMultipleHotelsInCustomSingleCity && selectedCities[0]) {
        nightsByCity[selectedCities[0]] = customSingleCityNightCount;
      }
    } else if (selectedRoute) {
      const multiCity = getVisibleMultiCityConfig(routeId);
      if (multiCity) {
        cities = multiCity.cities;
        nightsByCity = Object.fromEntries(multiCity.cities.map((city, index) => [city, multiCity.nights[index] ?? 0]));
      } else {
        cities = [selectedRoute.city];
        nightsByCity = { [selectedRoute.city]: singleCityNightCount };
      }
    }

    return {
      title: chosenPackage?.label || selectedRoute?.name || cities.join(" + "),
      selectedCities: cities,
      nightsByCity,
      routeSequence: routeStops,
      tripDate,
      startingPoint: travelMode === "air" ? "Skardu" : getActualStartingPoint(),
      travelMode,
      pace: itineraryPace,
      hotelCategory,
      vehicleName,
      specialOccasion: chosenPackage?.type === "honeymoon"
        ? "Honeymoon"
        : chosenPackage?.type === "luxury"
          ? "Luxury tour"
          : undefined,
      durationDays: selectedRoute?.duration,
      hotelId,
      roomId,
      multiCityHotels: effectiveMultiCityHotels,
      singleCityHotelStays: supportsMultipleHotelsInSingleCity || supportsMultipleHotelsInCustomSingleCity
        ? singleCityHotelStays
        : undefined,
      customCityHotelStays: usesKashmirCustomStays ? kashmirHotelStaysForPlanner : undefined,
      routeLegs: roadRoute?.legs.map(({ from, to, distanceKm, durationSeconds }) => ({
        from,
        to,
        distanceKm,
        durationSeconds,
      })),
      presetDays: selectedRoute?.dayByDayItinerary?.map(({ day, title, description }) => ({ day, title, description })),
      packageItinerary: selectedRoute?.itinerary,
      jeepRideNames: selectedPackageJeepRides.map((ride) => ride.name),
      jeepAddonIds: selectedPackageJeepAddons.map((addon) => addon.id),
      travelerCount: adults + kids,
    };
  })();
  const attractionRouteGroupsKey = JSON.stringify(getItineraryAttractionRouteGroups(itineraryConfiguration));
  const currentAttractionRouteResult = attractionRouteResult?.itineraryKey === attractionRouteGroupsKey
    ? attractionRouteResult
    : null;
  const attractionRoutesPending = attractionRouteGroupsKey !== "[]" && !currentAttractionRouteResult;
  const attractionRouteError = currentAttractionRouteResult?.error ?? "";

  useEffect(() => {
    const requestId = ++attractionRouteRequestRef.current;
    const routeGroups: unknown = JSON.parse(attractionRouteGroupsKey);
    if (!isAttractionRouteGroups(routeGroups) || routeGroups.length === 0) return;

    const controller = new AbortController();
    const timeout = window.setTimeout(() => {
      void fetch("/api/transport/attraction-routes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ routes: routeGroups }),
        signal: controller.signal,
      })
        .then(async (response) => {
          const responseText = await response.text();
          let body: unknown = null;
          try {
            body = JSON.parse(responseText);
          } catch {
            body = null;
          }
          if (attractionRouteRequestRef.current !== requestId) return;
          const payload = isRecord(body) ? body : null;
          if (!response.ok) {
            setAttractionRouteResult({
              itineraryKey: attractionRouteGroupsKey,
              routeLegs: [],
              error: typeof payload?.error === "string"
                ? payload.error
                : `Attraction route request failed (HTTP ${response.status}).`,
            });
            return;
          }
          if (!isAttractionRouteResponse(body)) {
            console.error("Attraction route API returned an invalid response", {
              status: response.status,
              responsePreview: responseText.slice(0, 500),
            });
            setAttractionRouteResult({
              itineraryKey: attractionRouteGroupsKey,
              routeLegs: [],
              error: "Attraction route estimates returned an unexpected response.",
            });
            return;
          }
          setAttractionRouteResult({
            itineraryKey: attractionRouteGroupsKey,
            routeLegs: body.routes.flatMap((route) => route.legs),
            error: "",
          });
        })
        .catch((error: unknown) => {
          if (controller.signal.aborted || attractionRouteRequestRef.current !== requestId) return;
          console.error("Attraction route request failed before a valid API response was received", error);
          setAttractionRouteResult({
            itineraryKey: attractionRouteGroupsKey,
            routeLegs: [],
            error: "Could not reach the attraction routing service. Local drive times have not been estimated.",
          });
        });
    }, 350);

    return () => {
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [attractionRouteGroupsKey]);

  const generatedItineraryConfiguration: ItineraryGeneratorInput = {
    ...itineraryConfiguration,
    attractionRouteLegs: currentAttractionRouteResult?.routeLegs ?? [],
  };
  const generatedItinerary = generateItinerary(generatedItineraryConfiguration);

  const journeyLabel = isCustomCitySelection()
    ? effectiveSelectedCities.join(" + ") || "Custom itinerary"
    : selectedRoute?.name || "Your selected route";
  const activeInspiration = plannerInspirations.find((destination) => destination.city === activePlannerDestination) ?? plannerInspirations[0];
  const journeyWhatsAppMessage = [
    "Hi Hodophile, I would like to plan this journey:",
    `Name: ${customerName || "Not provided"}`,
    `Phone: ${customerPhone || "Not provided"}`,
    `Travel date: ${tripDate || "To be confirmed"}`,
    `Customer departure city: ${getActualStartingPoint() || "Not selected"}`,
    ...(isSkarduPackage ? [`Tour itinerary: ${skarduRoutePlanDescription}`] : []),
    `Destinations: ${journeyLabel}`,
    `Adults: ${adults}`,
    `Kids: ${kids}${kids > 0 ? ` (ages: ${kidsAges.filter(Boolean).join(", ") || "not provided"})` : ""}`,
    `Travel mode: ${travelMode === "air" ? "By air" : "By road"}`,
    ...(travelMode === "air"
      ? [
          "Arrival & Departure Hub: Skardu",
          "Air Tickets: NOT INCLUDED",
          "Air tickets to and from Skardu are not included in this quotation. Customers are responsible for arranging their own flight tickets.",
        ]
      : []),
    `Vehicle: ${vehicleName || "Not selected"}`,
    `Hotels and rooms: ${summaryHotelDetails.join(" | ") || "Not selected"}`,
    `Nights: ${configuredSummaryStops.filter((stop) => (stop.nights ?? 0) > 0).map((stop) => `${stop.name} ${stop.nights} night${stop.nights === 1 ? "" : "s"}`).join(" | ") || "To be planned"}`,
    `Pace: ${itineraryPace}`,
    "Personalized day-by-day plan:",
    ...generatedItinerary.days.map((day) => {
      const activities = [...day.morning, ...day.afternoon, ...day.evening]
        .filter((activity) => activity.kind !== "meal")
        .map((activity) => activity.title);
      return `Day ${day.dayNumber} · ${day.title}: ${activities.join(", ") || "Flexible time"}${day.overnight ? ` · Overnight: ${day.overnight.location}${day.overnight.hotelName ? ` at ${day.overnight.hotelName}` : ""}` : ""}`;
    }),
    `Package: ${chosenPackage?.label || selectedRoute?.name || "Custom itinerary"}`,
    ...(quotation?.promotion ? [`Promo Code: ${quotation.promotion.code}`, `Discount: ${quotation.promotion.discountPercent}%`, `Discount Amount: ${formatPKR(quotation.promotion.discountAmount)}`, `Original Total: ${formatPKR(quotation.promotion.originalPrice)}`] : []),
    `Estimated quotation: ${quotation ? formatPKR(quotation.totalCost + offRouteChargePKR) : "Pending"}`,
    `Route notes: ${isSkarduPackage ? skarduRoutePlanDescription : preplannedRoute?.itinerary || selectedRoute?.itinerary || (usesSeasonalRoadStopovers ? seasonalRoadStopoverDescription : "No additional route notes listed.")}`,
  ].join("\n");

  useEffect(() => {
    const hasJustGeneratedQuotation = !previousQuotationRef.current && quotation;
    previousQuotationRef.current = quotation;

    if (!hasJustGeneratedQuotation) return;

    setShowCelebration(true);
    const timeout = setTimeout(() => setShowCelebration(false), 1800);
    return () => clearTimeout(timeout);
  }, [quotation]);

  return (
    <div className="relative isolate flex min-h-screen items-center justify-center overflow-x-hidden bg-[radial-gradient(ellipse_at_12%_8%,rgba(252,192,0,0.38),transparent_28%),radial-gradient(ellipse_at_88%_18%,rgba(190,128,0,0.3),transparent_30%),radial-gradient(ellipse_at_72%_82%,rgba(252,192,0,0.22),transparent_32%),radial-gradient(ellipse_at_8%_78%,rgba(112,76,0,0.28),transparent_30%),linear-gradient(135deg,#080808_0%,#211906_38%,#100f0b_68%,#080808_100%)] px-4 pb-28 pt-8 sm:px-6 lg:px-0">
      <div className="make-my-trip-form relative z-10 mx-auto w-full max-w-7xl">
        <style>{`
          .make-my-trip-form input,
          .make-my-trip-form select,
          .make-my-trip-form textarea {
            transition: all 220ms ease;
            box-sizing: border-box;
            min-width: 0;
          }
          .make-my-trip-form input:hover,
          .make-my-trip-form select:hover,
          .make-my-trip-form textarea:hover {
            transform: translateY(-1px);
            border-color: #fcc000;
            box-shadow: 0 0 0 6px rgba(252,192,0,0.06);
          }
          .make-my-trip-form input:focus,
          .make-my-trip-form select:focus,
          .make-my-trip-form textarea:focus {
            transform: none;
            border-color: #fcc000;
            box-shadow: 0 0 0 6px rgba(252,192,0,0.08);
          }

          @keyframes glow-pulse {
            0%, 100% { box-shadow: 0 0 0 0 rgba(252, 192, 0, 0.3); }
            50% { box-shadow: 0 0 0 8px rgba(252, 192, 0, 0); }
          }
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          @keyframes confetti {
            0% { transform: translateY(0) rotate(0deg); opacity: 1; }
            100% { transform: translateY(40px) rotate(360deg); opacity: 0; }
          }
          @keyframes fast-blink {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.5; }
          }
          .glow-focus:focus { 
            animation: glow-pulse 1.5s infinite;
            border-color: #fcc000;
          }
          .spinner { animation: spin 1s linear infinite; }
          .confetti-piece { animation: confetti 2s ease-in forwards; }
          .blink-fast { animation: fast-blink 0.6s ease-in-out infinite; }
        `}</style>

        <div className="relative overflow-hidden rounded-[28px] border border-[#FCC000]/45 bg-[radial-gradient(ellipse_at_0%_0%,rgba(252,192,0,0.2),transparent_35%),radial-gradient(ellipse_at_100%_100%,rgba(154,103,0,0.22),transparent_38%),linear-gradient(145deg,#241d0d_0%,#111_48%,#191306_100%)] p-4 shadow-[0_28px_80px_rgba(0,0,0,0.45),0_0_45px_rgba(252,192,0,0.12)] sm:p-7 lg:p-9">
            {plannerSourceMessage ? (
              <p role="status" className="mb-5 rounded-xl border border-black/15 bg-white/85 px-4 py-3 text-sm font-medium text-stone-900">
                {plannerSourceMessage}
              </p>
            ) : null}


          {/* Celebration Animation */}
          {showCelebration && (
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
              {Array.from({ length: 10 }).map((_, i) => (
                <div
                  key={i}
                  className="confetti-piece fixed w-2 h-2 bg-[#fcc000] rounded-full"
                  style={{
                    left: `${((i * 37) % 100)}%`,
                    top: '50%',
                    animationDelay: `${i * 0.1}s`,
                  }}
                />
              ))}
            </div>
          )}

          <section aria-labelledby="planner-inspiration-heading" className="theme-preserve-dark relative isolate mb-6 min-h-[30rem] overflow-hidden rounded-[22px] bg-stone-950 sm:min-h-[34rem]">
            <AnimatePresence initial={false} mode="sync">
              <motion.div
                key={activeInspiration.city}
                initial={reduceMotion ? { opacity: 1 } : { opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.7, ease: "easeOut" }}
                className="absolute inset-0"
              >
                <Image
                  src={activeInspiration.image}
                  alt=""
                  fill
                  loading="eager"
                  sizes="(max-width: 768px) 100vw, 1280px"
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-black/65 via-black/30 to-transparent" />
            <div className="relative z-10 flex min-h-[30rem] flex-col justify-between p-6 sm:min-h-[34rem] sm:p-10 lg:p-12">
              <div className="max-w-2xl">
                <p className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-black/20 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#ffd84d] backdrop-blur-sm">
                  <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                  Hodophile · Journey builder
                </p>
                <h2 id="planner-inspiration-heading" className="mt-5 font-serif text-3xl font-medium leading-[1.05] !text-white drop-shadow sm:text-4xl lg:text-5xl">
                  Design a journey that feels like yours.
                </h2>
                <p aria-live="polite" className="mt-4 max-w-lg text-sm leading-7 !text-white/95 sm:text-base">
                  {activeInspiration.description}
                </p>
                <p className="mt-2 max-w-lg text-sm leading-7 !text-white/95 sm:text-base">
                  Explore routes, tailor your stay, and shape a Pakistan journey with a live estimate at every step.
                </p>
              </div>

              <div className="mt-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] !text-white/80">Choose a place to explore</p>
                  <div className="flex max-w-full gap-2 overflow-x-auto pb-1" role="group" aria-label="Trip inspiration destinations">
                    {plannerInspirations.map((destination) => {
                      const isActive = destination.city === activeInspiration.city;
                      return (
                        <button
                          key={destination.city}
                          type="button"
                          aria-pressed={isActive}
                          onClick={() => setActivePlannerDestination(destination.city)}
                          className={`shrink-0 rounded-full border px-4 py-2.5 text-xs font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fcc000] ${
                            isActive
                              ? "border-[#fcc000] bg-[#fcc000] text-stone-950 shadow-lg shadow-black/20"
                              : "border-white/35 bg-black/20 text-white backdrop-blur-sm hover:border-white hover:bg-white/15"
                          }`}
                        >
                          {destination.city}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setPlannerStep(1);
                    setStepError("");
                    plannerFormRef.current?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
                  }}
                  className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full bg-[#fcc000] px-6 py-3 text-sm font-bold text-stone-950 shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:bg-[#ffd84d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Start planning
                </button>
              </div>
            </div>
          </section>

          <div className="mb-6">
            <div className="flex flex-wrap items-center justify-center gap-2 md:justify-start">
              {/* Honeymoon Gateway Button with Featured Tours Dropdown */}
              <div ref={honeymoonDropdownRef} className="relative">
                <button
                  type="button"
                  onClick={() => setShowHoneymoonDropdown(!showHoneymoonDropdown)}
                  className="relative inline-flex min-h-10 items-center border border-[#e8d7a3] bg-[#fffdf8] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#6e5200] transition hover:border-[#fcc000] hover:bg-[#fff9e8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8b6b00]"
                >
                  <Heart className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                  Honeymoon Gateway
                </button>
                
                {/* Featured Tours Dropdown */}
                {showHoneymoonDropdown && (
                  <div className="absolute top-full left-1/2 z-50 mt-2 max-h-64 w-[min(24rem,calc(100vw-2rem))] -translate-x-1/2 overflow-y-auto rounded-[16px] border border-[#fcc000]/40 bg-white shadow-[0_8px_30px_rgba(0,0,0,0.15)]">
                    <div className="py-2">
                      {orderedFeaturedTourCards.map((tour) => (
                        <button
                          key={tour.slug}
                          type="button"
                          onClick={() => handleHoneymoonTourSelect(tour.slug)}
                          className="block w-full px-4 py-3 text-left text-sm font-semibold text-black hover:bg-white transition"
                        >
                          {tour.title}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              
              {/* Luxury Planning Button with Dropdown */}
              <div ref={luxuryDropdownRef} className="relative">
                <button
                  type="button"
                  onClick={() => setShowLuxuryDropdown(!showLuxuryDropdown)}
                  className="relative inline-flex min-h-10 items-center border border-[#e8d7a3] bg-[#fffdf8] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#6e5200] transition hover:border-[#fcc000] hover:bg-[#fff9e8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8b6b00]"
                >
                  <span className="inline-flex items-center gap-1.5"><Sparkles className="h-3.5 w-3.5" aria-hidden="true" />Luxury Planning</span>
                </button>
                
                {/* Dropdown Menu */}
                {showLuxuryDropdown && (
                  <div className="absolute top-full left-1/2 z-50 mt-2 w-[min(24rem,calc(100vw-2rem))] -translate-x-1/2 rounded-[16px] border-2 border-[#fcc000] bg-white shadow-[0_8px_30px_rgba(0,0,0,0.15)]">
                    <div className="py-2">
                      {Object.entries(luxuryPackages).map(([key, pkg]) => (
                        <button
                          key={key}
                          type="button"
                          onClick={() => handleLuxuryPackageSelect(key)}
                          className="block w-full px-4 py-3 text-left text-sm font-semibold text-black hover:bg-white transition"
                        >
                          {pkg.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_19rem]">
          <form ref={plannerFormRef} onSubmit={handleSubmit} noValidate className="grid min-w-0 gap-5 scroll-mt-6">
            <TripPlannerProgress
              steps={plannerSteps}
              currentStep={plannerStep}
              completion={formProgress}
              completedSteps={completedPlannerSteps}
              error={stepError}
              onSelectStep={(step) => {
                if (step > 3 && roomCapacityError) {
                  setStepError(roomCapacityError);
                  setPlannerStep(3);
                  return;
                }
                setStepError("");
                setPlannerStep(step);
              }}
            />

            {/* Customer Info */}
            <div hidden={plannerStep !== 5} className="grid grid-cols-1 gap-4 rounded-[24px] border border-[#E8A500] bg-white p-4 shadow-[0_8px_20px_rgba(0,0,0,0.06)] lg:grid-cols-2">
              <label className="grid gap-2 text-sm font-medium text-black">
                <span className="flex items-center gap-2">
                  <User className={LABEL_ICON_CLASS} aria-hidden="true" />
                  <span>Your Name *</span>
                  {customerNameValid && <Check className={VALIDATION_ICON_CLASS} aria-hidden="true" />}
                </span>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Full name"
                  className="glow-focus rounded-[15px] border border-[#DDD] bg-white px-4 py-3 text-sm text-black outline-none transition placeholder:text-stone-500 focus:border-[#FCC000] focus:ring-4 focus:ring-[#FCC000]/20"
                />
              </label>
              <label className="grid gap-2 text-sm font-medium text-black">
                <span className="flex items-center gap-2">
                  <Phone className={LABEL_ICON_CLASS} aria-hidden="true" />
                  <span>WhatsApp Number *</span>
                  {customerPhoneValid && <Check className={VALIDATION_ICON_CLASS} aria-hidden="true" />}
                </span>
                <input
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="+92..."
                  className="glow-focus rounded-[15px] border border-[#f4d77d] bg-white px-4 py-3 text-sm text-black outline-none transition placeholder:text-stone-400 focus:border-[#fcc000] focus:ring-4 focus:ring-[#fcc000]/15"
                />
              </label>
            </div>

            {/* Show preplanned trip details if selected */}
            {selectedPreplannedTrip && preplannedRoute && (
              <div hidden={plannerStep !== 1} className="rounded-[22px] border border-[#f4d77d] bg-white p-4 shadow-[0_8px_22px_rgba(252,192,0,0.06)]">
                <p className="text-sm text-stone-700 font-medium">
                  <span className="inline-flex items-center gap-2">
                    <MapPin className={LABEL_ICON_CLASS} aria-hidden="true" />
                    <strong>{preplannedRoute.name}</strong>
                  </span>
                </p>
                <p className="text-xs text-stone-600 mt-1">Duration: {preplannedRoute.duration} days</p>
                {preplannedRoute.itinerary && (
                  <p className="text-xs text-stone-600 mt-2 italic">
                    {isSkarduPackage ? skarduRoutePlanDescription : preplannedRoute.itinerary}
                  </p>
                )}
                <RouteItineraryPreview
                  days={isSkarduPackage ? undefined : preplannedRoute.dayByDayItinerary}
                  pricing={isSkarduPackage && travelMode === "air" ? undefined : preplannedRoute.packagePricing}
                />
              </div>
            )}

            {/* Trip Details - Always visible */}
            <div hidden={plannerStep !== 1} className="grid gap-4 rounded-[24px] border border-[#FCC000]/55 bg-[radial-gradient(ellipse_at_0%_0%,rgba(252,192,0,0.22),transparent_42%),radial-gradient(ellipse_at_100%_100%,rgba(130,88,0,0.2),transparent_40%),linear-gradient(145deg,#29200c_0%,#19170f_52%,#111_100%)] p-4 shadow-[0_14px_40px_rgba(0,0,0,0.32),inset_0_1px_0_rgba(252,192,0,0.12)]">
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                <label className="grid gap-2 text-sm font-medium text-black">
                  <span className="flex items-center gap-2">
                    <CalendarDays className={LABEL_ICON_CLASS} aria-hidden="true" />
                    <span>Trip Start Date *</span>
                    {tripDateValid && <Check className={VALIDATION_ICON_CLASS} aria-hidden="true" />}
                  </span>
                  <input
                    type="date"
                    required
                    value={tripDate}
                    onChange={(e) => setTripDate(e.target.value)}
                    className="glow-focus rounded-[15px] border border-[#f4d77d] bg-white px-4 py-3 text-sm text-black outline-none transition focus:border-[#fcc000] focus:ring-4 focus:ring-[#fcc000]/15"
                  />
                </label>

                <label className="grid min-w-0 gap-2 text-sm font-medium text-black">
                  <span className="flex items-center gap-2">
                    <Map className={LABEL_ICON_CLASS} aria-hidden="true" />
                    <span>Preplanned Trips</span>
                  </span>
                  <select
                    value={selectedPreplannedTrip}
                    disabled={isPreplannedTripsLocked}
                    onChange={(e) => setSelectedPreplannedTrip(e.target.value)}
                    className="glow-focus w-full min-w-0 rounded-[15px] border border-[#f4d77d] bg-white px-4 py-3 text-sm text-black outline-none transition focus:border-[#fcc000] focus:ring-4 focus:ring-[#fcc000]/15 disabled:cursor-not-allowed disabled:bg-[#f8efc8] disabled:text-stone-400 disabled:opacity-70"
                  >
                    <option value="">Select a preplanned trip (optional)</option>
                    {orderedFeaturedTourCards.map((tour) => (
                      <option key={tour.slug} value={tour.slug}>
                        {tour.title}
                      </option>
                    ))}
                  </select>
                  {isPreplannedTripsLocked && (
                    <p className="mt-2 rounded-[14px] border border-red-300 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                      Remove the selected luxury or honeymoon package first to choose a preplanned trip.
                    </p>
                  )}
                </label>
              </div>

              {/* Show preplanned trip details if selected */}
              {selectedPreplannedTrip && preplannedRoute && (
                <div className="rounded-[22px] border border-[#f4d77d] bg-white p-4 shadow-[0_8px_22px_rgba(252,192,0,0.06)]">
                  <p className="text-sm text-stone-700 font-medium">
                    <span className="inline-flex items-center gap-2">
                      <MapPin className={LABEL_ICON_CLASS} aria-hidden="true" />
                      <strong>{preplannedRoute.name}</strong>
                    </span>
                  </p>
                  <p className="text-xs text-stone-600 mt-1">Duration: {preplannedRoute.duration} days</p>
                  {preplannedRoute.itinerary && (
                    <p className="text-xs text-stone-600 mt-2 italic">
                      {isSkarduPackage ? skarduRoutePlanDescription : preplannedRoute.itinerary}
                    </p>
                  )}
                  <RouteItineraryPreview
                    days={isSkarduPackage ? undefined : preplannedRoute.dayByDayItinerary}
                    pricing={isSkarduPackage && travelMode === "air" ? undefined : preplannedRoute.packagePricing}
                  />
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                <label className="grid gap-2 text-sm font-medium text-black">
                  <span className="flex items-center gap-2">
                    <MapPin className={LABEL_ICON_CLASS} aria-hidden="true" />
                    <span>{travelMode === "air" ? "Your Departure City *" : "Starting Point *"}</span>
                    {startingPointValid && <Check className={VALIDATION_ICON_CLASS} aria-hidden="true" />}
                  </span>
                  <select
                    required
                    value={startingPoint}
                    onChange={(e) => {
                      setStartingPoint(e.target.value);
                      if (e.target.value !== "Other") {
                        setOtherStartingPoint("");
                      }
                    }}
                    className="glow-focus rounded-[15px] border border-[#f4d77d] bg-white px-4 py-3 text-sm text-black outline-none transition focus:border-[#fcc000] focus:ring-4 focus:ring-[#fcc000]/15"
                  >
                    <option value="">Select your starting city...</option>
                    {[
                      "Karachi",
                      "Lahore",
                      "Islamabad",
                      "Multan",
                      "Other",
                    ].map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                  {travelMode === "air" && isSkarduPackage ? (
                    <span className="text-xs font-normal text-stone-600">
                      The tour itself starts at Skardu Airport; this city is kept for your quote.
                    </span>
                  ) : null}
                </label>
                <label className="grid gap-2 text-sm font-medium text-black">
                  <span className="flex items-center gap-2">
                    <Compass className={LABEL_ICON_CLASS} aria-hidden="true" />
                    <span>Tour Type *</span>
                  </span>
                  <select
                    value={tourType}
                    onChange={(e) => setTourType(e.target.value)}
                    className="rounded-[15px] border border-[#f4d77d] bg-white px-4 py-3 text-sm text-black outline-none transition focus:border-[#fcc000] focus:ring-4 focus:ring-[#fcc000]/15"
                  >
                    <option value="private">Private Tour</option>
                  </select>
                </label>
              </div>

              {startingPoint === "Other" && (
                <label className="grid gap-2 text-sm font-medium text-black lg:col-span-2">
                  Enter Starting City *
                  <input
                    required
                    type="text"
                    value={otherStartingPoint}
                    onChange={(e) => setOtherStartingPoint(e.target.value)}
                    placeholder="Type your starting city"
                    className="rounded-[15px] border border-[#f4d77d] bg-white px-4 py-3 text-sm text-black outline-none transition focus:border-[#fcc000] focus:ring-4 focus:ring-[#fcc000]/15"
                  />
                </label>
              )}

              <fieldset className="grid gap-2 text-sm font-medium text-black">
                <legend className="flex items-center gap-2">
                  <PlaneTakeoff className={LABEL_ICON_CLASS} aria-hidden="true" />
                  <span>How would you like to arrive? *</span>
                </legend>
                <div className="grid gap-3 sm:grid-cols-2" role="group" aria-label="Travel mode">
                  {([
                    ["road", "By road", "Overland travel"],
                    ["air", "By air", "Flight-linked arrival"],
                  ] as const).filter(([mode]) => availableTravelModes.includes(mode)).map(([mode, title, detail]) => {
                    const isSelected = travelMode === mode;
                    return (
                      <button
                        key={mode}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setTravelMode(mode)}
                        className={`flex min-h-16 items-center gap-3 border px-4 py-3 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8b6b00] ${isSelected ? "border-[#b98d00] bg-[#fff9e8] ring-1 ring-[#fcc000]/50" : "border-stone-300 bg-white hover:border-[#b98d00]"}`}
                      >
                        {mode === "air" ? <PlaneTakeoff className="h-5 w-5 shrink-0 text-[#8b6b00]" aria-hidden="true" /> : <CarFront className="h-5 w-5 shrink-0 text-[#8b6b00]" aria-hidden="true" />}
                        <span>
                          <span className="block text-sm font-semibold text-stone-950">{title}</span>
                          <span className="mt-0.5 block text-xs text-stone-600">{detail}</span>
                        </span>
                        {isSelected ? <Check className="ml-auto h-4 w-4 shrink-0 text-[#8b6b00]" aria-hidden="true" /> : null}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
              {travelMode === "air" || isSkarduPackage ? (
                <p className="rounded-[12px] border border-[#f4d77d] bg-[#fff9e8] px-3 py-2 text-xs text-stone-700">
                  {skarduRoutePlanDescription}
                </p>
              ) : null}
            </div>

            {/* Individual City Selection - Always visible for private tours */}
            {chosenPackage && (
              <div hidden={plannerStep !== 2} className="rounded-[14px] bg-white border border-[#f4d77d] p-3 mb-4 flex items-center justify-between">
                <div className="text-sm font-medium text-black">Selected Package: {(chosenPackage as any)?.label}</div>
                <div>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedLuxuryPackage(null);
                      setSelectedHoneymoonTour(null);
                      setSelectedPreplannedTrip("");
                      setSelectedCities([]);
                      setShogranStayLocation(null);
                    }}
                    className="rounded-full px-3 py-1 text-sm font-semibold text-[#8a4b00] border border-[#8a4b00] bg-white hover:bg-[#fff3db]"
                  >
                    Remove
                  </button>
                </div>
              </div>
            )}

            <fieldset hidden={plannerStep !== 2} className="mb-4 grid gap-2 rounded-[16px] border border-[#f4d77d] bg-white p-4">
              <legend className="px-1 text-xs font-semibold uppercase tracking-[0.12em] text-stone-700">Preferred itinerary pace</legend>
              <div className="grid gap-2 sm:grid-cols-3">
                {([
                  ["relaxed", "Relaxed", "Fewer stops with more room to rest."],
                  ["balanced", "Balanced", "A moderate mix of sightseeing and breaks."],
                  ["adventure", "Adventure", "More sightseeing when time and access allow."],
                ] as const).map(([pace, label, description]) => (
                  <button
                    key={pace}
                    type="button"
                    aria-pressed={itineraryPace === pace}
                    onClick={() => setItineraryPace(pace)}
                    className={`min-h-16 border px-3 py-2 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8b6b00] ${
                      itineraryPace === pace
                        ? "border-[#b98d00] bg-[#fff9e8] ring-1 ring-[#fcc000]/50"
                        : "border-stone-300 bg-white hover:border-[#b98d00]"
                    }`}
                  >
                    <span className="block text-xs font-semibold text-stone-950">{label}</span>
                    <span className="mt-1 block text-[10px] leading-4 text-stone-600">{description}</span>
                  </button>
                ))}
              </div>
            </fieldset>

            <div hidden={plannerStep !== 2} className={`rounded-[20px] border border-[#f4d77d] bg-white p-4 shadow-[0_8px_20px_rgba(252,192,0,0.06)] ${chosenPackage ? 'hidden' : ''}`}>
              <p className="text-sm font-semibold text-[#6e5200] mb-4">
                Select Destination Cities (Multiple Allowed) *
              </p>
              <p className="mb-3 text-xs text-[#8a6a12]">
                {travelMode === "air"
                  ? "By Air destinations are limited to Skardu, Hunza, Astore, and Fairy Meadows. Ground travel starts and ends in Skardu."
                  : "Minimum night requirements are applied automatically. Destinations with 0 nights are day trips with no hotel cost."}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                {sortedCitiesWithHotels.filter((city) => city !== "Malam Jabba").map((city) => {
                  const blockedByDestinationGroup =
                    !selectedCities.includes(city) && isDestinationSelectionLocked(selectedCities, city);
                  const blockedByStopoverRule = isExcludedRoadStopover(selectedCities, city);
                  const willAllow = !blockedByDestinationGroup && !blockedByStopoverRule && (selectedCities.includes(city) ||
                    (travelMode === "air"
                      ? isAirDestination(city)
                      : isValidCustomRoute(
                        getActualStartingPoint(),
                        excludeConflictingRoadStopovers(
                          withRequiredCustomDestinations([...selectedCities, city]),
                        ),
                      )));
                  const cardDetails = destinationCardDetails[city];
                  return (
                    <label
                      key={city}
                      className={`group theme-preserve-dark relative isolate flex min-h-28 items-end overflow-hidden border bg-stone-700 transition focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#8b6b00] ${willAllow ? 'cursor-pointer border-stone-300 hover:border-[#fcc000]' : 'cursor-not-allowed border-stone-300 opacity-55'} ${effectiveSelectedCities.includes(city) ? 'ring-2 ring-[#fcc000]' : ''}`}
                      title={blockedByDestinationGroup ? "Choose destinations from either the northern group or the western group; Naran and Shogran can be added to either." : blockedByStopoverRule ? "Unavailable as a stopover with this destination selection" : willAllow ? undefined : "Off-route combination"}
                    >
                      {cardDetails.image ? (
                        <Image
                          src={cardDetails.image}
                          alt=""
                          fill
                          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 220px"
                          className="-z-10 object-cover transition duration-500 group-hover:scale-[1.03]"
                        />
                      ) : null}
                      <span className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" aria-hidden="true" />
                      <input
                        type="checkbox"
                        checked={effectiveSelectedCities.includes(city)}
                        onChange={() => toggleCitySelection(city)}
                        disabled={!willAllow}
                        className={`relative z-10 ml-3 mb-3 h-4 w-4 accent-[#fcc000] ${willAllow ? 'cursor-pointer' : 'cursor-not-allowed'}`}
                      />
                      <span className="relative z-10 min-w-0 flex-1 pb-2 pr-2 text-white">
                        <span className="block text-xs font-semibold leading-tight !text-white sm:text-sm">{city}</span>
                        <span className="mt-1 block text-[9px] leading-tight !text-white/95 sm:text-[10px]">{cardDetails.description}</span>
                      </span>
                    </label>
                  );
                })}
              </div>
              {effectiveSelectedCities.length > 0 && (
                <div className="mt-3 space-y-2 text-xs text-[#6e5200]">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="max-w-full break-words">Selected: {effectiveSelectedCities.join(", ")}</div>
                    {shouldAutoIncludeIslamabad() && (
                      <div className="ml-0 max-w-full break-words text-sm text-stone-700 sm:ml-4">Automatically added: <span className="font-semibold">Islamabad (2 nights)</span></div>
                    )}
                  </div>
                  {shouldExcludeRoadStopovers(selectedCities) ? (
                    <p role="status" className="text-xs text-stone-600">
                      Naran, Chilas, and Besham stopovers are excluded for these selected destinations.
                    </p>
                  ) : null}
                  {shouldAutoIncludeIslamabad() && (
                    <div className="mt-2 rounded-[14px] bg-[#fff2c8] border border-[#f4d77d] p-3 text-sm text-black flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0 max-w-full">
                        <div className="font-medium">Islamabad (2 nights) added automatically</div>
                        <div className="text-xs text-stone-700">We added Islamabad because your starting city requires an Islamabad stay. You can change nights or select Islamabad hotel below.</div>
                      </div>
                      <div className="ml-0 sm:ml-4 shrink-0">
                        <button
                          type="button"
                          onClick={() => setHideAutoIslamabad(true)}
                          className="rounded-full px-3 py-1 text-sm font-semibold text-[#8a4b00] border border-[#8a4b00] bg-white hover:bg-[#fff3db]"
                        >
                          Remove Islamabad
                        </button>
                      </div>
                    </div>
                  )}
                  <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                    {effectiveSelectedCities.map((city) => {
                      const minimumNights = getMinimumCustomCityNights(city, selectedCities);
                      const nights = effectiveCustomCityNights[city] ?? minimumNights;

                      return (
                        <div key={city} className="flex min-h-16 items-center justify-between gap-3 border border-stone-200 bg-[#fffdf8] px-3 py-2 text-stone-950">
                          <span className="min-w-0">
                            <span className="block truncate text-[11px] font-semibold uppercase tracking-wide text-stone-800">{city}</span>
                            <span className="mt-0.5 block text-[10px] text-stone-500">
                              {nights === 0 ? "Day trip · transport only" : `${nights} night${nights === 1 ? "" : "s"}`}
                            </span>
                            {city === "Malam Jabba" ? (
                              <span className="mt-0.5 block text-[10px] font-medium text-[#8b6b00]">
                                At least 1 night is required.
                              </span>
                            ) : null}
                          </span>
                          <div className="flex shrink-0 items-center gap-1">
                            {selectedCities.length > 1 && selectedCities.includes(city) ? (
                              <span className="mr-1 flex flex-col gap-0.5">
                                <button
                                  type="button"
                                  aria-label={`Move ${city} earlier in the route`}
                                  disabled={selectedCities.indexOf(city) === 0}
                                  onClick={() => moveSelectedCity(city, -1)}
                                  className="flex h-5 w-6 items-center justify-center rounded border border-stone-300 text-stone-700 hover:border-[#b98d00] disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                  <ArrowUp className="h-3 w-3" aria-hidden="true" />
                                </button>
                                <button
                                  type="button"
                                  aria-label={`Move ${city} later in the route`}
                                  disabled={selectedCities.indexOf(city) === selectedCities.length - 1}
                                  onClick={() => moveSelectedCity(city, 1)}
                                  className="flex h-5 w-6 items-center justify-center rounded border border-stone-300 text-stone-700 hover:border-[#b98d00] disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                  <ArrowDown className="h-3 w-3" aria-hidden="true" />
                                </button>
                              </span>
                            ) : null}
                            <button
                              type="button"
                              aria-label={`Remove one night in ${city}`}
                              disabled={nights <= minimumNights}
                              onClick={() => setCustomCityNights((current) => ({
                                ...current,
                                [city]: Math.max(minimumNights, (current[city] ?? minimumNights) - 1),
                              }))}
                              className="h-9 w-9 border border-stone-300 text-lg leading-none text-stone-800 transition hover:border-[#b98d00] disabled:cursor-not-allowed disabled:text-stone-400"
                            >-</button>
                            <span aria-live="polite" className="w-6 text-center text-sm font-semibold tabular-nums">{nights}</span>
                            <button
                              type="button"
                              aria-label={`Add one night in ${city}`}
                              onClick={() => setCustomCityNights((current) => ({
                                ...current,
                                [city]: (current[city] ?? minimumNights) + 1,
                              }))}
                              className="h-9 w-9 border border-stone-300 text-lg leading-none text-stone-800 transition hover:border-[#b98d00]"
                            >+</button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  {!isInvalidCombination ? (
                    <div className="mt-4 border-t border-stone-200 pt-4">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8b6b00]">Why this route works</p>
                      <ul className="mt-2 grid gap-2 text-xs text-stone-700 sm:grid-cols-2">
                        <li className="flex items-start gap-2"><Check aria-hidden="true" className="h-4 w-4 shrink-0 text-[#8b6b00]" /><span>Selected sequence passes route validation.</span></li>
                        {usesSeasonalRoadStopovers ? <li className="flex items-start gap-2"><Check aria-hidden="true" className="h-4 w-4 shrink-0 text-[#8b6b00]" /><span>{seasonalRoadStopoverDescription.replace(/^By road, /, "")}</span></li> : null}
                        {summaryNights > 0 ? <li className="flex items-start gap-2"><Check aria-hidden="true" className="h-4 w-4 shrink-0 text-[#8b6b00]" /><span>{summaryNights} hotel nights are currently assigned.</span></li> : null}
                        {vehicleName ? <li className="flex items-start gap-2">{isVehicleSuitable(vehicleName, totalGuests) ? <Check aria-hidden="true" className="h-4 w-4 shrink-0 text-[#8b6b00]" /> : <span aria-hidden="true" className="font-bold text-[#8b6b00]">!</span>}<span>{isVehicleSuitable(vehicleName, totalGuests) ? `${vehicleName} fits the current group size.` : `${vehicleName} is not suitable for ${totalGuests} travellers.`}</span></li> : null}
                      </ul>
                    </div>
                  ) : null}
                </div>
              )}
            </div>

            {availablePackageJeepRides.length > 0 ? (
              <fieldset
                hidden={plannerStep !== 2}
                className="rounded-[20px] border border-[#f4d77d] bg-white p-4 shadow-[0_8px_20px_rgba(252,192,0,0.06)]"
              >
                <legend className="px-2 text-sm font-semibold text-[#6e5200]">Optional jeep rides</legend>
                <p className="mb-3 text-xs text-stone-600">
                  Select any rides to include in your package. Rates are per jeep for up to 6 travelers.
                </p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {availablePackageJeepRides.map((ride) => (
                    <label
                      key={ride.id}
                      className="flex cursor-pointer items-start gap-3 border border-stone-200 bg-[#fffdf8] p-3 hover:border-[#b98d00]"
                    >
                      <input
                        type="checkbox"
                        checked={selectedPackageJeepRideIds.includes(ride.id)}
                        onChange={() => setSelectedPackageJeepRideIds((current) =>
                          current.includes(ride.id)
                            ? current.filter((id) => id !== ride.id)
                            : [...current, ride.id],
                        )}
                        className="mt-1 h-4 w-4 accent-[#fcc000]"
                      />
                      <span>
                        <span className="block text-sm font-semibold text-stone-900">{ride.name}</span>
                        <span className="mt-1 block text-xs text-stone-600">{formatPKR(ride.pricePerJeep)} per jeep</span>
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
            ) : null}

            {plannerStep === 2 && airDestinationError ? (
              <p role="alert" className="rounded-lg border border-red-300 bg-red-50 px-3 py-2 text-sm font-medium text-red-700">
                {airDestinationError}
              </p>
            ) : null}

            {/* Invalid Combination Alert */}
            {isInvalidCombination && selectedCities.length > 0 && (
              <div hidden={plannerStep !== 2} className="border-l-2 border-[#c49300] bg-[#fffdf8] p-4">
                <div>
                  <p className="text-sm font-semibold text-stone-950">This route needs a little adjustment.</p>
                  <p className="mt-1 text-sm leading-6 text-stone-700">
                    One or more legs in the selected sequence are not supported by the current route data. Try changing your starting city or removing a stop; enabled destination cards reflect the available route connections.
                  </p>
                </div>
              </div>
            )}

            <div hidden={plannerStep !== 4} className="grid gap-4">
            {/* Hotel Category Selection */}
            </div>

            <div hidden={plannerStep !== 4} className="grid gap-4">
            <fieldset className="grid gap-3 text-sm font-medium text-black">
              <legend className="mb-1 flex items-center gap-2">
                <HotelIcon className={LABEL_ICON_CLASS} aria-hidden="true" />
                <span>Choose your stay category *</span>
              </legend>
              <div className="grid gap-2 sm:grid-cols-3" role="group" aria-label="Hotel category">
                {([
                  ["standard", "Standard", "Standard room options"],
                  ["deluxe", "Deluxe", "Deluxe room options"],
                  ["executive", "Executive", "Executive room options"],
                ] as const).map(([category, title, detail]) => {
                  const isSelected = hotelCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setHotelCategory(category)}
                      className={`flex min-h-16 items-center justify-between gap-2 border px-3 py-3 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8b6b00] ${isSelected ? "border-[#b98d00] bg-[#fff9e8] ring-1 ring-[#fcc000]/50" : "border-stone-300 bg-white hover:border-[#b98d00]"}`}
                    >
                      <span>
                        <span className="block text-xs font-semibold text-stone-950">{title}</span>
                        <span className="mt-0.5 block text-[10px] text-stone-600">{detail}</span>
                      </span>
                      {isSelected ? <Check className="h-4 w-4 shrink-0 text-[#8b6b00]" aria-hidden="true" /> : null}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Hotel & Vehicle Selection */}
            {usesKashmirCustomStays ? (
              <div className="mb-4 rounded-[15px] border border-[#f4d77d] bg-white p-4">
                <p className="mb-1 inline-flex items-center gap-2 text-sm font-semibold text-[#6e5200]">
                  <HotelIcon className={LABEL_ICON_CLASS} aria-hidden="true" />
                  <span>Select a Kashmir stay for each night</span>
                </p>
                <p className="mb-4 text-xs text-stone-600">
                  Night one must be in Keran or Neelum. Later nights can be in Keran, Neelum, Sharda, or Arangkel{isTaobatAvailable(selectedTripMonth) ? ", or Taobat" : ""}.
                </p>
                <div className="space-y-4">
                  {kashmirHotelStaysForPlanner.map((stay, index) => {
                    const hotelsForStay = getKashmirHotelsForLocation(stay.location, hotelCategory, Boolean(selectedLuxuryPackage));
                    const selectedHotel = hotelsForStay.find((hotel) => hotel.id === stay.hotelId);
                    const availableLocations = getKashmirStayLocations(index + 1, selectedTripMonth);
                    return (
                      <div key={`kashmir-night-${index + 1}`} className="rounded-[10px] border border-[#f4d77d] bg-[#fffdf8] p-3">
                        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#6e5200]">Night {index + 1}</p>
                        <div className="grid items-start gap-3 lg:grid-cols-3">
                          <label className="grid min-w-0 content-start gap-2 text-sm font-medium text-black">
                            Stay location *
                            <select
                              required
                              value={stay.location}
                              onChange={(event) => {
                                const nextLocation = availableLocations.find((location) => location === event.target.value);
                                if (!nextLocation) return;
                                setKashmirHotelStays(
                                  kashmirHotelStaysForPlanner.map((currentStay, currentIndex) =>
                                    currentIndex === index
                                      ? makeKashmirHotelStay(nextLocation, currentStay, hotelCategory, Boolean(selectedLuxuryPackage))
                                      : currentStay
                                  )
                                );
                              }}
                              className="h-10 w-full rounded-[10px] border border-[#f4d77d] bg-white px-3 py-2 text-sm text-black outline-none focus:border-[#fcc000] focus:ring-4 focus:ring-[#fcc000]/15"
                            >
                              {availableLocations.map((location) => (
                                <option
                                  key={location}
                                  value={location}
                                  disabled={getKashmirHotelsForLocation(location, hotelCategory, Boolean(selectedLuxuryPackage)).length === 0}
                                >
                                  {location}
                                </option>
                              ))}
                            </select>
                          </label>
                          <div className="grid min-w-0 content-start gap-2 text-sm font-medium text-black lg:col-span-2">
                            <span>Hotel *</span>
                            <HotelCardPicker
                              hotels={hotelsForStay}
                              selectedHotelId={stay.hotelId}
                              label={`Kashmir night ${index + 1} ${stay.location} hotel options`}
                              onSelect={(nextHotelId) => {
                                const nextHotel = hotelsForStay.find((hotel) => hotel.id === nextHotelId);
                                setKashmirHotelStays(
                                  kashmirHotelStaysForPlanner.map((currentStay, currentIndex) =>
                                    currentIndex === index
                                      ? {
                                          ...currentStay,
                                          hotelId: nextHotelId,
                                          roomId: nextHotel ? selectRoomByCategory(nextHotel.rooms, hotelCategory) : "",
                                        }
                                      : currentStay
                                  )
                                );
                              }}
                            />
                          </div>
                        </div>
                        <label className="mt-3 grid w-full max-w-md content-start gap-2 text-sm font-medium text-black">
                          Room type *
                          <select
                            required
                            value={stay.roomId}
                            disabled={!selectedHotel}
                            onChange={(event) =>
                              setKashmirHotelStays(
                                kashmirHotelStaysForPlanner.map((currentStay, currentIndex) =>
                                  currentIndex === index
                                    ? { ...currentStay, roomId: event.target.value }
                                    : currentStay
                                )
                              )
                            }
                            className="h-10 w-full rounded-[10px] border border-[#f4d77d] bg-white px-3 py-2 text-sm text-black outline-none focus:border-[#fcc000] focus:ring-4 focus:ring-[#fcc000]/15 disabled:bg-[#f8efc8] disabled:text-stone-500"
                          >
                            <option value="">Select room...</option>
                            {selectedHotel?.rooms
                              .filter((room) => room.name.toLowerCase().includes(hotelCategory))
                              .map((room) => (
                                <option key={room.name} value={room.name}>{formatRoomOptionLabel(room)}</option>
                              ))}
                          </select>
                        </label>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : null}
            {isPackageRoute() && !isMultiCityTour() ? (
              <div className="grid gap-4 grid-cols-1 xl:grid-cols-2">
                <div className="grid min-w-0 gap-2 text-sm font-medium text-black">
                  <span>Select Hotel *</span>
                  <HotelCardPicker
                    hotels={availableHotels}
                    selectedHotelId={hotelId}
                    label="Hotel options for selected route"
                    onSelect={setHotelId}
                  />
                </div>

                <label className="grid gap-2 text-sm font-medium text-black min-w-0 z-50 overflow-hidden">
                  Room Type *
                  <select
                    required
                    value={roomId}
                    onChange={(e) => setRoomId(e.target.value)}
                    disabled={!hotelId}
                    className="rounded-[15px] border border-[#f4d77d] bg-white px-4 py-3 text-sm text-black outline-none transition focus:border-[#fcc000] focus:ring-4 focus:ring-[#fcc000]/15 disabled:bg-[#f8efc8] disabled:text-stone-500 appearance-none w-full overflow-hidden text-ellipsis"
                  >
                    <option value="">
                      {!hotelId ? "Select hotel first" : availableRooms.length === 0 ? "No rooms available" : "Choose a room..."}
                    </option>
                    {availableRooms.map((room: any) => (
                      <option key={room.name} value={room.name}>
                        {formatRoomOptionLabel(room)}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            ) : isPackageRoute() && isMultiCityTour() ? (
              <div className="rounded-[15px] border border-[#f4d77d] bg-white p-4">
                <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#6e5200] mb-4">
                  <HotelIcon className={LABEL_ICON_CLASS} aria-hidden="true" />
                  <span>Select Hotels for Each City</span>
                </p>
                {getVisibleMultiCityConfig(routeId)?.cities.map((city) => {
                  let hotelsForCity = getHotelsForRouteCity(routeId, city);
                  if (selectedLuxuryPackage) {
                    hotelsForCity = hotelsForCity.filter((h) => h.rooms?.some((r) => /executive/i.test(r.name)));
                  }
                  // Filter by selected category
                  hotelsForCity = filterHotelsByCategory(hotelsForCity, hotelCategory);
                  const currentSelection = effectiveMultiCityHotels[city];
                  const selectedHotel = hotelsForCity.find((h) => h.id === currentSelection?.hotelId);

                  return (
                    <div
                      key={city}
                      className="mb-4 pb-4 border-b border-[#f4d77d] last:border-b-0 rounded-[10px] bg-white p-3"
                    >
                      <p className="text-xs uppercase tracking-widest text-[#6e5200] mb-3 font-semibold">
                        {city}
                      </p>
                      <div className="grid gap-3 grid-cols-1 lg:grid-cols-2">
                        <div className="grid gap-2 text-sm font-medium text-black">
                          <span>Hotel *</span>
                          <HotelCardPicker
                            hotels={hotelsForCity}
                            selectedHotelId={currentSelection?.hotelId || ""}
                            label={`${city} hotel options`}
                            onSelect={(nextHotelId) =>
                              setMultiCityHotels({
                                ...multiCityHotels,
                                [city]: {
                                  ...currentSelection,
                                  hotelId: nextHotelId,
                                  roomId: "",
                                },
                              })
                            }
                          />
                        </div>

                        <label className="grid gap-2 text-sm font-medium text-black overflow-hidden">
                          Room Type *
                          <select
                            required
                            value={currentSelection?.roomId || ""}
                            onChange={(e) =>
                              setMultiCityHotels({
                                ...multiCityHotels,
                                [city]: {
                                  ...currentSelection,
                                  roomId: e.target.value,
                                },
                              })
                            }
                            disabled={!currentSelection?.hotelId}
                            className="rounded-[10px] border border-[#f4d77d] bg-white px-3 py-2 text-sm text-black outline-none transition focus:border-[#fcc000] focus:ring-4 focus:ring-[#fcc000]/15 disabled:bg-[#f8efc8] disabled:text-stone-500 overflow-hidden text-ellipsis"
                          >
                            <option value="">Select room...</option>
                            {selectedHotel?.rooms
                              .filter((r) => !selectedLuxuryPackage || /executive/i.test(r.name))
                              .filter((r) => r.name.toLowerCase().includes(hotelCategory.toLowerCase()))
                              .map((room: any) => (
                                <option key={room.name} value={room.name}>
                                  {formatRoomOptionLabel(room)}
                                </option>
                              ))}
                          </select>
                        </label>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : supportsMultipleHotelsInSingleCity ? (
              <div className="rounded-[15px] border border-[#f4d77d] bg-white p-4">
                <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#6e5200]">
                      <HotelIcon className={LABEL_ICON_CLASS} aria-hidden="true" />
                      <span>Select Hotels for {selectedRoute?.city}</span>
                    </p>
                    <p className="text-xs text-[#8a6a12] mt-1">You can split the stay across multiple hotels because this trip is longer than 2 nights.</p>
                  </div>
                  <div className="rounded-full border border-[#f4d77d] bg-white px-3 py-1 text-xs font-semibold text-[#6e5200]">
                    Total nights: {singleCityHotelStays.reduce((sum, stay) => sum + Math.max(0, stay.nights), 0)} / {singleCityNightCount}
                  </div>
                </div>

                <div className="space-y-4">
                  {singleCityHotelStays.map((stay, index) => {
                    const selectedHotel = availableHotels.find((hotel) => hotel.id === stay.hotelId);
                    return (
                      <div key={`${stay.hotelId}-${index}`} className="rounded-[10px] border border-[#f4d77d] bg-white p-3 shadow-sm">
                        <div className="mb-3 flex items-center justify-between gap-2">
                          <p className="text-xs uppercase tracking-widest text-green-800 font-semibold">Stay {index + 1}</p>
                          <div className="flex items-center gap-2">
                            {singleCityHotelStays.length > 1 && (
                              <button
                                type="button"
                                onClick={() => setSingleCityHotelStays((current) => current.filter((_, currentIndex) => currentIndex !== index))}
                                className="rounded-full border border-red-300 px-3 py-1 text-xs font-semibold text-red-700 hover:bg-red-50"
                              >
                                Remove
                              </button>
                            )}
                          </div>
                        </div>
                        <div className="grid gap-3 grid-cols-1 lg:grid-cols-3">
                          <div className="grid gap-2 text-sm font-medium text-black">
                            <span>Hotel *</span>
                            <HotelCardPicker
                              hotels={availableHotels.filter((hotel) => !selectedLuxuryPackage || hotel.rooms?.some((room) => /executive/i.test(room.name)))}
                              selectedHotelId={stay.hotelId}
                              label={`Stay ${index + 1} hotel options`}
                              onSelect={(nextHotelId) => {
                                const nextHotel = availableHotels.find((hotel) => hotel.id === nextHotelId);
                                const roomsToUse = nextHotel && selectedLuxuryPackage ? nextHotel.rooms.filter((room) => /executive/i.test(room.name)) : nextHotel?.rooms || [];
                                const nextRoom = nextHotel ? selectRoomByCategory(roomsToUse, hotelCategory) : "";
                                setSingleCityHotelStays((current) =>
                                  current.map((currentStay, currentIndex) =>
                                    currentIndex === index
                                      ? { ...currentStay, hotelId: nextHotelId, roomId: nextRoom }
                                      : currentStay
                                  )
                                );
                              }}
                            />
                          </div>

                          <label className="grid gap-2 text-sm font-medium text-black overflow-hidden">
                            Room Type *
                            <select
                              required
                              value={stay.roomId}
                              onChange={(e) =>
                                setSingleCityHotelStays((current) =>
                                  current.map((currentStay, currentIndex) =>
                                    currentIndex === index ? { ...currentStay, roomId: e.target.value } : currentStay
                                  )
                                )
                              }
                              disabled={!stay.hotelId}
                              className="rounded-[10px] border border-[#f4d77d] bg-white px-3 py-2 text-sm text-black outline-none transition focus:border-[#fcc000] focus:ring-4 focus:ring-[#fcc000]/15 disabled:bg-[#f8efc8] disabled:text-stone-500 overflow-hidden text-ellipsis"
                            >
                              <option value="">Select room...</option>
                              {selectedHotel?.rooms
                                .filter((r) => !selectedLuxuryPackage || /executive/i.test(r.name))
                                .filter((r) => r.name.toLowerCase().includes(hotelCategory.toLowerCase()))
                                .map((room: any) => (
                                  <option key={room.name} value={room.name}>
                                    {formatRoomOptionLabel(room)}
                                  </option>
                                ))}
                            </select>
                          </label>

                          <label className="grid gap-2 text-sm font-medium text-black">
                            Nights *
                            <input
                              type="number"
                              min="1"
                              value={stay.nights}
                              onChange={(e) =>
                                setSingleCityHotelStays((current) =>
                                  current.map((currentStay, currentIndex) =>
                                    currentIndex === index
                                      ? { ...currentStay, nights: Math.max(1, parseInt(e.target.value) || 1) }
                                      : currentStay
                                  )
                                )
                              }
                              className="rounded-[10px] border border-[#f4d77d] bg-white px-3 py-2 text-sm text-black outline-none transition focus:border-[#fcc000] focus:ring-4 focus:ring-[#fcc000]/15"
                            />
                          </label>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-4 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setSingleCityHotelStays((current) => [
                        ...current,
                        { hotelId: "", roomId: "", nights: 1 },
                      ])
                    }
                    className="rounded-[10px] border border-[#f4d77d] bg-white px-4 py-2 text-sm font-semibold text-[#6e5200] hover:bg-[#fffdf3]"
                  >
                    + Add Another Hotel
                  </button>
                  <p className="text-xs text-green-800">Total nights must equal {singleCityNightCount} to generate the quotation.</p>
                </div>
              </div>
            ) : selectedLuxuryPackage ? (
              <div className="rounded-[15px] border border-[#7f5a00]/30 bg-[#fffef7] p-4 shadow-[0_4px_12px_rgba(0,0,0,0.05)]">
                <p className="inline-flex items-center gap-2 text-sm font-bold text-[#7f5a00] mb-4">
                  <HotelIcon className={LABEL_ICON_CLASS} aria-hidden="true" />
                  <span>Executive Hotels for Each City</span>
                </p>
                {selectedCities.map((city) => {
                  let hotelsForCity = getHotelsByCity(city);
                  if (selectedLuxuryPackage) {
                    hotelsForCity = hotelsForCity.filter((h) => h.rooms?.some((r) => /executive/i.test(r.name)));
                  }
                  const currentSelection = multiCityHotels[city];
                  const selectedHotel = hotelsForCity.find(
                    (h) => h.id === currentSelection?.hotelId
                  );

                  return (
                    <div
                      key={city}
                      className="mb-4 pb-4 border-b border-[#f4d77d] last:border-b-0 rounded-[10px] bg-white p-3"
                    >
                      <p className="text-xs uppercase tracking-widest text-[#7f5a00] mb-3 font-bold">
                        {getHotelStayLabel(city, getCustomHotelCity(city))}
                      </p>
                      <div className="grid gap-3 grid-cols-1 lg:grid-cols-2">
                        <div className="grid gap-2 text-sm font-medium text-black">
                          <span>Executive hotel *</span>
                          <HotelCardPicker
                            hotels={hotelsForCity}
                            selectedHotelId={currentSelection?.hotelId || ""}
                            label={`${getHotelStayLabel(city, getCustomHotelCity(city))} executive hotel options`}
                            onSelect={(nextHotelId) =>
                              setMultiCityHotels({
                                ...multiCityHotels,
                                [city]: {
                                  ...currentSelection,
                                  hotelId: nextHotelId,
                                  roomId: "",
                                },
                              })
                            }
                          />
                        </div>

                        <label className="grid gap-2 text-sm font-medium text-black overflow-hidden">
                          Room Type (Executive) *
                          <select
                            required
                            value={currentSelection?.roomId || ""}
                            onChange={(e) =>
                              setMultiCityHotels({
                                ...multiCityHotels,
                                [city]: {
                                  ...currentSelection,
                                  roomId: e.target.value,
                                },
                              })
                            }
                            disabled={!currentSelection?.hotelId}
                            className="rounded-[10px] border border-[#f4d77d] bg-white px-3 py-2 text-sm text-black outline-none transition focus:border-[#fcc000] focus:ring-4 focus:ring-[#fcc000]/15 disabled:bg-[#f8efc8] disabled:text-stone-500 overflow-hidden text-ellipsis"
                          >
                            <option value="">Select executive room...</option>
                            {selectedHotel?.rooms
                              .filter((r) => !selectedLuxuryPackage || /executive/i.test(r.name))
                              .filter((r) => r.name.toLowerCase().includes(hotelCategory.toLowerCase()))
                              .sort((a, b) => {
                                const priceA = a.price || a.peak || (Array.isArray(a.high) ? a.high[0] : a.high) || 0;
                                const priceB = b.price || b.peak || (Array.isArray(b.high) ? b.high[0] : b.high) || 0;
                                return priceB - priceA;
                              })
                              .map((room: any) => (
                                <option key={room.name} value={room.name}>
                                  {formatRoomOptionLabel(room)}
                                </option>
                              ))}
                          </select>
                        </label>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : isCustomCitySelection() && effectiveSelectedCities.length > 1 && !supportsMultipleHotelsInCustomSingleCity ? (
              // Custom multi-city selection (e.g., Hunza + Skardu + Chilas arrival/return)
              <div className="rounded-[15px] border border-[#f4d77d] bg-white p-4">
                <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#6e5200] mb-4">
                  <HotelIcon className={LABEL_ICON_CLASS} aria-hidden="true" />
                  <span>Select Hotels for Each City</span>
                </p>
                {customHotelStayCities.length === 0 ? (
                  <p className="rounded-[10px] border border-[#f4d77d] bg-[#fffdf8] p-3 text-sm text-stone-700">
                    All selected destinations are day trips. Only transportation is included; no hotels or accommodation costs are added.
                  </p>
                ) : null}
                {customHotelStayCities.map((city) => {
                  // Extract base city name (e.g., "Chilas" from "Chilas (Arrival)")
                  const baseCityName = city.includes("(") ? city.split("(")[0].trim() : city;
                  const hotelCity = getCustomHotelCity(baseCityName);
                  let hotelsForCity = getHotelsByCity(baseCityName === "Malam Jabba" ? baseCityName : hotelCity);
                  if (selectedLuxuryPackage) {
                    hotelsForCity = hotelsForCity.filter((h) => h.rooms?.some((r) => /executive/i.test(r.name)));
                  }
                  // Filter by selected category
                  hotelsForCity = filterHotelsByCategory(hotelsForCity, hotelCategory);
                  const currentSelection = effectiveMultiCityHotels[city];
                  const selectedHotel = hotelsForCity.find((h) => h.id === currentSelection?.hotelId);
                  const nightsForCity = effectiveCustomCityNights[city] ?? 0;

                  return (
                    <div
                      key={city}
                      className="mb-4 pb-4 border-b border-[#f4d77d] last:border-b-0 rounded-[10px] bg-white p-3"
                    >
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <p className="text-xs uppercase tracking-widest text-[#6e5200] font-semibold">
                          {getHotelStayLabel(city, hotelCity)} ({nightsForCity} night{nightsForCity !== 1 ? "s" : ""})
                        </p>
                      </div>
                      {city === "Shogran" && effectiveSelectedCities.length > 1 ? (
                        <label className="mb-3 grid max-w-sm gap-2 text-sm font-medium text-black">
                          Overnight stay location
                          <select
                            value={hotelCity}
                            onChange={(event) => {
                              setShogranStayLocation(event.target.value === "Shogran" ? "Shogran" : "Balakot");
                              setMultiCityHotels((current) => {
                                const next = { ...current };
                                delete next.Shogran;
                                return next;
                              });
                            }}
                            className="rounded-[10px] border border-[#f4d77d] bg-white px-3 py-2 text-sm text-black outline-none transition focus:border-[#fcc000] focus:ring-4 focus:ring-[#fcc000]/15"
                          >
                            <option value="Balakot">Balakot (default)</option>
                            <option value="Shogran">Shogran</option>
                          </select>
                        </label>
                      ) : null}
                      <div className="grid gap-3 grid-cols-1 lg:grid-cols-2">
                        <div className="grid gap-2 text-sm font-medium text-black">
                          <span>Hotel *</span>
                          <HotelCardPicker
                            hotels={hotelsForCity}
                            selectedHotelId={currentSelection?.hotelId || ""}
                            label={`${getHotelStayLabel(city, hotelCity)} hotel options`}
                            onSelect={(nextHotelId) =>
                              setMultiCityHotels({
                                ...multiCityHotels,
                                [city]: {
                                  ...currentSelection,
                                  hotelId: nextHotelId,
                                  roomId: "",
                                },
                              })
                            }
                          />
                        </div>

                        <label className="grid gap-2 text-sm font-medium text-black overflow-hidden">
                          Room Type *
                          <select
                            required
                            value={currentSelection?.roomId || ""}
                            onChange={(e) =>
                              setMultiCityHotels({
                                ...multiCityHotels,
                                [city]: {
                                  ...currentSelection,
                                  roomId: e.target.value,
                                },
                              })
                            }
                            disabled={!currentSelection?.hotelId}
                            className="rounded-[10px] border border-[#f4d77d] bg-white px-3 py-2 text-sm text-black outline-none transition focus:border-[#fcc000] focus:ring-4 focus:ring-[#fcc000]/15 disabled:bg-[#f8efc8] disabled:text-stone-500 overflow-hidden text-ellipsis"
                          >
                            <option value="">Select room...</option>
                            {selectedHotel?.rooms
                              .filter((r) => !selectedLuxuryPackage || /executive/i.test(r.name))
                              .map((room: any) => (
                                <option key={room.name} value={room.name}>
                                  {formatRoomOptionLabel(room)}
                                </option>
                              ))}
                          </select>
                        </label>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : supportsMultipleHotelsInCustomSingleCity ? (
              <div className="rounded-[15px] border border-green-200 bg-green-50 p-4">
                <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="inline-flex items-center gap-2 text-sm font-semibold text-green-900">
                      <HotelIcon className={LABEL_ICON_CLASS} aria-hidden="true" />
                      <span>Select Hotels for {getHotelStayLabel(
                        selectedCities[0] || "your selected city",
                        selectedCities[0] ? getCustomHotelCity(selectedCities[0]) : "your selected city",
                      )}</span>
                    </p>
                    <p className="text-xs text-green-800 mt-1">You can split the stay across multiple hotels because this trip is longer than 2 nights.</p>
                  </div>
                  <div className="rounded-full border border-[#f4d77d] bg-white px-3 py-1 text-xs font-semibold text-[#6e5200]">
                    Total nights: {singleCityHotelStays.reduce((sum, stay) => sum + Math.max(0, stay.nights), 0)} / {customSingleCityNightCount}
                  </div>
                </div>

                <div className="space-y-4">
                  {singleCityHotelStays.map((stay, index) => {
                    const selectedHotel = availableHotels.find((hotel) => hotel.id === stay.hotelId);
                    return (
                      <div key={`${stay.hotelId}-${index}`} className="rounded-[10px] border border-[#f4d77d] bg-white p-3 shadow-sm">
                        <div className="mb-3 flex items-center justify-between gap-2">
                          <p className="text-xs uppercase tracking-widest text-green-800 font-semibold">Stay {index + 1}</p>
                          <div className="flex items-center gap-2">
                            {singleCityHotelStays.length > 1 && (
                              <button
                                type="button"
                                onClick={() => setSingleCityHotelStays((current) => current.filter((_, currentIndex) => currentIndex !== index))}
                                className="rounded-full border border-red-300 px-3 py-1 text-xs font-semibold text-red-700 hover:bg-red-50"
                              >
                                Remove
                              </button>
                            )}
                          </div>
                        </div>
                        <div className="grid gap-3 grid-cols-1 lg:grid-cols-3">
                          <div className="grid gap-2 text-sm font-medium text-black">
                            <span>Hotel *</span>
                            <HotelCardPicker
                              hotels={availableHotels}
                              selectedHotelId={stay.hotelId}
                              label={`Stay ${index + 1} hotel options`}
                              onSelect={(nextHotelId) => {
                                const nextHotel = availableHotels.find((hotel) => hotel.id === nextHotelId);
                                const roomsToUse = nextHotel && selectedLuxuryPackage ? nextHotel.rooms.filter((room) => /executive/i.test(room.name)) : nextHotel?.rooms || [];
                                const nextRoom = nextHotel ? selectRoomByCategory(roomsToUse, hotelCategory) : "";
                                setSingleCityHotelStays((current) =>
                                  current.map((currentStay, currentIndex) =>
                                    currentIndex === index
                                      ? { ...currentStay, hotelId: nextHotelId, roomId: nextRoom }
                                      : currentStay
                                  )
                                );
                              }}
                            />
                          </div>

                          <label className="grid gap-2 text-sm font-medium text-black overflow-hidden">
                            Room Type *
                            <select
                              required
                              value={stay.roomId}
                              onChange={(e) =>
                                setSingleCityHotelStays((current) =>
                                  current.map((currentStay, currentIndex) =>
                                    currentIndex === index ? { ...currentStay, roomId: e.target.value } : currentStay
                                  )
                                )
                              }
                              disabled={!stay.hotelId}
                              className="rounded-[10px] border border-[#f4d77d] bg-white px-3 py-2 text-sm text-black outline-none transition focus:border-[#fcc000] focus:ring-4 focus:ring-[#fcc000]/15 disabled:bg-[#f8efc8] disabled:text-stone-500 overflow-hidden text-ellipsis"
                            >
                              <option value="">Select room...</option>
                              {selectedHotel?.rooms
                                .filter((r) => !selectedLuxuryPackage || /executive/i.test(r.name))
                                .filter((r) => r.name.toLowerCase().includes(hotelCategory.toLowerCase()))
                                .map((room: any) => (
                                  <option key={room.name} value={room.name}>
                                    {formatRoomOptionLabel(room)}
                                  </option>
                                ))}
                            </select>
                          </label>

                          <label className="grid gap-2 text-sm font-medium text-black">
                            Nights on this hotel *
                            <input
                              type="number"
                              min="1"
                              value={stay.nights}
                              onChange={(e) =>
                                setSingleCityHotelStays((current) =>
                                  current.map((currentStay, currentIndex) =>
                                    currentIndex === index
                                      ? { ...currentStay, nights: Math.max(1, parseInt(e.target.value) || 1) }
                                      : currentStay
                                  )
                                )
                              }
                              className="rounded-[10px] border border-[#f4d77d] bg-white px-3 py-2 text-sm text-black outline-none transition focus:border-[#fcc000] focus:ring-4 focus:ring-[#fcc000]/15"
                            />
                          </label>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-4 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setSingleCityHotelStays((current) => [
                        ...current,
                        { hotelId: "", roomId: "", nights: 1 },
                      ])
                    }
                    className="rounded-[10px] border border-[#f4d77d] bg-white px-4 py-2 text-sm font-semibold text-[#6e5200] hover:bg-[#fffdf3]"
                  >
                    + Add Another Hotel
                  </button>
                  <p className="text-xs text-green-800">Total nights must equal {customSingleCityNightCount} to generate the quotation.</p>
                </div>
              </div>
            ) : supportsMultipleHotelsInCustomSingleCity ? (
              <div className="rounded-[15px] border border-green-200 bg-green-50 p-4">
                <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="inline-flex items-center gap-2 text-sm font-semibold text-green-900">
                      <HotelIcon className={LABEL_ICON_CLASS} aria-hidden="true" />
                      <span>Select Hotels for {selectedCities[0]}</span>
                    </p>
                    <p className="text-xs text-green-800 mt-1">You can split the stay across multiple hotels because this trip is longer than 2 nights.</p>
                  </div>
                  <div className="rounded-full border border-[#f4d77d] bg-white px-3 py-1 text-xs font-semibold text-[#6e5200]">
                    Total nights: {singleCityHotelStays.reduce((sum, stay) => sum + Math.max(0, stay.nights), 0)} / {customSingleCityNightCount}
                  </div>
                </div>

                <div className="space-y-4">
                  {singleCityHotelStays.map((stay, index) => {
                    const selectedHotel = availableHotels.find((hotel) => hotel.id === stay.hotelId);
                    return (
                      <div key={`${stay.hotelId}-${index}`} className="rounded-[10px] border border-[#f4d77d] bg-white p-3 shadow-sm">
                        <div className="mb-3 flex items-center justify-between gap-2">
                          <p className="text-xs uppercase tracking-widest text-green-800 font-semibold">Stay {index + 1}</p>
                          <div className="flex items-center gap-2">
                            {singleCityHotelStays.length > 1 && (
                              <button
                                type="button"
                                onClick={() => setSingleCityHotelStays((current) => current.filter((_, currentIndex) => currentIndex !== index))}
                                className="rounded-full border border-red-300 px-3 py-1 text-xs font-semibold text-red-700 hover:bg-red-50"
                              >
                                Remove
                              </button>
                            )}
                          </div>
                        </div>
                        <div className="grid gap-3 grid-cols-1 lg:grid-cols-3">
                          <div className="grid gap-2 text-sm font-medium text-black">
                            <span>Hotel *</span>
                            <HotelCardPicker
                              hotels={availableHotels}
                              selectedHotelId={stay.hotelId}
                              label={`Stay ${index + 1} hotel options`}
                              onSelect={(nextHotelId) => {
                                const nextHotel = availableHotels.find((hotel) => hotel.id === nextHotelId);
                                const nextRoom = nextHotel ? selectRoomByCategory(nextHotel.rooms, hotelCategory) : "";
                                setSingleCityHotelStays((current) =>
                                  current.map((currentStay, currentIndex) =>
                                    currentIndex === index
                                      ? { ...currentStay, hotelId: nextHotelId, roomId: nextRoom }
                                      : currentStay
                                  )
                                );
                              }}
                            />
                          </div>

                          <label className="grid gap-2 text-sm font-medium text-black overflow-hidden">
                            Room Type *
                            <select
                              required
                              value={stay.roomId}
                              onChange={(e) =>
                                setSingleCityHotelStays((current) =>
                                  current.map((currentStay, currentIndex) =>
                                    currentIndex === index ? { ...currentStay, roomId: e.target.value } : currentStay
                                  )
                                )
                              }
                              disabled={!stay.hotelId}
                              className="rounded-[10px] border border-[#f4d77d] bg-white px-3 py-2 text-sm text-black outline-none transition focus:border-[#fcc000] focus:ring-4 focus:ring-[#fcc000]/15 disabled:bg-[#f8efc8] disabled:text-stone-500 overflow-hidden text-ellipsis"
                            >
                              <option value="">Select room...</option>
                              {selectedHotel?.rooms
                                .filter((r) => r.name.toLowerCase().includes(hotelCategory.toLowerCase()))
                                .map((room: any) => (
                                  <option key={room.name} value={room.name}>
                                    {formatRoomOptionLabel(room)}
                                  </option>
                                ))}
                            </select>
                          </label>

                          <label className="grid gap-2 text-sm font-medium text-black">
                            Nights *
                            <input
                              type="number"
                              min="1"
                              value={stay.nights}
                              onChange={(e) =>
                                setSingleCityHotelStays((current) =>
                                  current.map((currentStay, currentIndex) =>
                                    currentIndex === index
                                      ? { ...currentStay, nights: Math.max(1, parseInt(e.target.value) || 1) }
                                      : currentStay
                                  )
                                )
                              }
                              className="rounded-[10px] border border-[#f4d77d] bg-white px-3 py-2 text-sm text-black outline-none transition focus:border-[#fcc000] focus:ring-4 focus:ring-[#fcc000]/15"
                            />
                          </label>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-4 flex items-center justify-between gap-3">
                  <p className="text-xs text-green-800">If you leave nights remaining after this hotel, another hotel row appears automatically.</p>
                  <p className="text-xs text-green-800">Total hotel nights must equal {customSingleCityNightCount} to generate the quotation.</p>
                </div>
              </div>
            ) : isCustomCitySelection() ? (
              <div className="rounded-[15px] border border-green-200 bg-green-50 p-4">
                <p className="inline-flex items-center gap-2 text-sm font-semibold text-green-900 mb-4">
                  <HotelIcon className={LABEL_ICON_CLASS} aria-hidden="true" />
                  <span>Select Hotels for Each City</span>
                </p>
                {customHotelStayCities.length === 0 ? (
                  <p className="rounded-[10px] border border-green-200 bg-white p-3 text-sm text-stone-700">
                    This destination is a day trip. No hotel selection or accommodation cost is required.
                  </p>
                ) : null}
                {customHotelStayCities.map((city) => {
                  const hotelCity = getCustomHotelCity(city);
                  let hotelsForCity = getHotelsByCity(city === "Malam Jabba" ? city : hotelCity);
                  if (selectedLuxuryPackage) {
                    hotelsForCity = hotelsForCity.filter((h) => h.rooms?.some((r) => /executive/i.test(r.name)));
                  }
                  // Filter by selected category
                  hotelsForCity = filterHotelsByCategory(hotelsForCity, hotelCategory);
                  const currentSelection = effectiveMultiCityHotels[city];
                  const selectedHotel = hotelsForCity.find(
                    (h) => h.id === currentSelection?.hotelId
                  );

                  return (
                    <div
                      key={city}
                      className="mb-4 pb-4 border-b border-[#f4d77d] last:border-b-0 rounded-[10px] bg-white p-3"
                    >
                      <p className="text-xs uppercase tracking-widest text-green-800 mb-3 font-semibold">
                        {getHotelStayLabel(city, hotelCity)}
                      </p>
                      <div className="grid gap-3 grid-cols-1 lg:grid-cols-2">
                        <div className="grid gap-2 text-sm font-medium text-black">
                          <span>Hotel *</span>
                          <HotelCardPicker
                            hotels={hotelsForCity}
                            selectedHotelId={currentSelection?.hotelId || ""}
                            label={`${getHotelStayLabel(city, hotelCity)} hotel options`}
                            onSelect={(nextHotelId) =>
                              setMultiCityHotels({
                                ...multiCityHotels,
                                [city]: {
                                  ...currentSelection,
                                  hotelId: nextHotelId,
                                  roomId: "",
                                },
                              })
                            }
                          />
                        </div>

                        <label className="grid gap-2 text-sm font-medium text-black overflow-hidden">
                          Room Type *
                          <select
                            required
                            value={currentSelection?.roomId || ""}
                            onChange={(e) =>
                              setMultiCityHotels({
                                ...multiCityHotels,
                                [city]: {
                                  ...currentSelection,
                                  roomId: e.target.value,
                                },
                              })
                            }
                            disabled={!currentSelection?.hotelId}
                            className="rounded-[10px] border border-[#f4d77d] bg-white px-3 py-2 text-sm text-black outline-none transition focus:border-[#fcc000] focus:ring-4 focus:ring-[#fcc000]/15 disabled:bg-[#f8efc8] disabled:text-stone-500 overflow-hidden text-ellipsis"
                          >
                            <option value="">Select room...</option>
                            {selectedHotel?.rooms
                              .filter((r) => !selectedLuxuryPackage || /executive/i.test(r.name))
                              .filter((r) => r.name.toLowerCase().includes(hotelCategory.toLowerCase()))
                              .map((room: any) => (
                                <option key={room.name} value={room.name}>
                                  {formatRoomOptionLabel(room)}
                                </option>
                              ))}
                          </select>
                        </label>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : null}

            <fieldset className="grid gap-3 text-sm font-medium text-black">
              <legend className="mb-1 flex items-center gap-2">
                <CarFront className={LABEL_ICON_CLASS} aria-hidden="true" />
                <span>Select vehicle *</span>
                {vehicleValid && <Check className={VALIDATION_ICON_CLASS} aria-hidden="true" />}
              </legend>
              {!routeId && !isCustomCitySelection() ? (
                <p className="text-xs text-stone-500">Choose your destination first to see available vehicles.</p>
              ) : vehicleOptions.length === 0 ? (
                <p className="text-xs text-stone-500">No vehicles are listed for this route.</p>
              ) : (
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3" role="group" aria-label="Vehicle selection">
                  {vehicleOptions.map((vehicle) => {
                    const isSuitable = isVehicleSuitable(vehicle.name, totalGuests);
                    const capacityInfo = getVehicleCapacityInfo(vehicle.name);
                    const isSelected = vehicleName === vehicle.name;
                    return (
                      <button
                        key={vehicle.name}
                        type="button"
                        aria-pressed={isSelected}
                        disabled={!isSuitable}
                        onClick={() => setVehicleName(vehicle.name)}
                        title={!isSuitable ? `Not suitable for ${totalGuests} travellers.` : undefined}
                        className={`flex min-h-20 flex-col items-start justify-between border p-3 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8b6b00] disabled:cursor-not-allowed disabled:bg-stone-100 disabled:text-stone-400 ${isSelected ? "border-[#b98d00] bg-[#fff9e8] ring-1 ring-[#fcc000]/50" : isSuitable ? "border-stone-300 bg-white hover:border-[#b98d00]" : "border-stone-200"}`}
                      >
                        <span className="text-xs font-semibold leading-4">{vehicle.name}</span>
                        {capacityInfo ? <span className="mt-2 text-[10px] text-stone-500">{capacityInfo}</span> : null}
                        {!isSuitable ? <span className="mt-2 text-[10px] leading-4 text-stone-500">Not suitable for {totalGuests} travellers</span> : null}
                      </button>
                    );
                  })}
                </div>
              )}
            </fieldset>

            {/* Vehicle capacity warning */}
            {totalGuests > 4 && (
              <div className="rounded-[18px] bg-white border border-[#f4d77d] p-4 text-sm text-[#6e5200] shadow-[0_8px_18px_rgba(252,192,0,0.06)]">
                <p className="inline-flex items-center gap-2 font-medium">
                  <Users className={LABEL_ICON_CLASS} aria-hidden="true" />
                  <span>Your group size: {totalGuests} people</span>
                </p>
                <p className="text-xs mt-1">
                  {totalGuests <= 4 && "Corolla (4 seats) is available."}
                  {totalGuests > 4 && totalGuests <= 6 && "Note: Corolla unavailable. Honda BRV, Prado and larger vehicles recommended."}
                  {totalGuests > 6 && totalGuests <= 7 && "Note: Prado and larger vehicles recommended for comfort."}
                  {totalGuests > 7 && "Grand Cabin or Coaster recommended for your group size."}
                </p>
              </div>
            )}

            </div>

            {/* Guest & Room Details */}
            <div hidden={plannerStep !== 3} className="grid gap-4 grid-cols-1 xl:grid-cols-3">
              <label className="grid gap-2 text-sm font-medium text-black overflow-hidden">
                <span className="flex items-center gap-2">
                  <BedDouble className={LABEL_ICON_CLASS} aria-hidden="true" />
                  <span>Number of Rooms *</span>
                </span>
                <input
                  type="number"
                  required
                  min="1"
                  max="20"
                  value={numberOfRooms || ""}
                  onChange={(e) => setNumberOfRooms(parseInt(e.target.value, 10) || 0)}
                  className="rounded-[15px] border border-[#f4d77d] bg-white px-4 py-3 text-sm text-black outline-none transition focus:border-[#fcc000] focus:ring-4 focus:ring-[#fcc000]/15 w-full"
                />
              </label>

              <label className="grid gap-2 text-sm font-medium text-black overflow-hidden">
                <span className="flex items-center gap-2">
                  <Users className={LABEL_ICON_CLASS} aria-hidden="true" />
                  <span>Adults *</span>
                </span>
                <input
                  type="number"
                  min="1"
                  required
                  value={adults || ""}
                  onChange={(e) => setAdults(parseInt(e.target.value, 10) || 0)}
                  className="rounded-[15px] border border-[#f4d77d] bg-white px-4 py-3 text-sm text-black outline-none transition focus:border-[#fcc000] focus:ring-4 focus:ring-[#fcc000]/15 w-full"
                />
              </label>

              <label className="grid gap-2 text-sm font-medium text-black overflow-hidden">
                <span className="flex items-center gap-2">
                  <Baby className={LABEL_ICON_CLASS} aria-hidden="true" />
                  <span>Kids</span>
                </span>
                <input
                  type="number"
                  min="0"
                  value={kids || ""}
                  onChange={(e) => handleKidsCountChange(parseInt(e.target.value, 10) || 0)}
                  className="rounded-[15px] border border-[#f4d77d] bg-white px-4 py-3 text-sm text-black outline-none transition focus:border-[#fcc000] focus:ring-4 focus:ring-[#fcc000]/15 w-full"
                />
              </label>
            </div>
            {roomCapacityError ? (
              <p
                hidden={plannerStep !== 3}
                role="alert"
                className="rounded-lg border border-red-300 bg-red-50 px-3 py-2 text-sm font-medium text-red-700"
              >
                {roomCapacityError}
              </p>
            ) : null}

            {/* Kids Ages */}
            {kids > 0 && (
              <div hidden={plannerStep !== 3} className="grid gap-3 p-4 rounded-[15px] bg-[#fcc000]/5 border border-[#fcc000]/20">
                <p className="text-sm font-medium text-black">Ages of Kids</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
                  {Array.from({ length: kids }).map((_, index) => (
                    <input
                      key={index}
                      type="text"
                      placeholder={`Kid ${index + 1} age`}
                      value={kidsAges[index] || ""}
                      onChange={(e) => handleKidsAgeChange(index, e.target.value)}
                      className="rounded-[15px] border border-[#f4d77d] bg-white px-4 py-3 text-sm text-black outline-none transition placeholder:text-stone-400 focus:border-[#fcc000] focus:ring-4 focus:ring-[#fcc000]/15"
                    />
                  ))}
                </div>
              </div>
            )}

            <div hidden={plannerStep !== 5} className="grid gap-4">
            {selectedRoute && getPromotionForTour(routeId) ? (
              <section className="border border-stone-200 bg-[#fffdf8] p-4 sm:p-5" aria-labelledby="promo-code-heading">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p id="promo-code-heading" className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-900">Promo code</p>
                    <p className="mt-1 text-xs leading-5 text-stone-600">Use {getPromotionForTour(routeId)?.code} for this eligible tour to receive 10% off.</p>
                  </div>
                  {promoCode ? <button type="button" onClick={() => { setPromoCode(""); setPromoInput(""); setPromoValidation(null); setPromoError(""); }} className="min-h-9 border border-stone-300 px-3 text-xs font-semibold text-stone-700 hover:border-stone-500">Remove code</button> : null}
                </div>
                <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                  <label className="sr-only" htmlFor="journey-promo-code">Promo code</label>
                  <input
                    id="journey-promo-code"
                    value={promoInput}
                    onChange={(event) => { setPromoInput(event.target.value); setPromoError(""); }}
                    disabled={Boolean(promoCode) || isApplyingPromo}
                    placeholder="Enter promo code"
                    autoComplete="off"
                    className="min-h-11 min-w-0 flex-1 border border-stone-300 bg-white px-3 text-sm uppercase tracking-[0.08em] text-stone-900 outline-none transition placeholder:normal-case placeholder:tracking-normal focus:border-[#b98d00] focus:ring-2 focus:ring-[#fcc000]/25 disabled:bg-stone-100"
                  />
                  <button
                    type="button"
                    onClick={handleApplyPromo}
                    disabled={isApplyingPromo || Boolean(promoCode) || !promoInput.trim()}
                    className="min-h-11 bg-stone-950 px-5 text-xs font-semibold uppercase tracking-[0.1em] text-white transition hover:bg-stone-800 disabled:cursor-not-allowed disabled:bg-stone-300 disabled:text-stone-600"
                  >
                    {isApplyingPromo ? "Checking..." : "Apply"}
                  </button>
                </div>
                {promoError ? <p role="alert" className="mt-2 text-xs font-medium text-red-700">{promoError}</p> : null}
                {promoCode && promoValidation ? (
                  <div className="mt-4 border-t border-stone-200 pt-3" aria-live="polite">
                    <p className="text-xs font-semibold text-[#32633e]">Promo code {promoCode} applied - {promoValidation.discountPercent}% off</p>
                    <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-3">
                      <div><dt className="text-[10px] uppercase tracking-[0.12em] text-stone-500">Original price</dt><dd className="mt-1 font-medium text-stone-700 line-through">{formatPKR(quotation?.promotion?.originalPrice ?? promoValidation.originalPrice)}</dd></div>
                      <div><dt className="text-[10px] uppercase tracking-[0.12em] text-stone-500">20% discount</dt><dd className="mt-1 font-semibold text-[#32633e]">-{formatPKR(quotation?.promotion?.discountAmount ?? promoValidation.discountAmount)}</dd></div>
                      <div><dt className="text-[10px] uppercase tracking-[0.12em] text-stone-500">Final price</dt><dd className="mt-1 font-bold text-stone-950">{formatPKR(quotation?.promotion?.finalPrice ?? promoValidation.finalPrice)}</dd></div>
                    </dl>
                  </div>
                ) : null}
                {promoCode && !promoValidation ? <p role="status" className="mt-3 text-xs text-stone-600">Revalidating the discount against your updated trip details...</p> : null}
              </section>
            ) : null}
            {quotation ? (
              <section className="rounded-[20px] border border-[#f4d77d] bg-white p-5 shadow-[0_10px_28px_rgba(0,0,0,0.08)]" aria-labelledby="journey-estimate-heading">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#8d6500]">Your estimated journey</p>
                    {quotation.promotion ? <p className="mt-2 text-xs font-semibold text-[#32633e]">{quotation.promotion.code} · {quotation.promotion.discountPercent}% off</p> : null}
                    <h2 id="journey-estimate-heading" className="mt-1 text-2xl font-semibold text-stone-950">{formatPKR(quotation.totalCost + offRouteChargePKR)}</h2>
                    {quotation.promotion ? <p className="mt-1 text-xs text-stone-500 line-through">Original total {formatPKR(quotation.promotion.originalPrice + offRouteChargePKR)}</p> : null}
                    <p className="mt-1 text-sm text-stone-600">{formatPKR(quotation.perPersonCost + (offRouteChargePKR / Math.max(1, totalGuests)))} per person · {totalGuests} traveler{totalGuests === 1 ? "" : "s"}</p>
                  </div>
                  <div className="grid gap-1 text-right text-xs text-stone-600">
                    <span>{journeyLabel}</span>
                    <span>{tripDate || "Date to be confirmed"}</span>
                    <span>{vehicleName || "Vehicle to be selected"}</span>
                  </div>
                </div>
                <div className="mt-5 grid gap-5 border-y border-stone-200 py-5 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
                  <div>
                    <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-stone-500">Your route</p>
                    <RouteVisualizer stops={configuredSummaryStops} />
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-stone-500">Journey notes</p>
                    <p className="mt-2 text-sm leading-6 text-stone-700">
                      {preplannedRoute?.itinerary || selectedRoute?.itinerary || "A route summary is shown above. Detailed day-by-day information is not listed for this custom selection."}
                    </p>
                  </div>
                </div>
                <div className="mt-5">
                  {attractionRoutesPending ? (
                    <p role="status" className="mb-3 rounded-lg border border-stone-200 bg-stone-50 px-3 py-2 text-xs text-stone-600">
                      Checking mapped attraction-to-attraction road times…
                    </p>
                  ) : null}
                  {attractionRouteError ? (
                    <p role="alert" className="mb-3 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-900">
                      {attractionRouteError} Local drive times are not estimated where verified routing data is unavailable.
                    </p>
                  ) : null}
                  <ItineraryViewer itinerary={generatedItinerary} />
                </div>
                <a href={whatsappUrl(journeyWhatsAppMessage)} target="_blank" rel="noopener noreferrer" className="theme-preserve-dark mt-5 inline-flex w-full items-center justify-center rounded-[14px] bg-[#31563f] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#244432]">Get my itinerary on WhatsApp</a>
              </section>
            ) : null}

            {/* Messages */}
            {submitMessage && (
              <div className="rounded-[15px] bg-green-50 border border-green-200 p-4 text-sm text-green-800">
                {submitMessage}
              </div>
            )}

            {submitError && (
              <div className="rounded-[15px] bg-red-50 border border-red-200 p-4 text-sm text-red-800">
                {submitError}
              </div>
            )}

            {quoteError ? (
              <p role="alert" className="rounded-[15px] border border-red-200 bg-red-50 p-4 text-sm text-red-800">
                {quoteError}
              </p>
            ) : null}

            {!quotation && !quoteError && tripDate && (routeId || isCustomCitySelection()) && vehicleName && (
              <div className="rounded-[15px] bg-amber-50 border border-amber-200 p-4 text-sm text-amber-800">
                <span className="inline-flex items-center gap-2">
                  <TriangleAlert className={LABEL_ICON_CLASS} aria-hidden="true" />
                  <span>Calculating quotation... If this persists, check browser console for details. Make sure all fields are properly selected.</span>
                </span>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting || !quotation || isInvalidCombination || Boolean(airDestinationError) || (travelMode === "air" && routeStops.length > 1 && Boolean(routeError))}
              className="theme-preserve-dark mt-2 inline-flex min-h-14 w-full items-center justify-center gap-3 bg-black px-6 py-4 text-lg font-bold text-[#FCC000] shadow-[0_12px_30px_rgba(0,0,0,0.18)] transition duration-300 hover:brightness-110 active:brightness-95 disabled:cursor-not-allowed disabled:border disabled:border-stone-500 disabled:bg-stone-700 disabled:opacity-100 disabled:shadow-none"
            >
              {isSubmitting ? (
                <>
                  <div className="spinner w-5 h-5 border-3 border-[#FCC000] border-t-transparent rounded-full" />
                  <span className="text-lg font-black text-[#FCC000]">Processing...</span>
                </>
              ) : (
                <span className="flex w-full items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-3">
                    <Sparkles className="w-6 h-6 text-[#FCC000]" aria-hidden="true" />
                    <span className="text-base text-[#FCC000] sm:text-lg">Get Quotation</span>
                  </span>
                  {quotation ? <span className="text-right text-sm font-black !text-[#FCC000] sm:text-base">{formatPKR(quotation.totalCost + offRouteChargePKR)}</span> : null}
                </span>
              )}
            </button>
            </div>

            {plannerStep < 5 && (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-[18px] border border-[#f4d77d] bg-white p-3">
                <button type="button" onClick={handlePlannerBack} disabled={plannerStep === 1} className="rounded-full border border-stone-300 px-5 py-3 text-sm font-semibold text-stone-700 transition hover:border-stone-500 disabled:cursor-not-allowed disabled:border-stone-300 disabled:bg-stone-100 disabled:text-stone-600 disabled:opacity-100">Back</button>
                <button type="button" onClick={handlePlannerContinue} className="rounded-full bg-black px-6 py-3 text-sm font-semibold text-[#fcc000] transition hover:brightness-110">Continue</button>
              </div>
            )}
            {plannerStep === 5 && (
              <button type="button" onClick={handlePlannerBack} className="justify-self-start rounded-full border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-stone-700 transition hover:border-stone-500">Back to preferences</button>
            )}
          </form>
          <JourneySummary
            routeLabel={journeyLabel}
            stops={configuredSummaryStops}
            date={tripDate}
            duration={summaryDuration}
            guests={totalGuests}
            hotelDetails={summaryHotelDetails}
            travelMode={travelMode}
            hotelCategory={hotelCategory}
            vehicle={vehicleName}
            quotation={quotation}
            priceAdjustment={offRouteChargePKR}
            onReview={() => {
              setStepError("");
              setPlannerStep(5);
            }}
          />
          </div>
          </div>
        </div>
      </div>
  );
}
