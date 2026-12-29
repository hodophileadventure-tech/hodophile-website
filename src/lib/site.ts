import { guideBlogPosts } from "@/lib/data/guide-blog-posts";
import { seoBlogPosts } from "@/lib/data/seo-blog-posts";

export const siteConfig = {
  name: "Hodophile Adventures",
  shortName: "Hodophile Adventures",
  description:
    "Curated domestic tours across Pakistan with premium route planning, private transport, and elegant travel experiences.",
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
    "https://hodophile.pk",
  email: "info@hodophile.pk",
  phone: "+923377777460",
  whatsapp: "+923377777460",
  location: "Hodophile Adventures, Plot# 111-113C, Dupatta Gali, PECHS, Block 2, Tariq Road, Karachi, Pakistan, 75400",
};

export function whatsappUrl(message?: string) {
  const query = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${siteConfig.whatsapp}${query}`;
}

/** The six items in the header. Everything else about tours sits inside the Tours menu. */
export const mainNavigation = [
  { href: "/tours", label: "Tours" },
  { href: "/destinations", label: "Destinations" },
  { href: "/umrah-packages", label: "Umrah" },
  { href: "/blogs", label: "Blogs" },
  { href: "/about-us", label: "About" },
  { href: "/contact-us", label: "Contact" },
];

export const tourMenuExtras = [
  { href: "/tours/adventure", label: "Adventure tours" },
  { href: "/honeymoon-packages", label: "Honeymoon packages" },
  { href: "/beyond-pakistan", label: "Beyond Pakistan" },
  { href: "/international", label: "Visiting Pakistan from abroad" },
  { href: "/explore-pakistan", label: "Explore Pakistan" },
  { href: "/trip-suggestions", label: "Find a Tour" },
];

export type TourMenuItem = {
  label: string;
  href: string;
  destinationSlug: string;
  description?: string;
  image?: string;
};

export type TourMenuGroup = {
  label: string;
  href: string;
  items: TourMenuItem[];
};

export const tourMenu: TourMenuGroup[] = [
  {
    label: "Northern Tours",
    href: "/tours/northern-tours",
    items: [
      {
        label: "Hunza Valley Tour Packages",
        href: "/tours/northern-tours/hunza-valley-tour-packages",
        destinationSlug: "hunza",
        description: "Alpine scenery, boutique stays, and curated mountain circuits.",
      },
      {
        label: "Skardu Valley Tour Packages",
        href: "/tours/northern-tours/skardu-valley-tour-packages",
        destinationSlug: "skardu",
        description: "Lakes, forts, and premium glacial landscapes.",
      },
      {
        label: "Astore Valley Tour Packages",
        href: "/tours/northern-tours/astor-valley-tour-packages",
        destinationSlug: "astore",
        description: "Remote valley routes with river views, mountain scenery, and calm pacing.",
      },
      {
        label: "Naran Valley Tour Packages",
        href: "/tours/northern-tours/naran-valley-tour-packages",
        destinationSlug: "naran",
        description: "Road journeys, river views, and summer family travel.",
      },
      {
        label: "Kashmir Valley Tour Packages",
        href: "/tours/northern-tours/kashmir-valley-tour-packages",
        destinationSlug: "kashmir",
        description: "Soft mountain landscapes and elegant getaway planning.",
      },
      {
        label: "Swat Valley Tour Packages",
        href: "/tours/northern-tours/swat-valley-tour-packages",
        destinationSlug: "swat",
        description: "Green valleys and calm domestic routes.",
      },
    ],
  },
  {
    label: "Southern Tours",
    href: "/tours/southern-tours",
    items: [
      {
        label: "Ormara Beach Packages",
        href: "/tours/southern-tours/ormara-beach-packages",
        destinationSlug: "ormara",
        description: "Refined coastal itineraries for private groups and family departures.",
        image: "/images/destinations/ormara-beach-camping.webp",
      },
      {
        label: "Gorakh Hill Packages",
        href: "/tours/southern-tours/gorakh-hill-packages",
        destinationSlug: "gorakh",
        description: "Cool-weather highland escapes with sunset viewpoints and overnight options.",
        image: "/images/package-cards/images__tour-packages__27.webp",
      },
      {
        label: "Quetta Ziyarat Packages",
        href: "/tours/southern-tours/quetta-ziyarat-packages",
        destinationSlug: "quetta",
        description: "City and mountain-edge itineraries with smooth domestic travel planning.",
        image: "/images/gallery/gallery-026.webp",
      },
      {
        label: "Moola Chotok Packages",
        href: "/tours/southern-tours/moola-chotok-packages",
        destinationSlug: "moola",
        description: "Adventure-led southern routes with natural canyon and spring views.",
        image: "/images/destinations/moola-chotok.webp",
      },
      {
        label: "Charna Island Packages",
        href: "/tours/southern-tours/charna-island-packages",
        destinationSlug: "charna",
        description: "Short coastal getaways with sea activities and easy departure planning.",
        image: "/images/destinations/charna-island.webp",
      },
      {
        label: "Bhit Khori Day Packages",
        href: "/tours/southern-tours/bhit-khori-day-packages",
        destinationSlug: "bhit-khori",
        description: "Fast coastal day escapes with curated transport and route support.",
        image: "/images/destinations/bhit-khori.webp",
      },
      {
        label: "Bhit Khori Night Packages",
        href: "/tours/southern-tours/bhit-khori-night-packages",
        destinationSlug: "bhit-khori",
        description: "Night retreat options with beachside pacing and group-friendly planning.",
        image: "/images/destinations/bhit-khori.webp",
      },
    ],
  },
];

export const allTourRoutes = tourMenu.flatMap((group) => [group.href, ...group.items.map((item) => item.href)]);

export const destinationTourPageRedirects = {
  gorakh: "/tours/southern-tours/gorakh-hill-packages",
  moola: "/tours/southern-tours/moola-chotok-packages",
} as const;

export const destinationGallerySlugs = ["hunza", "skardu", "astore", "naran", "kashmir", "swat", "shogran", "ormara", "nathia-gali", "mushkpuri-top", "chitral", "kumrat"];
export const destinationGalleryRoutes = destinationGallerySlugs.map((slug) => `/destinations/${slug}`);

export type Destination = {
  slug: string;
  name: string;
  image: string;
  /** Shown when the photo is not of this exact place. Remove it once a real photo is added. */
  imageNote?: string;
  description: string;
  season: string;
  duration?: string;
  priceFrom?: string;
};

export const destinations: Destination[] = [
  {
    slug: "hunza",
    name: "Hunza Valley",
    image: "/images/package-cards/images__destinations__hunza-unsplash.webp?v=2",
    description: "Terraced valleys, dramatic peaks, and heritage villages for scenic slow travel.",
    season: "May to October",
    duration: "6 Days",
    priceFrom: "From PKR 95,000",
  },
  {
    slug: "skardu",
    name: "Skardu Valley",
    image: "/images/package-cards/images__destinations__skardu-unsplash.webp?v=2",
    description: "Alpine lakes, forts, and cinematic mountain routes for immersive northern tours.",
    season: "April to October",
    duration: "7 Days",
    priceFrom: "From PKR 120,000",
  },
  {
    slug: "naran",
    name: "Naran Valley",
    image: "/images/package-cards/images__destinations__naran-unsplash.webp?v=2",
    description: "River valleys, emerald meadows, and summer road journeys with crisp mountain air.",
    season: "May to September",
    duration: "4 Days",
    priceFrom: "From PKR 62,000",
  },
  {
    slug: "swat",
    name: "Swat Valley",
    image: "/images/package-cards/images__destinations__swat-unsplash.webp?v=2",
    description: "Pine landscapes and calm valleys tailored for family and group travelers.",
    season: "April to November",
    duration: "4 Days",
    priceFrom: "From PKR 58,000",
  },
  {
    slug: "astore",
    name: "Astore",
    image: "/images/astore-ready.webp?v=2",
    description: "High-altitude valleys, Rama Meadows, lakes, and quiet offbeat routes.",
    season: "May to October",
    duration: "5 to 7 Days",
    priceFrom: "Quote on request",
  },
  {
    slug: "fairy-meadows",
    name: "Fairy Meadows",
    image: "/images/package-cards/destination-fairy-meadows-discovery.webp?v=2",
    description: "Remote alpine meadows with iconic Nanga Parbat views, perfect for camping and mountain-hike journeys.",
    season: "June to September",
    duration: "5 Days",
    priceFrom: "From PKR 85,000",
  },
  {
    slug: "minimerg",
    name: "Minimerg",
    image: "/images/package-cards/images__destinations__minimerg-kashmir.webp",
    description: "A highland escape into Minimerg and White Peaks with dramatic valleys and remote jeep-access adventure.",
    season: "May to October",
    duration: "6 Days",
    priceFrom: "From PKR 90,000",
  },
  {
    slug: "kashmir",
    name: "Kashmir Valley",
    image: "/images/package-cards/destination-kashmir-valley-discovery.webp?v=2",
    description: "Soft green hills and elegant getaways designed for couples and private groups.",
    season: "All Year",
    duration: "5 Days",
    priceFrom: "From PKR 82,000",
  },
  {
    slug: "shogran",
    name: "Shogran Valley",
    image: "/images/destinations/shogran-siri-paye.webp",
    description: "A cool forested hill retreat with meadow views and an easy escape into the Kaghan Valley.",
    season: "May to October",
    duration: "2 to 4 Days",
    priceFrom: "From PKR 39,000",
  },
  {
    slug: "ormara",
    name: "Ormara Beach",
    image: "/images/destinations/ormara-beach-camping.webp",
    description: "A relaxed Makran coast escape for beachside camping, open sea views, and slow weekend travel.",
    season: "October to March",
    duration: "2 Days / 1 Night",
    priceFrom: "From PKR 13,500",
  },
  {
    slug: "nathia-gali",
    name: "Nathia Gali",
    image: "/images/package-cards/destination-nathia-gali-blog.webp?v=2",
    description: "A cool pine-forest hill town in the Galiyat, with easy walks and a short drive from Islamabad.",
    season: "All year",
    duration: "2 to 3 Days",
    priceFrom: "Quote on request",
  },
  {
    slug: "mushkpuri-top",
    name: "Mushkpuri Top",
    image: "/images/nathia-ready.webp",
    description: "A popular hill climb above Dunga Gali, near Nathia Gali, with open meadows and wide views at about 2,800 metres.",
    season: "April to October",
    duration: "Half day",
    priceFrom: "Quote on request",
  },
  {
    slug: "chitral",
    name: "Chitral Valley",
    image: "/images/editorial/editorial-3.webp",
    imageNote: "General photo of northern Pakistan",
    description: "Long green valleys, a riverside fort and the Kalash villages, reached through the Lowari Tunnel.",
    season: "May to October",
    duration: "6 Days",
    priceFrom: "Quote on request",
  },
  {
    slug: "kumrat",
    name: "Kumrat Valley",
    image: "/images/tour-packages/22.webp",
    imageNote: "General photo of northern Pakistan",
    description: "Deep pine forest beside the Panjkora River in Upper Dir, with waterfalls and the meadows of Jahaz Banda nearby.",
    season: "May to September",
    duration: "4 to 5 Days",
    priceFrom: "Quote on request",
  },
];

export type DestinationHighlight = {
  name: string;
  bestFor: string;
  season: string;
};

export const destinationHighlights: DestinationHighlight[] = [
  {
    name: "Hunza",
    bestFor: "Mountain scenery and heritage stays",
    season: "May to October",
  },
  {
    name: "Skardu",
    bestFor: "Alpine lakes and dramatic landscapes",
    season: "April to October",
  },
  {
    name: "Naran",
    bestFor: "Road trips, rivers, and family travel",
    season: "May to September",
  },
  {
    name: "Swat",
    bestFor: "Green valleys and relaxed domestic tours",
    season: "April to November",
  },
  {
    name: "Islamabad",
    bestFor: "City stopovers and private transfers",
    season: "All year",
  },
];

export type BlogPost = {
  slug: string;
  title: string;
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string[];
  publishedAt?: string;
  updatedAt?: string;
  category: string;
  excerpt: string;
  intro: string;
  destinations: string[];
  highlights: string[];
  sections: Array<{
    heading: string;
    body: string[];
  }>;
  faqs: Array<{
    question: string;
    answer: string;
  }>;
  hero?: string;
  heroAlt?: string;
  contentMarkdown?: string;
};

export const blogPosts: BlogPost[] = [...guideBlogPosts, ...seoBlogPosts];

export const servicePillars = [
  "Private transport and flexible stops",
  "Hotel coordination for every route",
  "Custom itineraries for families and groups",
  "SEO-ready service pages for each destination",
];

export function absoluteUrl(pathname: string) {
  return new URL(pathname, siteConfig.siteUrl).toString();
}

/** Readers see "Updated 25 December 2026". Posts without a known date show nothing. */
export function formatPostDates(post: Pick<BlogPost, "publishedAt" | "updatedAt">) {
  const format = (value: string) => {
    const date = new Date(`${value}T00:00:00Z`);
    return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  };
  return [post.publishedAt && `Published ${format(post.publishedAt)}`, post.updatedAt && `Updated ${format(post.updatedAt)}`].filter(Boolean).join(" · ");
}
