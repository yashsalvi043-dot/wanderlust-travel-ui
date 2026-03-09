/* ═══════════════════════════════════════════
   ROAM — Smart Travel Guide
   js/data.js  — Destination Database
   Author: Yash Salvi
═══════════════════════════════════════════ */

const MONTHS = ['','January','February','March','April','May','June',
                'July','August','September','October','November','December'];

const DESTINATIONS = [
  {
    id: 1,
    name: "Santorini",
    country: "Greece",
    type: "island",
    styles: ["couple","friends"],
    peak: [6,7,8],
    good: [5,9,10],
    budget: 4500,
    weather: {
      5:"22°C · Warm", 6:"26°C · Sunny", 7:"28°C · Sunny",
      8:"28°C · Hot",  9:"24°C · Warm",  10:"20°C · Mild",
      12:"14°C · Cool", 1:"12°C · Chilly"
    },
    tags: ["Romantic","Sunsets","Nightlife","Sailing"],
    photos: [
      "https://picsum.photos/seed/santorini1/700/400",
      "https://picsum.photos/seed/santorini2/700/400",
      "https://picsum.photos/seed/santorini3/700/400"
    ]
  },
  {
    id: 2,
    name: "Bali",
    country: "Indonesia",
    type: "island",
    styles: ["solo","couple","friends"],
    peak: [7,8,9],
    good: [5,6,10],
    budget: 2200,
    weather: {
      5:"28°C · Dry",   6:"27°C · Dry",  7:"28°C · Sunny",
      8:"28°C · Sunny", 9:"29°C · Warm", 12:"30°C · Wet",
      1:"29°C · Rainy", 3:"29°C · Humid"
    },
    tags: ["Temples","Surfing","Wellness","Rice Terraces"],
    photos: [
      "https://picsum.photos/seed/bali1/700/400",
      "https://picsum.photos/seed/bali2/700/400",
      "https://picsum.photos/seed/bali3/700/400"
    ]
  },
  {
    id: 3,
    name: "Tokyo",
    country: "Japan",
    type: "city",
    styles: ["solo","couple","family","friends"],
    peak: [3,4,11],
    good: [5,9,10],
    budget: 3800,
    weather: {
      3:"12°C · Cherry Blossom", 4:"16°C · Peak Bloom",
      7:"31°C · Humid",         8:"33°C · Hot",
      11:"15°C · Foliage",      12:"8°C · Cold"
    },
    tags: ["Culture","Food Scene","Tech","Shopping"],
    photos: [
      "https://picsum.photos/seed/tokyo1/700/400",
      "https://picsum.photos/seed/tokyo2/700/400",
      "https://picsum.photos/seed/tokyo3/700/400"
    ]
  },
  {
    id: 4,
    name: "Reykjavik",
    country: "Iceland",
    type: "city",
    styles: ["solo","couple","friends"],
    peak: [11,12,1,2],
    good: [10,3],
    budget: 5500,
    weather: {
      12:"2°C · Northern Lights", 1:"1°C · Aurora",
      7:"15°C · Midnight Sun",    8:"14°C · Long Days",
      3:"4°C · Shoulder"
    },
    tags: ["Northern Lights","Geysers","Midnight Sun","Hiking"],
    photos: [
      "https://picsum.photos/seed/reyk1/700/400",
      "https://picsum.photos/seed/reyk2/700/400",
      "https://picsum.photos/seed/reyk3/700/400"
    ]
  },
  {
    id: 5,
    name: "Maldives",
    country: "Maldives",
    type: "beach",
    styles: ["couple","family"],
    peak: [12,1,2,3,4],
    good: [11,5],
    budget: 7500,
    weather: {
      1:"28°C · Calm Seas", 2:"29°C · Dry",
      7:"29°C · Rainy",     8:"29°C · Wet",
      11:"29°C · Transition"
    },
    tags: ["Overwater Villas","Snorkeling","Diving","Luxury"],
    photos: [
      "https://picsum.photos/seed/maldives1/700/400",
      "https://picsum.photos/seed/maldives2/700/400",
      "https://picsum.photos/seed/maldives3/700/400"
    ]
  },
  {
    id: 6,
    name: "Machu Picchu",
    country: "Peru",
    type: "mountains",
    styles: ["solo","couple","friends"],
    peak: [5,6,7,8,9],
    good: [4,10],
    budget: 3200,
    weather: {
      6:"17°C · Dry",   7:"18°C · Clear",
      1:"18°C · Rainy", 2:"18°C · Wet",
      9:"18°C · Clearing"
    },
    tags: ["Hiking","History","Inca Trail","Adventure"],
    photos: [
      "https://picsum.photos/seed/machu1/700/400",
      "https://picsum.photos/seed/machu2/700/400",
      "https://picsum.photos/seed/machu3/700/400"
    ]
  },
  {
    id: 7,
    name: "Dubai",
    country: "UAE",
    type: "city",
    styles: ["couple","family","friends"],
    peak: [11,12,1,2,3],
    good: [10,4],
    budget: 5000,
    weather: {
      12:"24°C · Perfect", 1:"22°C · Ideal",
      7:"42°C · Scorching", 8:"40°C · Very Hot",
      4:"32°C · Warm"
    },
    tags: ["Luxury","Desert Safari","Shopping","Skyscrapers"],
    photos: [
      "https://picsum.photos/seed/dubai1/700/400",
      "https://picsum.photos/seed/dubai2/700/400",
      "https://picsum.photos/seed/dubai3/700/400"
    ]
  },
  {
    id: 8,
    name: "Patagonia",
    country: "Argentina / Chile",
    type: "mountains",
    styles: ["solo","friends"],
    peak: [12,1,2],
    good: [11,3],
    budget: 4200,
    weather: {
      1:"14°C · Sunny", 12:"12°C · Hiking",
      7:"2°C · Harsh",  8:"3°C · Windy",
      3:"11°C · Shoulder"
    },
    tags: ["Trekking","Glaciers","Wildlife","Remote"],
    photos: [
      "https://picsum.photos/seed/patag1/700/400",
      "https://picsum.photos/seed/patag2/700/400",
      "https://picsum.photos/seed/patag3/700/400"
    ]
  },
  {
    id: 9,
    name: "Marrakech",
    country: "Morocco",
    type: "city",
    styles: ["solo","couple","friends"],
    peak: [3,4,10,11],
    good: [2,12],
    budget: 1800,
    weather: {
      3:"20°C · Warm",    4:"24°C · Blooming",
      7:"38°C · Very Hot", 8:"38°C · Hot",
      12:"16°C · Cool"
    },
    tags: ["Souks","Medina","Spices","Architecture"],
    photos: [
      "https://picsum.photos/seed/marr1/700/400",
      "https://picsum.photos/seed/marr2/700/400",
      "https://picsum.photos/seed/marr3/700/400"
    ]
  },
  {
    id: 10,
    name: "Phuket",
    country: "Thailand",
    type: "beach",
    styles: ["solo","couple","family","friends"],
    peak: [11,12,1,2,3,4],
    good: [10,5],
    budget: 2000,
    weather: {
      12:"28°C · Calm Seas", 1:"27°C · Sunny",
      8:"30°C · Monsoon",    9:"30°C · Heavy Rain",
      5:"32°C · Transition"
    },
    tags: ["Beaches","Nightlife","Island Hopping","Street Food"],
    photos: [
      "https://picsum.photos/seed/phuket1/700/400",
      "https://picsum.photos/seed/phuket2/700/400",
      "https://picsum.photos/seed/phuket3/700/400"
    ]
  },
  {
    id: 11,
    name: "Sahara Desert",
    country: "Morocco / Tunisia",
    type: "desert",
    styles: ["solo","couple","friends"],
    peak: [10,11,2,3],
    good: [12,1,4],
    budget: 2500,
    weather: {
      10:"28°C · Perfect", 11:"22°C · Cool",
      7:"48°C · Dangerous", 8:"50°C · Extreme",
      2:"20°C · Ideal"
    },
    tags: ["Camel Trekking","Stargazing","Sand Dunes","Nomadic Camps"],
    photos: [
      "https://picsum.photos/seed/sahara1/700/400",
      "https://picsum.photos/seed/sahara2/700/400",
      "https://picsum.photos/seed/sahara3/700/400"
    ]
  },
  {
    id: 12,
    name: "Kyoto",
    country: "Japan",
    type: "city",
    styles: ["solo","couple","family"],
    peak: [3,4,11],
    good: [5,9,10],
    budget: 3000,
    weather: {
      3:"11°C · Cherry Blossom", 4:"17°C · Bloom Peak",
      12:"7°C · Cold",          7:"32°C · Humid",
      11:"16°C · Autumn Leaves"
    },
    tags: ["Temples","Geisha Districts","Gardens","Tea Ceremony"],
    photos: [
      "https://picsum.photos/seed/kyoto1/700/400",
      "https://picsum.photos/seed/kyoto2/700/400",
      "https://picsum.photos/seed/kyoto3/700/400"
    ]
  },
  {
    id: 13,
    name: "Banff",
    country: "Canada",
    type: "mountains",
    styles: ["couple","family","friends"],
    peak: [6,7,8],
    good: [9,12,1],
    budget: 4000,
    weather: {
      7:"22°C · Sunny",    8:"21°C · Warm",
      1:"-10°C · Ski Season", 12:"-8°C · Snow",
      9:"14°C · Fall Colours"
    },
    tags: ["Hiking","Turquoise Lakes","Skiing","Wildlife"],
    photos: [
      "https://picsum.photos/seed/banff1/700/400",
      "https://picsum.photos/seed/banff2/700/400",
      "https://picsum.photos/seed/banff3/700/400"
    ]
  },
  {
    id: 14,
    name: "Amalfi Coast",
    country: "Italy",
    type: "beach",
    styles: ["couple","family","friends"],
    peak: [6,7,8],
    good: [5,9],
    budget: 4800,
    weather: {
      7:"28°C · Hot & Sunny", 8:"29°C · Peak Summer",
      11:"15°C · Quiet",      12:"12°C · Off Season",
      5:"22°C · Mild"
    },
    tags: ["Cliffside Villages","Seafood","Sailing","Lemon Groves"],
    photos: [
      "https://picsum.photos/seed/amalfi1/700/400",
      "https://picsum.photos/seed/amalfi2/700/400",
      "https://picsum.photos/seed/amalfi3/700/400"
    ]
  },
  {
    id: 15,
    name: "Amazon Rainforest",
    country: "Brazil",
    type: "forest",
    styles: ["solo","friends"],
    peak: [7,8,9,10],
    good: [6,11],
    budget: 3500,
    weather: {
      8:"28°C · Dry Season", 9:"29°C · Peak Wildlife",
      2:"28°C · Flooded",    3:"28°C · Very Wet",
      11:"29°C · Clearing"
    },
    tags: ["Wildlife","River Cruises","Eco-Tourism","Jungle Lodges"],
    photos: [
      "https://picsum.photos/seed/amazon1/700/400",
      "https://picsum.photos/seed/amazon2/700/400",
      "https://picsum.photos/seed/amazon3/700/400"
    ]
  }
];
