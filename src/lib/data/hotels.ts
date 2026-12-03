export interface Room {
  name: string;
  price?: number;
  peak?: number;
  blossom?: number;
  off?: number;
  double?: number;
  triple?: number;
  quad?: number;
  low?: number | number[];
  high?: number | number[];
  extra_mattress?: number;
  image?: string; // Room photo URL
}

export interface Hotel {
  id: string;
  name: string;
  location?: "Keran" | "Neelum" | "Sharda" | "Arangkel" | "Taobat" | "Kalam" | "Malam Jabba" | "Bahrain" | "Fizaghat";
  city:
    | "Skardu"
    | "Hunza"
    | "Swat"
    | "Kashmir"
    | "Astore"
      | "Fairy Meadows"
    | "Khaplu"
    | "Shogran"
    | "Islamabad"
    | "Nathia Gali"
    | "Murree"
    | "Naran"
    | "Chilas"
    | "Besham"
    | "Balakot";
  image?: string; // Hotel main photo URL
  rooms: Room[];
  seasons?: {
    peak?: string;
    blossom?: string;
    off?: string;
    low?: string;
    high?: string;
    [key: string]: string | undefined;
  };
}

export const MAX_GUESTS_PER_ROOM = 4;

export const hotels: Hotel[] = [
  {
    id: "skardu-dera-lamsa",
    name: "Skardu Dera Lamsa",
    city: "Skardu",
    seasons: {
      peak: "June - September",
      blossom: "March - May",
      off: "August - February",
    },
    rooms: [
      {
        name: "Lamsa Executive Room",
        peak: 35000,
        blossom: 26999,
        off: 21850,
        image: "https://images.booking.com/data2/Hotel/72/720/72087/72087_362_z.jpg",
      },
      {
        name: "Dera Deluxe Room",
        peak: 30000,
        blossom: 22500,
        off: 19500,
        image: "https://images.booking.com/data2/Hotel/72/720/72087/72087_363_z.jpg",
      },
      {
        name: "Dera Family Suite",
        peak: 55000,
        blossom: 35999,
        off: 31999,
        image: "https://images.booking.com/data2/Hotel/72/720/72087/72087_364_z.jpg",
      },
      {
        name: "Heritage Villa",
        peak: 79900,
        blossom: 60999,
        off: 45999,
        image: "https://images.booking.com/data2/Hotel/72/720/72087/72087_365_z.jpg",
      },
    ],
  },
  {
    id: "hispar-hotel-skardu",
    name: "Hispar Hotel Skardu",
    city: "Skardu",
    image: "https://images.booking.com/data2/Hotel/73/735/73517/73517a_z.jpg",
    rooms: [
      { name: "Standard", price: 12000, image: "https://images.booking.com/data2/Hotel/73/735/73517/73517_262_z.jpg" },
      { name: "Deluxe", price: 16000, image: "https://images.booking.com/data2/Hotel/73/735/73517/73517_263_z.jpg" },
      { name: "Deluxe Family", price: 16000, image: "https://images.booking.com/data2/Hotel/73/735/73517/73517_264_z.jpg" },
      { name: "Deluxe Plus", price: 18000, image: "https://images.booking.com/data2/Hotel/73/735/73517/73517_265_z.jpg" },
      { name: "Deluxe Family Plus", price: 18000, image: "https://images.booking.com/data2/Hotel/73/735/73517/73517_266_z.jpg" },
    ],
  },
  {
    id: "khoj-hotel-skardu",
    name: "Khoj Hotel Skardu",
    city: "Skardu",
    image: "https://images.booking.com/data2/Hotel/74/745/74512/74512a_z.jpg",
    seasons: {
      peak: "May - September",
      off: "September - February",
    },
    rooms: [
      {
        name: "River Edge King Hammock Villa",
        peak: 52000,
        off: 42000,
        image: "https://images.booking.com/data2/Hotel/74/745/74512_101_z.jpg",
      },
      {
        name: "River View Loft Villa",
        peak: 48000,
        off: 38000,
        image: "https://images.booking.com/data2/Hotel/74/745/74512_102_z.jpg",
      },
      {
        name: "River View Family Villa",
        peak: 48000,
        off: 38000,
        image: "https://images.booking.com/data2/Hotel/74/745/74512_103_z.jpg",
      },
      {
        name: "River Edge Loft Hammock Villa",
        peak: 57000,
        off: 47000,
        image: "https://images.booking.com/data2/Hotel/74/745/74512_104_z.jpg",
      },
      { name: "Executive Room", price: 25000 },
    ],
  },
  {
    id: "khar-hotel-skardu",
    name: "Khar Hotel Skardu",
    city: "Skardu",
    image: "https://images.booking.com/data2/Hotel/75/755/75523/75523a_z.jpg",
    rooms: [
      {
        name: "Twin Master",
        peak: 35000,
        off: 35000,
        image: "https://images.booking.com/data2/Hotel/75/755/75523_201_z.jpg",
      },
      {
        name: "Master",
        peak: 32500,
        off: 32500,
        image: "https://images.booking.com/data2/Hotel/75/755/75523_202_z.jpg",
      },
      { name: "Executive Room", price: 25000 },
    ],
  },
  {
    id: "ifq-premier-skardu",
    name: "IFQ Premier Skardu",
    city: "Skardu",
    image: "https://images.booking.com/data2/Hotel/76/760/76012/76012a_z.jpg",
    rooms: [
      { name: "Standard", price: 20000, image: "https://images.booking.com/data2/Hotel/76/760/76012/76012_251_z.jpg" },
      { name: "Deluxe", price: 25000, image: "https://images.booking.com/data2/Hotel/76/760/76012/76012_252_z.jpg" },
    ],
  },
  {
    id: "qayam-hotels-skardu",
    name: "Qayam Hotels Skardu",
    city: "Skardu",
    image: "https://images.booking.com/data2/Hotel/77/770/77023/77023a_z.jpg",
    rooms: [
      {
        name: "Deluxe",
        low: 16000,
        high: 27000,
      },
      {
        name: "Executive",
        low: 20000,
        high: 30000,
      },
      {
        name: "Fort Rooms",
        low: 21000,
        high: 34500,
      },
    ],
  },
  {
    id: "maple-resort-skardu",
    name: "Maple Resort Skardu",
    city: "Skardu",
    image: "https://images.booking.com/data2/Hotel/78/780/78034/78034a_z.jpg",
    rooms: [
      {
        name: "Executive Hut",
        price: 24999,
      },
      {
        name: "Premium Chalet",
        price: 34999,
      },
      {
        name: "Deluxe Rooms",
        price: 26500, // average
      },
    ],
  },
  {
    id: "himmel-hotel-skardu",
    name: "Himmel Hotel Skardu",
    city: "Skardu",
    image: "https://images.booking.com/data2/Hotel/79/790/79045/79045a_z.jpg",
    seasons: {
      peak: "May 24 - Sep 15",
      blossom: "Apr 1 - May 23",
    },
    rooms: [
      { name: "Standard", peak: 25000, blossom: 20000 },
      { name: "Deluxe", peak: 38000, blossom: 32000 },
      { name: "Riverfront Chalet", peak: 49000, blossom: 44000 },
      { name: "Royal Suite", peak: 43000, blossom: 39000 },
      { name: "Riverfront Villa", peak: 115000, blossom: 95000 },
      { name: "Penthouse", peak: 125000, blossom: 110000 },
    ],
  },
  {
    id: "shangrila-resort-skardu",
    name: "Shangrila Resort Skardu",
    city: "Skardu",
    image: "https://images.booking.com/data2/Hotel/80/800/80056/80056a_z.jpg",
    rooms: [
      { name: "Mountain View Room", price: 18000 },
      { name: "Lake Side Junior Room", price: 35000 },
      { name: "Shangrila View Room", price: 40000 },
      { name: "Lake Side Room", price: 50000 },
      { name: "Lake Side Deluxe Room", price: 55000 },
      { name: "Family Room", price: 60000 },
      { name: "Executive Suite", price: 65000 },
      { name: "Swiss Cottage", price: 75000 },
      { name: "Swiss Villa", price: 110000 },
      { name: "2 Bedroom Suite", price: 125000 },
      { name: "3 Bedroom Suite", price: 155000 },
      { name: "Shangrila Chalet", price: 210000 },
    ],
  },
  {
    id: "gumaan-resort-skardu",
    name: "Gumaan Resort Skardu",
    city: "Skardu",
    image: "https://images.booking.com/data2/Hotel/81/810/81067/81067a_z.jpg",
    seasons: {
      peak: "June - September",
      off: "September - December",
    },
    rooms: [
      { name: "Deluxe Hut", price: 26000 },
      { name: "Executive Hut", price: 30000 },
      { name: "Presidential Suite", price: 39000 },
      { name: "Family Suite", price: 45000 },
    ],
  },
  {
    id: "rockview-hotel-skardu",
    name: "Rockview Hotel Skardu",
    city: "Skardu",
    image: "https://images.booking.com/data2/Hotel/82/820/82078/82078a_z.jpg",
    rooms: [
      { name: "Standard", price: 5000 },
    ],
  },
  {
    id: "mountain-view-hotel-skardu",
    name: "Mountain View Hotel Skardu",
    city: "Skardu",
    image: "https://images.booking.com/data2/Hotel/83/830/83089/83089a_z.jpg",
    rooms: [
      { name: "Standard", price: 5000 },
    ],
  },
  {
    id: "dream-land-hotel-skardu",
    name: "Dream Land Hotel Skardu",
    city: "Skardu",
    image: "https://images.booking.com/data2/Hotel/84/840/84090/84090a_z.jpg",
    rooms: [
      { name: "Standard", price: 5000 },
    ],
  },
  {
    id: "abbashah-hotel-skardu",
    name: "Abbashah Hotel Skardu",
    city: "Skardu",
    image: "https://images.booking.com/data2/Hotel/85/850/85091/85091a_z.jpg",
    rooms: [
      { name: "Standard", price: 5000 },
    ],
  },
  {
    id: "pc-skardu",
    name: "PC Skardu",
    city: "Skardu",
    rooms: [{ name: "Executive Room", price: 40000 }],
  },
  {
    id: "skardu-view",
    name: "Skardu View",
    city: "Skardu",
    rooms: [{ name: "Standard Room", price: 5000 }],
  },
  {
    id: "mulberry-hotel-hunza",
    name: "Mulberry Hotel Hunza",
    city: "Hunza",
    image: "https://images.booking.com/data2/Hotel/86/860/86002/86002a_z.jpg",
    rooms: [
      { name: "Deluxe", price: 16500 },
      { name: "Executive", price: 19500 },
      { name: "Family Hut", price: 38500 },
    ],
  },
  {
    id: "hermes-hotel-hunza",
    name: "Hermes Hotel Hunza",
    city: "Hunza",
    image: "https://images.booking.com/data2/Hotel/87/870/87003/87003a_z.jpg",
    rooms: [
      { name: "Standard", price: 8500 },
      { name: "Deluxe", price: 13500 },
    ],
  },
  {
    id: "offto-resort-hunza",
    name: "Offto Resort Hunza",
    city: "Hunza",
    image: "https://images.booking.com/data2/Hotel/88/880/88004/88004a_z.jpg",
    seasons: {
      low: "Jan - May, Oct - Dec",
      high: "June - September",
    },
    rooms: [
      {
        name: "1 Chalet Bedroom",
        low: 22000,
        high: 27000,
      },
      {
        name: "2 Chalet Bedroom",
        low: 43000,
        high: 53000,
      },
      {
        name: "3 Chalet Villa",
        low: 81000,
        high: 86000,
        extra_mattress: 3000,
      },
      {
        name: "Orchard Hut 1 Bed",
        low: 19000,
        high: 23000,
      },
      {
        name: "Orchard Hut 2 Bed",
        low: 33000,
        high: 45000,
      },
    ],
  },
  {
    id: "farme-resort-hunza",
    name: "Farme Resort Hunza",
    city: "Hunza",
    image: "https://images.booking.com/data2/Hotel/89/890/89005/89005a_z.jpg",
    rooms: [
      { name: "Standard Room (Double)", double: 12000 },
      { name: "Standard Room (Triple)", triple: 14000 },
      { name: "Deluxe Balcony Room (Double)", double: 20000 },
      { name: "Deluxe Balcony Room (Triple)", triple: 23000 },
      { name: "Deluxe Terrace Room (Double)", double: 25000 },
      { name: "Deluxe Terrace Room (Triple)", triple: 28000 },
      { name: "Panoramic Room (Double)", double: 30000 },
      { name: "Panoramic Room (Triple)", triple: 35000 },
      { name: "Junior Suite (Double)", double: 35000 },
      { name: "Junior Suite (Triple)", triple: 38000 },
      { name: "Junior Suite (Quad)", quad: 41000 },
      { name: "Penthouse Suite (Double)", double: 50000 },
      { name: "Penthouse Suite (Quad)", quad: 60000 },
      { name: "Presidential Suite (Double)", double: 55000 },
      { name: "Presidential Suite (Quad)", quad: 65000 },
    ],
  },
  {
    id: "qayam-hotels-hunza",
    name: "Qayam Hotels Hunza",
    city: "Hunza",
    image: "https://images.booking.com/data2/Hotel/90/900/90006/90006a_z.jpg",
    rooms: [
      {
        name: "Standard (Double)",
        low: 8000,
        high: 9500,
      },
      {
        name: "Standard (Triple)",
        low: 10500,
        high: 11000,
      },
      {
        name: "Deluxe",
        low: 10500,
        high: 12500,
      },
      {
        name: "Executive (Double)",
        low: 12000,
        high: 14500,
      },
      {
        name: "Executive (Triple)",
        low: 15000,
        high: 16500,
      },
    ],
  },
  {
    id: "the-consorts-resort-hunza",
    name: "The Consorts Resort Hunza",
    city: "Hunza",
    image: "https://images.booking.com/data2/Hotel/91/910/91007/91007a_z.jpg",
    rooms: [
      { name: "Deluxe", price: 25000 },
      { name: "Contemporary With Balcony", price: 35000 },
      { name: "Exclusive With Infinity View & Balcony", price: 45000 },
    ],
  },
  {
    id: "al-barakaat-hotel-hunza",
    name: "Al-Barakaat Hotel Hunza",
    city: "Hunza",
    image: "https://images.booking.com/data2/Hotel/92/920/92008/92008a_z.jpg",
    seasons: {
      low: "May",
    },
    rooms: [
      { name: "Single Bed (1 Person, Breakfast, WiFi)", price: 5000 },
      { name: "Double Room (1 Master, Breakfast, WiFi)", price: 6000 },
      { name: "Twin Bed (2 Singles, Breakfast, WiFi)", price: 6000 },
      { name: "Deluxe Room (1 Master + 1 Single, Breakfast, WiFi)", price: 8000 },
    ],
  },
  {
    id: "hunza-bliss-hunza",
    name: "Hunza Bliss",
    city: "Hunza",
    image: "https://images.booking.com/data2/Hotel/93/930/93009/93009a_z.jpg",
    rooms: [
      { name: "Standard Room (1 Master + 1 Sofa Bed)", price: 8000 },
      { name: "Standard Triple (1 Master + 1 Single Bed)", price: 8500 },
      { name: "Standard Family (2 Master + 1 Single Bed)", price: 10500 },
      { name: "Deluxe Room (1 Master + 1 Sofa Bed)", price: 11500 },
      { name: "Deluxe Triple (1 Master + 1 Single Bed)", price: 12000 },
      { name: "Deluxe Family (2 Master + 1 Single Bed)", price: 14000 },
      { name: "Deluxe Family Suite (2 Splendid Large Size Rooms, upto 7-9 persons)", price: 20000 },
      { name: "Executive Family Room (2 King-Sized Master Beds + 1 Sofa Bed, Mountain View)", price: 18500 },
      { name: "Executive Family Suite (2 Splendid Large Rooms, 2 Private Washrooms, Upto 9-10 persons)", price: 35500 },
    ],
  },
  {
    id: "gb-inn-hunza",
    name: "GB Inn Hunza",
    city: "Hunza",
    rooms: [{ name: "Standard Room", price: 5000 }],
  },
  {
    id: "white-apricot-hunza",
    name: "White Apricot Hunza",
    city: "Hunza",
    rooms: [{ name: "Standard Room", price: 5000 }],
  },
  {
    id: "rakaposhi-inn-hunza",
    name: "Rakaposhi Inn Hunza",
    city: "Hunza",
    rooms: [{ name: "Standard Room", price: 5000 }],
  },
  {
    id: "hotel-swan-hunza",
    name: "Hotel Swan Hunza",
    city: "Hunza",
    rooms: [{ name: "Standard Room", price: 5000 }],
  },
  {
    id: "trail-and-tales-hunza",
    name: "Trail and Tales Hunza",
    city: "Hunza",
    rooms: [{ name: "Deluxe Room", price: 12000 }],
  },
  {
    id: "karvan-saraye-hunza",
    name: "Karvan Saraye Hunza",
    city: "Hunza",
    rooms: [{ name: "Deluxe Room", price: 12000 }],
  },
  {
    id: "baskochi-resort-hunza",
    name: "Baskochi Resort Hunza",
    city: "Hunza",
    rooms: [{ name: "Deluxe Room", price: 12000 }],
  },
  {
    id: "hunza-elites-hunza",
    name: "Hunza Elites",
    city: "Hunza",
    rooms: [{ name: "Deluxe Room", price: 12000 }],
  },
  {
    id: "best-western-hunza",
    name: "Best Western Hunza",
    city: "Hunza",
    rooms: [
      { name: "Deluxe Room", price: 20000 },
      { name: "Executive Room", price: 50000 },
    ],
  },
  {
    id: "hunza-serena-hunza",
    name: "Hunza Serena",
    city: "Hunza",
    rooms: [{ name: "Executive Room", price: 50000 }],
  },
  {
    id: "hunza-darbar-hunza",
    name: "Hunza Darbar",
    city: "Hunza",
    rooms: [{ name: "Executive Room", price: 50000 }],
  },
  {
    id: "pc-attabad-hunza",
    name: "PC Attabad Hunza",
    city: "Hunza",
    rooms: [{ name: "Executive Room", price: 50000 }],
  },
  {
    id: "eagle-nest-hunza",
    name: "Eagle Nest Hunza",
    city: "Hunza",
    rooms: [{ name: "Executive Room", price: 50000 }],
  },
  {
    id: "sun-rise-hotel-chilas",
    name: "Sun Rise Hotel Chilas",
    city: "Chilas",
    image: "https://images.booking.com/data2/Hotel/94/940/94010/94010a_z.jpg",
    rooms: [
      { name: "Standard Room", price: 5000, image: "https://images.booking.com/data2/Hotel/94/940/94010/94010_431_z.jpg" },
    ],
  },
  {
    id: "ramada-hotel-besham",
    name: "Ramada Hotel Besham",
    city: "Besham",
    rooms: [{ name: "Standard Room", price: 5000 }],
  },
  {
    id: "besham-inn",
    name: "Besham Inn",
    city: "Besham",
    rooms: [{ name: "Deluxe Room", price: 12000 }],
  },
  {
    id: "hilton-besham",
    name: "Hilton Besham",
    city: "Besham",
    rooms: [{ name: "Executive Room", price: 20000 }],
  },
  {
    id: "eagle-nest-swat",
    name: "Eagle Nest Swat",
    city: "Swat",
    location: "Malam Jabba",
    rooms: [
      { name: "Standard", price: 5000 },
      { name: "Deluxe", price: 7000 },
    ],
  },
  {
    id: "blue-ocean-kalam",
    name: "Blue Ocean Kalam",
    city: "Swat",
    location: "Kalam",
    rooms: [
      { name: "Couple", price: 6000 },
      { name: "Standard", price: 7500 },
      { name: "Executive", price: 10500 },
      { name: "Suite", price: 18000 },
    ],
  },
  {
    id: "swat-palace-hotel",
    name: "Swat Palace Hotel",
    city: "Swat",
    rooms: [
      { name: "Deluxe Twin", price: 14500 },
      { name: "Executive King", price: 16500 },
      { name: "Presidential Suite", price: 30000 },
    ],
  },
  {
    id: "kuwait-continental-swat",
    name: "Kuwait Continental Swat",
    city: "Swat",
    location: "Malam Jabba",
    rooms: [
      { name: "Budget Room", price: 5999 },
      { name: "Standard", price: 11999 },
      { name: "Deluxe", price: 13999 },
      { name: "Family Deluxe", price: 14999 },
      { name: "Presidential", price: 17999 },
    ],
  },
  {
    id: "bulj-al-swat",
    name: "Bulj Al Swat Hotel",
    city: "Swat",
    rooms: [
      { name: "Standard Room", price: 15500 },
      { name: "Deluxe Room", price: 22000 },
      {
        name: "Superior Deluxe with Jacuzzi",
        price: 32000,
        image: "/images/package-cards/images__destinations__bulj-al-swat-superior-deluxe.webp",
      },
    ],
  },
  {
    id: "kuwait-continental-bahrain",
    name: "Kuwait Continental (Bahrain)",
    city: "Swat",
    location: "Bahrain",
    rooms: [
      { name: "Standard", price: 5000 },
      { name: "Deluxe", price: 12000 },
    ],
  },
  {
    id: "bahrain-continental",
    name: "Bahrain Continental",
    city: "Swat",
    location: "Bahrain",
    rooms: [
      { name: "Standard", price: 5000 },
      { name: "Deluxe", price: 12000 },
    ],
  },
  {
    id: "north-hills-bahrain",
    name: "North Hills (Bahrain)",
    city: "Swat",
    location: "Bahrain",
    rooms: [
      { name: "Standard", price: 5000 },
      { name: "Deluxe", price: 12000 },
    ],
  },
  {
    id: "hill-city-hotel-fizaghat",
    name: "Hill City Hotel (Fizaghat)",
    city: "Swat",
    location: "Fizaghat",
    rooms: [{ name: "Standard", price: 5000 }],
  },
  {
    id: "hotel-one-swat-fizaghat",
    name: "Hotel One Swat (Fizaghat)",
    city: "Swat",
    location: "Fizaghat",
    rooms: [{ name: "Executive", price: 25000 }],
  },
  {
    id: "river-nest-fizaghat",
    name: "River Nest (Fizaghat)",
    city: "Swat",
    location: "Fizaghat",
    rooms: [{ name: "Standard", price: 5000 }],
  },
  {
    id: "north-palace-khaplu",
    name: "North Palace Khaplu",
    city: "Khaplu",
    rooms: [
      { name: "Budget Suite", price: 5999 },
      { name: "Deluxe Suite", price: 15000 },
      { name: "Premium Suite", price: 29999 },
    ],
  },
  {
    id: "semari-resort-kashmir",
    name: "Semari Resort Kashmir",
    city: "Kashmir",
    rooms: [
      { name: "Camps", price: 15000 },
      { name: "Huts", price: 27000 },
      { name: "Cottages", price: 34000 },
    ],
  },
  {
    id: "spruce-resort-shogran",
    name: "Spruce Resort Shogran",
    city: "Shogran",
    rooms: [
      { name: "Standard", price: 13000 },
      { name: "Deluxe", price: 17000 },
      { name: "Luxury Suite", price: 52000 },
    ],
  },
  {
    id: "spruce-resort-khanian",
    name: "Spruce Resort Khanian",
    city: "Shogran",
    rooms: [
      { name: "Standard", price: 13500 },
      { name: "Luxury Family", price: 39500 },
      { name: "Presidential Suite", price: 65500 },
    ],
  },
  {
    id: "hotel-index-islamabad",
    name: "Hotel Index Islamabad",
    city: "Islamabad",
    rooms: [
      { name: "Standard Master", price: 6500 },
      { name: "Standard Triple", price: 7000 },
      { name: "Standard Quad", price: 7500 },
      { name: "Standard Penta", price: 8500 },
    ],
  },
  {
    id: "grand-hotel-islamabad",
    name: "Grand Hotel Islamabad",
    city: "Islamabad",
    rooms: [
      { name: "Standard Room (+tax)", price: 18000 },
      { name: "Deluxe Room (+tax)", price: 20000 },
      { name: "Executive Room (+tax)", price: 22000 },
      { name: "Family Room (+tax)", price: 24000 },
    ],
  },
  {
    id: "hotel-redline-islamabad",
    name: "Hotel Redline Islamabad",
    city: "Islamabad",
    rooms: [
      { name: "Standard Single", price: 7000 },
      { name: "Standard Double", price: 9360 },
      { name: "Standard Triple", price: 11700 },
    ],
  },
  {
    id: "sharda-lodge-kashmir",
    name: "Sharda Lodge",
    city: "Kashmir",
    location: "Sharda",
    rooms: [
      { name: "River Facing Room", price: 7500 },
      { name: "Standard View Room", price: 6500 },
      { name: "Deluxe Room", price: 15000 },
    ],
  },
  {
    id: "greenland-guest-house-taobat",
    name: "Greenland Guest House",
    city: "Kashmir",
    location: "Taobat",
    rooms: [{ name: "Standard", price: 7000 }],
  },
  {
    id: "neelum-resort-taobat",
    name: "Neelum Resort Taobat",
    city: "Kashmir",
    location: "Taobat",
    rooms: [{ name: "Deluxe", price: 15000 }],
  },
  {
    id: "river-chalet-state-continental-taobat",
    name: "River Chalet by State Continental",
    city: "Kashmir",
    location: "Taobat",
    rooms: [{ name: "Executive", price: 27000 }],
  },
  {
    id: "cedarwood-hotel-taobat",
    name: "Cedarwood Hotel",
    city: "Kashmir",
    location: "Taobat",
    rooms: [
      { name: "Deluxe", price: 15000 },
      { name: "Executive", price: 25000 },
    ],
  },
  {
    id: "nathia-lodge-nathia-gali",
    name: "Nathia Lodge",
    city: "Nathia Gali",
    rooms: [
      { name: "Ground Floor", price: 15000 },
      { name: "First Floor Family Deluxe", price: 18500 },
      { name: "Second Floor Family Premium", price: 30000 },
      { name: "Full Lodge", price: 45000 },
    ],
  },
  {
    id: "snowline-residence-nathia-gali",
    name: "Snowline Residence",
    city: "Nathia Gali",
    image: "/images/package-cards/images__destinations__snowline-luxury-suite.webp",
    rooms: [
      {
        name: "Deluxe Suite (3 persons)",
        price: 15000,
        extra_mattress: 1500,
        image: "/images/package-cards/images__destinations__snowline-luxury-suite.webp",
      },
      {
        name: "Luxury Suite (3 persons)",
        price: 22000,
        extra_mattress: 1500,
        image: "/images/package-cards/images__destinations__snowline-luxury-suite.webp",
      },
      {
        name: "Executive Suite (5 persons)",
        price: 35000,
        extra_mattress: 1500,
        image: "/images/package-cards/images__destinations__snowline-luxury-suite.webp",
      },
      {
        name: "Deluxe Suite Plus (5 persons)",
        price: 20000,
        extra_mattress: 1500,
        image: "/images/package-cards/images__destinations__snowline-luxury-suite.webp",
      },
    ],
  },
  {
    id: "mount-vista-resort-nathia-gali",
    name: "Mount Vista Resort",
    city: "Nathia Gali",
    rooms: [{ name: "Standard Room", price: 5000 }],
  },
  {
    id: "red-apple-hotel-nathia-gali",
    name: "Red Apple Hotel",
    city: "Nathia Gali",
    rooms: [{ name: "Standard Room", price: 5000 }],
  },
  {
    id: "relax-inn-nathia-gali",
    name: "Relax Inn Nathia Gali",
    city: "Nathia Gali",
    rooms: [{ name: "Deluxe Room", price: 15000 }],
  },
  {
    id: "the-cloud-express-nathia-gali",
    name: "The Cloud Express",
    city: "Nathia Gali",
    rooms: [{ name: "Executive Room", price: 25000 }],
  },
  {
    id: "zesora-nathia-gali",
    name: "Zesora Nathia Gali",
    city: "Nathia Gali",
    rooms: [{ name: "Executive Room", price: 40000 }],
  },
  {
    id: "double-tree-nathia-gali",
    name: "Double Tree by Hilton Nathia Gali",
    city: "Nathia Gali",
    rooms: [{ name: "Executive Room", price: 50000 }],
  },
  {
    id: "state-continental-arangkel",
    name: "State Continental",
    city: "Kashmir",
    location: "Arangkel",
    rooms: [
      { name: "Standard", price: 7000 },
      { name: "Deluxe", price: 15000 },
      { name: "Executive", price: 25000 },
    ],
  },
  {
    id: "arangkel-residency",
    name: "Arangkel Residency",
    city: "Kashmir",
    location: "Arangkel",
    rooms: [{ name: "Standard", price: 7000 }],
  },
  {
    id: "khanabados-arangkel",
    name: "Khanabados",
    city: "Kashmir",
    location: "Arangkel",
    rooms: [{ name: "Executive", price: 25000 }],
  },
  {
    id: "gul-palace-arangkel",
    name: "Gul Palace",
    city: "Kashmir",
    location: "Arangkel",
    rooms: [{ name: "Standard", price: 7000 }],
  },
  {
    id: "one-plus-corridor-arangkel",
    name: "1+ Corridor",
    city: "Kashmir",
    location: "Arangkel",
    rooms: [{ name: "Standard", price: 7000 }],
  },
  {
    id: "keran-neelum-elites",
    name: "Keran Neelum Elites",
    city: "Kashmir",
    location: "Keran",
    rooms: [
      { name: "Standard", price: 5000 },
      { name: "Deluxe", price: 15000 },
    ],
  },
  {
    id: "keran-luxus",
    name: "Keran Luxus",
    city: "Kashmir",
    location: "Keran",
    rooms: [
      { name: "Standard", price: 5000 },
      { name: "Deluxe", price: 15000 },
    ],
  },
  {
    id: "keran-retreat",
    name: "Keran Retreat",
    city: "Kashmir",
    location: "Keran",
    rooms: [
      { name: "Deluxe", price: 15000 },
      { name: "Executive", price: 25000 },
    ],
  },
  {
    id: "keran-resort",
    name: "Keran Resort",
    city: "Kashmir",
    location: "Keran",
    rooms: [{ name: "Deluxe", price: 12000 }],
  },
  {
    id: "keran-residency",
    name: "Keran Residency",
    city: "Kashmir",
    location: "Keran",
    rooms: [
      { name: "Standard", price: 5000 },
      { name: "Deluxe", price: 15000 },
      { name: "Executive", price: 25000 },
    ],
  },
  {
    id: "green-village-neelum",
    name: "Green Village",
    city: "Kashmir",
    location: "Neelum",
    rooms: [{ name: "Standard", price: 5000 }],
  },
  {
    id: "cozy-cottage-neelum",
    name: "Cozy Cottage",
    city: "Kashmir",
    location: "Neelum",
    rooms: [
      { name: "Deluxe", price: 15000 },
      { name: "Executive", price: 25000 },
    ],
  },
  {
    id: "selina-inn-neelum",
    name: "Selina Inn",
    city: "Kashmir",
    location: "Neelum",
    rooms: [{ name: "Standard", price: 5000 }],
  },
  {
    id: "swiss-wood-cottage-neelum",
    name: "Swiss Wood Cottage",
    city: "Kashmir",
    location: "Neelum",
    rooms: [{ name: "Executive", price: 25000 }],
  },
  {
    id: "neelum-green-hills",
    name: "Neelum Green Hills",
    city: "Kashmir",
    location: "Neelum",
    rooms: [{ name: "Standard", price: 5000 }],
  },
  {
    id: "gillani-guest-house-neelum",
    name: "Gillani Guest House",
    city: "Kashmir",
    location: "Neelum",
    rooms: [{ name: "Standard", price: 5000 }],
  },
  {
    id: "swiss-wood-cottages-naran",
    name: "Swiss Wood Cottages Naran",
    city: "Naran",
    seasons: {
      low: "May, Sep - Oct",
      high: "Jun - Aug",
    },
    rooms: [
      { name: "Master Bed (2 persons, Breakfast included)", low: 10500, high: 21000 },
      { name: "Triple Bed (3 persons, Breakfast included)", low: 11500, high: 22000 },
      { name: "Four Bed (4 persons, Breakfast included)", low: 12500, high: 24000 },
      { name: "Suite Room (7 persons, Breakfast included)", low: 17500, high: 32000 },
    ],
  },
  {
    id: "hotel-mount-feast-naran",
    name: "Hotel Mount Feast Naran",
    city: "Naran",
    rooms: [
      { name: "Deluxe w/o balcony", price: 13000 },
      { name: "Deluxe with balcony", price: 14500 },
      { name: "Executive room", price: 18500 },
      { name: "Executive addon", price: 20000 },
      { name: "Triplet room", price: 20000 },
      { name: "Quad room", price: 24000 },
      { name: "Family room", price: 26000 },
      { name: "Presidential Suite", price: 44000 },
      { name: "Executive Suite", price: 35000 },
    ],
  },
  {
    id: "riviera-resort-naran",
    name: "Riviera Resort Naran",
    city: "Naran",
    seasons: {
      low: "May, Aug - Nov",
      high: "Jun - Aug",
    },
    rooms: [
      { name: "Standard Room (1 Master Bed, Breakfast)", low: 10000, high: 15000 },
      { name: "Master Suite (1 Bed, Living Room, Terrace, Breakfast)", low: 25000, high: 30000 },
      { name: "Family Deluxe Room River View (1 Master + 1 Single, Terrace, Breakfast)", low: 18000, high: 22000 },
      { name: "Family Deluxe Room Mountain View (1 Master + 1 Single, Terrace, Breakfast)", low: 15000, high: 20000 },
      { name: "VIP Deluxe Room River View (1 Master + 1 Single + 4 Person Sitting, Spacious, Terrace, Breakfast)", low: 22000, high: 27000 },
      { name: "Royal Suite/Apartment River View (2 Bed Rooms, Lounge with 12 Sofa Seats, 10 Seater Dining Table, Terrace, Breakfast)", low: 40000, high: 55000 },
      { name: "VIP Suite/Apartment Mountain View (3 Bed Rooms, Lounge with 12 Sofa Seats, 10 Seater Dining Table, Terrace, Breakfast)", low: 45000, high: 60000 },
      { name: "Executive Suite/Apartment River View (3 Bed Rooms, Lounge with 14 Sofa Seats, 12 Seater Dining Table, Terrace, Breakfast)", low: 55000, high: 70000 },
    ],
  },
  {
    id: "kings-inn-naran",
    name: "Kings Inn Naran",
    city: "Naran",
    rooms: [
      { name: "Standard Room", price: 7000 },
    ],
  },
  {
    id: "hotel-shambala-fairy-meadows",
    name: "Hotel Shambala",
    city: "Fairy Meadows",
    rooms: [
      { name: "Standard", price: 5000 },
      { name: "Deluxe", price: 15000 },
      { name: "Executive", price: 25000 },
    ],
  },
  {
    id: "hotel-gateway-fairy-meadows",
    name: "Hotel Gateway",
    city: "Fairy Meadows",
    rooms: [
      { name: "Standard", price: 5000 },
    ],
  },
  {
    id: "hotel-raikot-serai-fairy-meadows",
    name: "Hotel Raikot Serai",
    city: "Fairy Meadows",
    rooms: [
      { name: "Standard", price: 5000 },
      { name: "Deluxe", price: 15000 },
      { name: "Executive", price: 25000 },
    ],
  },
  {
    id: "wazir-inn-astore",
    name: "Wazir Inn",
    city: "Astore",
    rooms: [{ name: "Deluxe Room", price: 18000 }],
  },
  {
    id: "brown-bear-hotel-astore",
    name: "Brown Bear Hotel",
    city: "Astore",
    rooms: [
      { name: "Standard Room", price: 5000 },
      { name: "Deluxe Room", price: 15000 },
    ],
  },
  {
    id: "astore-inn",
    name: "Astore Inn",
    city: "Astore",
    rooms: [{ name: "Standard Room", price: 5000 }],
  },
  {
    id: "kamran-hotel-astore",
    name: "Kamran Hotel",
    city: "Astore",
    rooms: [{ name: "Deluxe Room", price: 15000 }],
  },
  {
    id: "2nd-home-hotel-murree",
    name: "2nd Home Hotel",
    city: "Murree",
    rooms: [{ name: "Deluxe Room", price: 10000 }],
  },
  {
    id: "sky-square-murree",
    name: "Sky Square Murree",
    city: "Murree",
    rooms: [{ name: "Deluxe Room", price: 15000 }],
  },
  {
    id: "romi-lodge-murree",
    name: "Romi Lodge",
    city: "Murree",
    rooms: [{ name: "Executive Room", price: 30000 }],
  },
  {
    id: "mount-heaven-murree",
    name: "Mount Heaven",
    city: "Murree",
    rooms: [{ name: "Standard Room", price: 5000 }],
  },
  {
    id: "royal-shangrila-balakot",
    name: "Royal Shangrila",
    city: "Balakot",
    rooms: [{ name: "Standard", price: 5000 }],
  },
  {
    id: "pine-track-balakot",
    name: "Pine Track",
    city: "Balakot",
    rooms: [
      { name: "Standard", price: 5000 },
      { name: "Deluxe", price: 12000 },
      { name: "Executive", price: 25000 },
    ],
  },
  {
    id: "pine-park-by-agha-balakot",
    name: "Pine Park by Agha",
    city: "Balakot",
    rooms: [{ name: "Standard", price: 5000 }],
  },
  {
    id: "royal-park-balakot",
    name: "Royal Park",
    city: "Balakot",
    rooms: [{ name: "Standard", price: 5000 }],
  },
  {
    id: "dcozy-resort-balakot",
    name: "Dcozy Resort",
    city: "Balakot",
    rooms: [{ name: "Deluxe", price: 12000 }],
  },
  {
    id: "white-palace-balakot",
    name: "White Palace",
    city: "Balakot",
    rooms: [{ name: "Deluxe", price: 12000 }],
  },
  {
    id: "snowland-resort-skardu",
    name: "Snowland Resort",
    city: "Skardu",
    rooms: [{ name: "Deluxe Room", price: 15000 }],
  },
  {
    id: "hotel-summit-skardu",
    name: "Hotel Summit",
    city: "Skardu",
    rooms: [{ name: "Deluxe Room", price: 15000 }],
  },
  {
    id: "hotel-areena-skardu",
    name: "Hotel Areena",
    city: "Skardu",
    rooms: [{ name: "Deluxe Room", price: 15000 }],
  },
  {
    id: "oasis-resort-skardu",
    name: "Oasis Resort",
    city: "Skardu",
    rooms: [{ name: "Deluxe Room", price: 15000 }],
  },
  {
    id: "skardu-saraye",
    name: "Skardu Saraye",
    city: "Skardu",
    rooms: [{ name: "Deluxe Room", price: 15000 }],
  },
  {
    id: "alnoor-starlet-skardu",
    name: "Alnoor Starlet",
    city: "Skardu",
    rooms: [{ name: "Deluxe Room", price: 15000 }],
  },
  {
    id: "signature-skardu",
    name: "Signature Skardu",
    city: "Skardu",
    rooms: [{ name: "Deluxe Room", price: 15000 }],
  },
  {
    id: "suv-residency-skardu",
    name: "SUV Residency",
    city: "Skardu",
    rooms: [{ name: "Deluxe Room", price: 15000 }],
  },
  {
    id: "maple-hotels-skardu",
    name: "Maple Hotels Skardu",
    city: "Skardu",
    rooms: [{ name: "Deluxe Room", price: 15000 }],
  },
  {
    id: "dirleh-hotel-skardu",
    name: "Dirleh Hotel",
    city: "Skardu",
    rooms: [{ name: "Executive Room", price: 25000 }],
  },
  {
    id: "pc-legacy-skardu",
    name: "PC Legacy",
    city: "Skardu",
    rooms: [{ name: "Executive Room", price: 25000 }],
  },
  {
    id: "rivaj-resort-skardu",
    name: "Rivaj Resort",
    city: "Skardu",
    rooms: [{ name: "Executive Room", price: 25000 }],
  },
  {
    id: "tibet-hotel-skardu",
    name: "Tibet Hotel",
    city: "Skardu",
    rooms: [{ name: "Executive Room", price: 25000 }],
  },
  {
    id: "dynasty-hotel-skardu",
    name: "Dynasty Hotel",
    city: "Skardu",
    rooms: [{ name: "Executive Room", price: 25000 }],
  },
  {
    id: "shigar-serena",
    name: "Shigar Serena",
    city: "Skardu",
    rooms: [{ name: "Executive Room", price: 25000 }],
  },
  {
    id: "hashupi-resort-skardu",
    name: "Hashupi Resort",
    city: "Skardu",
    rooms: [{ name: "Executive Room", price: 25000 }],
  },
  {
    id: "lodges-by-baron-hunza",
    name: "Lodges by Baron",
    city: "Hunza",
    rooms: [{ name: "Executive Room", price: 25000 }],
  },
  {
    id: "apex-hotels-hunza",
    name: "Apex Hotels",
    city: "Hunza",
    rooms: [{ name: "Executive Room", price: 25000 }],
  },
  {
    id: "pc-legacy-nasirabad-hunza",
    name: "PC Legacy Nasirabad",
    city: "Hunza",
    rooms: [{ name: "Executive Room", price: 25000 }],
  },
  {
    id: "arcadian-inn-hunza",
    name: "Arcadian Inn",
    city: "Hunza",
    rooms: [{ name: "Deluxe Room", price: 15000 }],
  },
  {
    id: "rainbow-inn-hunza",
    name: "Rainbow Inn",
    city: "Hunza",
    rooms: [{ name: "Deluxe Room", price: 15000 }],
  },
  {
    id: "hunza-horizon",
    name: "Hunza Horizon",
    city: "Hunza",
    rooms: [{ name: "Deluxe Room", price: 15000 }],
  },
  {
    id: "horizon-resort-hunza",
    name: "Horizon Resort",
    city: "Hunza",
    rooms: [{ name: "Deluxe Room", price: 15000 }],
  },
  {
    id: "zen-luxus-kalam",
    name: "Zen Luxus",
    city: "Swat",
    location: "Kalam",
    rooms: [{ name: "Executive Room", price: 25000 }],
  },
  {
    id: "lemar-hotel-kalam",
    name: "Lemar Hotel",
    city: "Swat",
    location: "Kalam",
    rooms: [
      { name: "Deluxe Room", price: 15000 },
      { name: "Executive Room", price: 25000 },
    ],
  },
  {
    id: "florida-kalam",
    name: "Florida",
    city: "Swat",
    location: "Kalam",
    rooms: [{ name: "Executive Room", price: 25000 }],
  },
  {
    id: "azur-lagoon-kalam",
    name: "Azur Lagoon",
    city: "Swat",
    location: "Kalam",
    rooms: [{ name: "Executive Room", price: 25000 }],
  },
  {
    id: "kabir-hotel-kalam",
    name: "Kabir Hotel",
    city: "Swat",
    location: "Kalam",
    rooms: [{ name: "Executive Room", price: 25000 }],
  },
  {
    id: "blue-diamond-kalam",
    name: "Blue Diamond",
    city: "Swat",
    location: "Kalam",
    rooms: [{ name: "Deluxe Room", price: 15000 }],
  },
  {
    id: "royal-elite-kalam",
    name: "Royal Elite",
    city: "Swat",
    location: "Kalam",
    rooms: [{ name: "Deluxe Room", price: 15000 }],
  },
  {
    id: "holiday-inn-kalam",
    name: "Holiday Inn",
    city: "Swat",
    location: "Kalam",
    rooms: [{ name: "Deluxe Room", price: 15000 }],
  },
  {
    id: "water-vibe-hotel-kalam",
    name: "Water Vibe Hotel",
    city: "Swat",
    location: "Kalam",
    rooms: [{ name: "Deluxe Room", price: 15000 }],
  },
  {
    id: "down-town-motel-kalam",
    name: "Down Town Motel Kalam",
    city: "Swat",
    location: "Kalam",
    rooms: [{ name: "Standard", price: 5000 }],
  },
  {
    id: "new-honeymoon-hotel-kalam",
    name: "New Honeymoon Hotel",
    city: "Swat",
    location: "Kalam",
    rooms: [{ name: "Standard", price: 5000 }],
  },
  {
    id: "tember-resort-keran",
    name: "Tember Resort",
    city: "Kashmir",
    location: "Keran",
    rooms: [{ name: "Executive Room", price: 25000 }],
  },
  {
    id: "tourist-huts-keran",
    name: "Tourist Huts",
    city: "Kashmir",
    location: "Keran",
    rooms: [{ name: "Executive Room", price: 25000 }],
  },
  {
    id: "vadi-hotels-sharda",
    name: "Vadi Hotels",
    city: "Kashmir",
    location: "Sharda",
    rooms: [{ name: "Deluxe Room", price: 15000 }],
  },
  {
    id: "3-dot-resort-arangkel",
    name: "3 Dot Resort",
    city: "Kashmir",
    location: "Arangkel",
    rooms: [{ name: "Deluxe Room", price: 15000 }],
  },
  {
    id: "tourist-motel-arangkel",
    name: "Tourist Motel",
    city: "Kashmir",
    location: "Arangkel",
    rooms: [{ name: "Deluxe Room", price: 15000 }],
  },
  {
    id: "wanderlust-chapter-1-arangkel",
    name: "Wanderlust Chapter 1",
    city: "Kashmir",
    location: "Arangkel",
    rooms: [{ name: "Executive Room", price: 25000 }],
  },
  {
    id: "wanderlust-chapter-2-arangkel",
    name: "Wanderlust Chapter 2",
    city: "Kashmir",
    location: "Arangkel",
    rooms: [{ name: "Executive Room", price: 25000 }],
  },
  {
    id: "lime-wood-resort-arangkel",
    name: "Lime Wood Resort",
    city: "Kashmir",
    location: "Arangkel",
    rooms: [{ name: "Executive Room", price: 25000 }],
  },
  {
    id: "shogran-oro-hotel-resort",
    name: "Shogran Oro Hotel and Resort",
    city: "Shogran",
    rooms: [
      { name: "Standard Room", price: 5000 },
      { name: "Deluxe Room", price: 15000 },
    ],
  },
  {
    id: "lalazar-family-resort-shogran",
    name: "Lalazar Family Resort",
    city: "Shogran",
    rooms: [{ name: "Deluxe Room", price: 15000 }],
  },
  {
    id: "oasis-hotel-shogran",
    name: "Oasis Hotel",
    city: "Shogran",
    rooms: [{ name: "Deluxe Room", price: 15000 }],
  },
  {
    id: "snow-palace-hotel-shogran",
    name: "Snow Palace Hotel",
    city: "Shogran",
    rooms: [{ name: "Deluxe Room", price: 15000 }],
  },
  {
    id: "hotel-elite-nathia-gali",
    name: "Hotel Elite",
    city: "Nathia Gali",
    rooms: [{ name: "Executive Room", price: 30000 }],
  },
  {
    id: "qubed-nathia-gali",
    name: "Qubed Nathia Gali",
    city: "Nathia Gali",
    rooms: [{ name: "Executive Room", price: 40000 }],
  },
  {
    id: "pc-continental-nathia-gali",
    name: "PC Continental",
    city: "Nathia Gali",
    rooms: [{ name: "Executive Room", price: 50000 }],
  },
  {
    id: "the-canvas-hotel-nathia-gali",
    name: "The Canvas Hotel",
    city: "Nathia Gali",
    rooms: [{ name: "Deluxe Room", price: 10000 }],
  },
  {
    id: "skyline-nathia-gali",
    name: "Skyline",
    city: "Nathia Gali",
    rooms: [{ name: "Deluxe Room", price: 10000 }],
  },
  {
    id: "grand-taj-hotel-murree",
    name: "Grand Taj Hotel",
    city: "Murree",
    rooms: [{ name: "Deluxe Room", price: 15000 }],
  },
  {
    id: "grand-heights-hotel-murree",
    name: "Grand Heights Hotel",
    city: "Murree",
    rooms: [{ name: "Deluxe Room", price: 15000 }],
  },
  {
    id: "fiora-hotel-murree",
    name: "Fiora Hotel",
    city: "Murree",
    rooms: [
      { name: "Deluxe Room", price: 15000 },
      { name: "Executive Room", price: 25000 },
    ],
  },
  {
    id: "move-n-pick-murree",
    name: "Move n Pick",
    city: "Murree",
    rooms: [{ name: "Deluxe Room", price: 15000 }],
  },
  {
    id: "vivapines-murree",
    name: "Vivapines",
    city: "Murree",
    rooms: [{ name: "Executive Room", price: 25000 }],
  },
  {
    id: "roomy-lodge-murree",
    name: "Roomy Lodge",
    city: "Murree",
    rooms: [{ name: "Executive Room", price: 25000 }],
  },
  {
    id: "falettis-grand-hotel-murree",
    name: "Falettis Grand Hotel",
    city: "Murree",
    rooms: [{ name: "Executive Room", price: 25000 }],
  },
  {
    id: "the-vibe-by-ambiance-murree",
    name: "The Vibe by Ambiance",
    city: "Murree",
    rooms: [{ name: "Executive Room", price: 25000 }],
  },
  {
    id: "cecil-by-pc-hotels-murree",
    name: "Cecil by PC Hotels",
    city: "Murree",
    rooms: [{ name: "Executive Room", price: 25000 }],
  },
  {
    id: "hotel-faran-murree",
    name: "Hotel Faran",
    city: "Murree",
    rooms: [{ name: "Executive Room", price: 25000 }],
  },
  {
    id: "luxus-naran",
    name: "Luxus Naran",
    city: "Naran",
    rooms: [{ name: "Executive Room", price: 30000 }],
  },
  {
    id: "serene-resort-naran",
    name: "Serene Resort",
    city: "Naran",
    rooms: [{ name: "Executive Room", price: 25000 }],
  },
  {
    id: "hotel-home-naran",
    name: "Hotel Home Naran",
    city: "Naran",
    rooms: [{ name: "Executive Room", price: 25000 }],
  },
  {
    id: "rockwood-resort-naran",
    name: "Rockwood Resort",
    city: "Naran",
    rooms: [{ name: "Executive Room", price: 25000 }],
  },
  {
    id: "naran-creek-hotel",
    name: "Naran Creek Hotel",
    city: "Naran",
    rooms: [{ name: "Executive Room", price: 25000 }],
  },
  {
    id: "swiss-cottage-naran",
    name: "Swiss Cottage Naran",
    city: "Naran",
    rooms: [{ name: "Executive Room", price: 25000 }],
  },
  {
    id: "the-saria-hotel-resort-naran",
    name: "The Saria Hotel and Resort",
    city: "Naran",
    rooms: [{ name: "Deluxe Room", price: 15000 }],
  },
  {
    id: "fairy-meadow-hotel-naran",
    name: "Fairy Meadow Hotel",
    city: "Naran",
    rooms: [{ name: "Deluxe Room", price: 15000 }],
  },
  {
    id: "mount-hayat-naran",
    name: "Mount Hayat",
    city: "Naran",
    rooms: [{ name: "Deluxe Room", price: 15000 }],
  },
  {
    id: "the-barcelo-hotel-naran",
    name: "The Barcelo Hotel",
    city: "Naran",
    rooms: [{ name: "Deluxe Room", price: 15000 }],
  },
  {
    id: "broad-view-hotel-fairy-meadows",
    name: "Broad View Hotel",
    city: "Fairy Meadows",
    rooms: [
      { name: "Standard Room", price: 7000 },
      { name: "Deluxe Room", price: 15000 },
    ],
  },
  {
    id: "oasis-huts-and-resort-fairy-meadows",
    name: "Oasis Huts and Resort",
    city: "Fairy Meadows",
    rooms: [
      { name: "Standard Room", price: 7000 },
      { name: "Deluxe Room", price: 15000 },
    ],
  },
];

const hotelCityAliases: Record<string, string> = {
  "Malam Jabba": "Swat",
  Taobat: "Kashmir",
  "Arang Kel": "Kashmir",
  Arangkel: "Kashmir",
  Sharda: "Kashmir",
  Keran: "Kashmir",
  Neelum: "Kashmir",
};

const MALAM_JABBA_HOTEL_IDS = new Set([
  "eagle-nest-swat",
  "kuwait-continental-swat",
  "kuwait-continental-bahrain",
  "bahrain-continental",
  "north-hills-bahrain",
  "hill-city-hotel-fizaghat",
  "hotel-one-swat-fizaghat",
  "river-nest-fizaghat",
]);

function resolveHotelCity(city: string): string {
  return hotelCityAliases[city] || city;
}

export function getHotelsByCity(
  city: string
): Hotel[] {
  const resolvedCity = resolveHotelCity(city);
  const cityHotels = hotels.filter((hotel) => hotel.city === resolvedCity);
  if (city === "Malam Jabba") {
    return cityHotels.filter((hotel) => MALAM_JABBA_HOTEL_IDS.has(hotel.id));
  }
  if (city === "Swat") {
    return cityHotels.filter((hotel) => !MALAM_JABBA_HOTEL_IDS.has(hotel.id));
  }
  if (resolvedCity === "Kashmir" && city !== "Kashmir") {
    const location = city === "Arang Kel" ? "Arangkel" : city;
    return cityHotels.filter((hotel) => hotel.location === location);
  }
  return cityHotels;
}

export function getHotelById(id: string): Hotel | undefined {
  return hotels.find((h) => h.id === id);
}

export function isMalamJabbaHotelSelection(hotelId: string, roomId: string): boolean {
  const hotel = getHotelsByCity("Malam Jabba").find((candidate) => candidate.id === hotelId);
  return Boolean(hotel?.rooms.some((room) => room.name === roomId));
}

export function getRoomOccupancyError(guestCount: number, numberOfRooms: number): string | null {
  if (numberOfRooms < 1 || guestCount < 1) return null;
  if (guestCount <= numberOfRooms * MAX_GUESTS_PER_ROOM) return null;
  const requiredRooms = Math.ceil(guestCount / MAX_GUESTS_PER_ROOM);
  return `A maximum of ${MAX_GUESTS_PER_ROOM} people can share one room. Please select at least ${requiredRooms} rooms or reduce the number of people.`;
}
