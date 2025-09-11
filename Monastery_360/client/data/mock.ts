export type Monastery = {
  id: string;
  name: string;
  district: string;
  description: string;
  image: string;
  lat: number;
  lng: number;
};

export type ArchiveItem = {
  id: string;
  title: string;
  type: "manuscript" | "mural" | "document" | "photo";
  thumbnail: string;
  monasteryId?: string;
  year?: string;
};

export type EventItem = {
  id: string;
  title: string;
  date: string; // ISO date
  location: string;
  monasteryId?: string;
  description: string;
};

export const monasteries: Monastery[] = [
  {
    id: "rumtek",
    name: "Rumtek Monastery",
    district: "East Sikkim",
    description:
      "Seat of the Karmapa lineage, Rumtek is renowned for its golden stupa and intricate thangka art.",
    image: "https://images.pexels.com/photos/5201341/pexels-photo-5201341.jpeg",
    lat: 27.3136,
    lng: 88.6193,
  },
  {
    id: "pemayangtse",
    name: "Pemayangtse Monastery",
    district: "West Sikkim",
    description:
      "One of Sikkim's oldest monasteries, famous for its wooden art and views of Kangchenjunga.",
    image:
      "https://images.pexels.com/photos/30830269/pexels-photo-30830269.jpeg",
    lat: 27.2959,
    lng: 88.2478,
  },
  {
    id: "enchey",
    name: "Enchey Monastery",
    district: "Gangtok",
    description:
      "A serene hermitage-turned-monastery adorned with colorful prayer flags and murals.",
    image: "https://images.pexels.com/photos/2408167/pexels-photo-2408167.jpeg",
    lat: 27.3428,
    lng: 88.6288,
  },
  {
    id: "tashiding",
    name: "Tashiding Monastery",
    district: "West Sikkim",
    description:
      "Sacred site believed to cleanse sins by sight, perched on a hilltop between rivers.",
    image: "https://images.pexels.com/photos/1089318/pexels-photo-1089318.jpeg",
    lat: 27.3646,
    lng: 88.2683,
  },
  {
    id: "phodong",
    name: "Phodong Monastery",
    district: "North Sikkim",
    description:
      "A Kagyu monastery known for its mask dances and peaceful ambiance.",
    image: "https://images.pexels.com/photos/5201341/pexels-photo-5201341.jpeg",
    lat: 27.4163,
    lng: 88.593,
  },
  {
    id: "rinchenpong",
    name: "Rinchenpong Monastery",
    district: "West Sikkim",
    description:
      "Charming monastery with stunning sunsets and views of Himalayan ranges.",
    image:
      "https://images.pexels.com/photos/30830269/pexels-photo-30830269.jpeg",
    lat: 27.3027,
    lng: 88.2239,
  },
];

export const archives: ArchiveItem[] = [
  {
    id: "a1",
    title: "17th Century Manuscript - Dharma Wheel",
    type: "manuscript",
    thumbnail:
      "https://images.unsplash.com/photo-1618453292430-5d1a5b4bdf3f?q=80&w=800&auto=format&fit=crop",
    monasteryId: "rumtek",
    year: "1650",
  },
  {
    id: "a2",
    title: "Thangka of Guru Rinpoche",
    type: "mural",
    thumbnail:
      "https://images.unsplash.com/photo-1549880338-65ddcdfd017b?q=80&w=800&auto=format&fit=crop",
    monasteryId: "pemayangtse",
    year: "1780",
  },
  {
    id: "a3",
    title: "Monastic Document - Land Record",
    type: "document",
    thumbnail:
      "https://images.unsplash.com/photo-1532012197267-da84d127e765?q=80&w=800&auto=format&fit=crop",
    year: "1912",
  },
];

export const events: EventItem[] = [
  {
    id: "e1",
    title: "Losar - Tibetan New Year",
    date: new Date().toISOString().slice(0, 10),
    location: "Rumtek Monastery",
    monasteryId: "rumtek",
    description:
      "Festive celebrations with mask dances, prayers, and community feasts.",
  },
  {
    id: "e2",
    title: "Cham Dance Festival",
    date: new Date(Date.now() + 1000 * 60 * 60 * 24 * 14)
      .toISOString()
      .slice(0, 10),
    location: "Pemayangtse Monastery",
    monasteryId: "pemayangtse",
    description:
      "Ritual masked dances symbolizing the victory of good over evil.",
  },
  {
    id: "e3",
    title: "Butter Lamp Offering",
    date: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30)
      .toISOString()
      .slice(0, 10),
    location: "Enchey Monastery",
    monasteryId: "enchey",
    description:
      "Evening prayers and butter lamp offerings for peace and well-being.",
  },
];
