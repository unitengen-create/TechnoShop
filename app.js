const products = [
  {
    id: 1,
    name: "Samsung EcoBubble 9kg",
    category: "washing-machines",
    price: 649,
    rating: 4.7,
    badge: "Best Seller",
    img: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=400&q=80",
    desc: "Front load, inverter motor, steam wash",
  },
  {
    id: 2,
    name: "LG TurboWash 8kg",
    category: "washing-machines",
    price: 579,
    rating: 4.5,
    badge: "Sale",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80",
    desc: "6 Motion Direct Drive, Wi-Fi enabled",
  },
  {
    id: 3,
    name: "Bosch Serie 6 10kg",
    category: "washing-machines",
    price: 799,
    rating: 4.8,
    badge: "New",
    img: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&q=80",
    desc: "EcoSilence Drive, ActiveWater Plus",
  },
  {
    id: 4,
    name: "Haier Top Load 7kg",
    category: "washing-machines",
    price: 349,
    rating: 4.2,
    badge: "",
    img: "https://images.unsplash.com/photo-1604335399105-a0c585fd81a1?w=400&q=80",
    desc: "Pulsator wash, glass lid, auto restart",
  },
  {
    id: 5,
    name: "Whirlpool Fresh Care 8kg",
    category: "washing-machines",
    price: 499,
    rating: 4.4,
    badge: "",
    img: "https://images.unsplash.com/photo-1545173168-9f1947eebb7f?w=400&q=80",
    desc: "6th Sense technology, energy efficient",
  },
  {
    id: 6,
    name: "Samsung French Door 600L",
    category: "refrigerators",
    price: 1299,
    rating: 4.8,
    badge: "Best Seller",
    img: "https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=400&q=80",
    desc: "Twin Cooling Plus, SpaceMax technology",
  },
  {
    id: 7,
    name: "LG Side-by-Side 700L",
    category: "refrigerators",
    price: 1499,
    rating: 4.7,
    badge: "New",
    img: "https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=400&q=80",
    desc: "InstaView Door-in-Door, smart diagnosis",
  },
  {
    id: 8,
    name: "Bosch Serie 4 No-Frost 500L",
    category: "refrigerators",
    price: 899,
    rating: 4.6,
    badge: "",
    img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=80",
    desc: "VitaFresh, NoFrost, LED lighting",
  },
  {
    id: 9,
    name: "Haier 2-Door 450L",
    category: "refrigerators",
    price: 649,
    rating: 4.3,
    badge: "Sale",
    img: "https://images.unsplash.com/photo-1550581190-9c1c48d21d6c?w=400&q=80",
    desc: "Deo Fresh, Multi Air Flow, glass shelves",
  },
  {
    id: 10,
    name: "Whirlpool Multi-Door 520L",
    category: "refrigerators",
    price: 1099,
    rating: 4.5,
    badge: "",
    img: "https://images.unsplash.com/photo-1588854337236-6889d631faa8?w=400&q=80",
    desc: "6th Sense FreshLock, Flexi-Space",
  },

  {
    id: 11,
    name: "Daikin Inverter 2.5kW",
    category: "air-conditioners",
    price: 999,
    rating: 4.9,
    badge: "Best Seller",
    img: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&q=80",
    desc: "R32 refrigerant, 5-star energy rating",
  },
  {
    id: 12,
    name: "Mitsubishi Split System 3.5kW",
    category: "air-conditioners",
    price: 1199,
    rating: 4.8,
    badge: "New",
    img: "https://images.unsplash.com/photo-1504502350688-00f5d59bbdeb?w=400&q=80",
    desc: "Hyper Heat, weekly timer, Wi-Fi",
  },
  {
    id: 13,
    name: "Fujitsu Ducted 10kW",
    category: "air-conditioners",
    price: 2499,
    rating: 4.7,
    badge: "",
    img: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=400&q=80",
    desc: "Zone control, 3D airflow, quiet operation",
  },
  {
    id: 14,
    name: "Samsung WindFree 2.0kW",
    category: "air-conditioners",
    price: 899,
    rating: 4.6,
    badge: "Sale",
    img: "https://images.unsplash.com/photo-1558618047-f4e60cde8a37?w=400&q=80",
    desc: "WindFree Cooling, Motion Detect Sensor",
  },
  {
    id: 15,
    name: "LG Dual Cool 5kW",
    category: "air-conditioners",
    price: 1399,
    rating: 4.5,
    badge: "",
    img: "https://images.unsplash.com/photo-1583840557985-8e2b8a6d7aca?w=400&q=80",
    desc: "Dual Inverter Compressor, ThinQ AI",
  },
  {
    id: 16,
    name: "Panasonic Inverter 32L",
    category: "microwaves",
    price: 299,
    rating: 4.6,
    badge: "Best Seller",
    img: "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=400&q=80",
    desc: "Inverter technology, genius sensor",
  },
  {
    id: 17,
    name: "Samsung Convection 28L",
    category: "microwaves",
    price: 349,
    rating: 4.5,
    badge: "New",
    img: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&q=80",
    desc: "SlimFry, ceramic interior, HotBlast",
  },
  {
    id: 18,
    name: "LG NeoChef 42L",
    category: "microwaves",
    price: 399,
    rating: 4.7,
    badge: "",
    img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=80",
    desc: "Smart Inverter, EasyClean interior",
  },
  {
    id: 19,
    name: "Bosch Solo 20L",
    category: "microwaves",
    price: 189,
    rating: 4.2,
    badge: "Sale",
    img: "https://images.unsplash.com/photo-1588854337236-6889d631faa8?w=400&q=80",
    desc: "Compact design, 5 power levels, timer",
  },
  {
    id: 20,
    name: "Sharp Combination 40L",
    category: "microwaves",
    price: 459,
    rating: 4.4,
    badge: "",
    img: "https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=400&q=80",
    desc: "Triple distribution system, flatbed",
  },
  {
    id: 21,
    name: "Bosch Serie 8 14 Place",
    category: "dishwashers",
    price: 1199,
    rating: 4.9,
    badge: "Best Seller",
    img: "https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=400&q=80",
    desc: "PerfectDry, VarioSpeed Plus, 44dB",
  },
  {
    id: 22,
    name: "Miele G7000 AutoDos",
    category: "dishwashers",
    price: 1899,
    rating: 4.8,
    badge: "New",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80",
    desc: "AutoDos with PowerDisk, 3D cutlery",
  },
  {
    id: 23,
    name: "Samsung WaterWall 15 Place",
    category: "dishwashers",
    price: 999,
    rating: 4.6,
    badge: "",
    img: "https://images.unsplash.com/photo-1604335399105-a0c585fd81a1?w=400&q=80",
    desc: "WaterWall technology, StormWash",
  },
  {
    id: 24,
    name: "SMEG 50s Retro 13 Place",
    category: "dishwashers",
    price: 1499,
    rating: 4.7,
    badge: "Sale",
    img: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=400&q=80",
    desc: "AquaStop, half load function, 5 programs",
  },
  {
    id: 25,
    name: "Electrolux UltimateCare 900",
    category: "dishwashers",
    price: 879,
    rating: 4.5,
    badge: "",
    img: "https://images.unsplash.com/photo-1545173168-9f1947eebb7f?w=400&q=80",
    desc: "45dB, 6 programs, adjustable upper basket",
  },

  // Vacuum Cleaners
  {
    id: 26,
    name: "Dyson V15 Detect",
    category: "vacuum-cleaners",
    price: 749,
    rating: 4.9,
    badge: "Best Seller",
    img: "https://images.unsplash.com/photo-1558618047-f4e60cde8a37?w=400&q=80",
    desc: "Laser dust detection, HEPA filtration",
  },
  {
    id: 27,
    name: "Roomba j9+ Robot Vacuum",
    category: "vacuum-cleaners",
    price: 1099,
    rating: 4.8,
    badge: "New",
    img: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=400&q=80",
    desc: "Auto empty base, smart mapping, Alexa",
  },
  {
    id: 28,
    name: "Miele Complete C3",
    category: "vacuum-cleaners",
    price: 599,
    rating: 4.7,
    badge: "",
    img: "https://images.unsplash.com/photo-1583840557985-8e2b8a6d7aca?w=400&q=80",
    desc: "HEPA AirClean filter, 2000W, 12m cable",
  },
  {
    id: 29,
    name: "Samsung Jet 90 Stick",
    category: "vacuum-cleaners",
    price: 499,
    rating: 4.6,
    badge: "Sale",
    img: "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=400&q=80",
    desc: "200W suction, 60-min battery, 5-layer",
  },
  {
    id: 30,
    name: "LG CordZero A9 Plus",
    category: "vacuum-cleaners",
    price: 649,
    rating: 4.5,
    badge: "",
    img: "https://images.unsplash.com/photo-1504502350688-00f5d59bbdeb?w=400&q=80",
    desc: "Dual battery, All-in-One Tower, Kompressor",
  },
  {
    id: 31,
    name: "Shark Navigator NV356",
    category: "vacuum-cleaners",
    price: 199,
    rating: 4.3,
    badge: "",
    img: "https://images.unsplash.com/photo-1550581190-9c1c48d21d6c?w=400&q=80",
    desc: "Lift-Away, anti-allergen HEPA, 12m cord",
  },

  // Ovens
  {
    id: 32,
    name: "Smeg Dolce Stil Novo 60cm",
    category: "ovens",
    price: 2299,
    rating: 4.8,
    badge: "New",
    img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=80",
    desc: "Pyrolytic self-clean, steam, 13 functions",
  },
  {
    id: 33,
    name: "Bosch HBG5785S0B 60cm",
    category: "ovens",
    price: 1099,
    rating: 4.7,
    badge: "Best Seller",
    img: "https://images.unsplash.com/photo-1558618047-f4e60cde8a37?w=400&q=80",
    desc: "EcoClean Direct, 4D Hot Air, PerfectBake",
  },
  {
    id: 34,
    name: "Neff Slide & Hide 60cm",
    category: "ovens",
    price: 1599,
    rating: 4.9,
    badge: "",
    img: "https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=400&q=80",
    desc: "Slide & Hide door, CircoTherm, TFT display",
  },
  {
    id: 35,
    name: "Bosch Serie 6 10kg",
    category: "washing-machines",
    price: 799,
    rating: 4.8,
    badge: "New",
    img: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&q=80",
    desc: "EcoSilence Drive, ActiveWater Plus",
  },
  {
    id: 36,
    name: "Bosch Serie 6 10kg",
    category: "washing-machines",
    price: 799,
    rating: 4.8,
    badge: "New",
    img: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&q=80",
    desc: "EcoSilence Drive, ActiveWater Plus",
  },
  {
    id: 37,
    name: "Bosch Serie 6 10kg",
    category: "washing-machines",
    price: 799,
    rating: 4.8,
    badge: "New",
    img: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&q=80",
    desc: "EcoSilence Drive, ActiveWater Plus",
  },
  {
    id: 38,
    name: "Bosch Serie 6 10kg",
    category: "washing-machines",
    price: 799,
    rating: 4.8,
    badge: "New",
    img: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&q=80",
    desc: "EcoSilence Drive, ActiveWater Plus",
  },
  {
    id: 39,
    name: "Bosch Serie 6 10kg",
    category: "washing-machines",
    price: 799,
    rating: 4.8,
    badge: "New",
    img: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&q=80",
    desc: "EcoSilence Drive, ActiveWater Plus",
  },
  {
    id: 40,
    name: "Bosch Serie 6 10kg",
    category: "washing-machines",
    price: 799,
    rating: 4.8,
    badge: "New",
    img: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&q=80",
    desc: "EcoSilence Drive, ActiveWater Plus",
  },
  {
    id: 41,
    name: "Bosch Serie 6 10kg",
    category: "washing-machines",
    price: 799,
    rating: 4.8,
    badge: "New",
    img: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&q=80",
    desc: "EcoSilence Drive, ActiveWater Plus",
  },
  {
    id: 42,
    name: "Bosch Serie 6 10kg",
    category: "washing-machines",
    price: 799,
    rating: 4.8,
    badge: "New",
    img: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&q=80",
    desc: "EcoSilence Drive, ActiveWater Plus",
  },
  {
    id: 35,
    name: "Bosch Serie 6 10kg",
    category: "washing-machines",
    price: 799,
    rating: 4.8,
    badge: "New",
    img: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&q=80",
    desc: "EcoSilence Drive, ActiveWater Plus",
  },
  {
    id: 29,
    name: "Samsung Jet 90 Stick",
    category: "vacuum-cleaners",
    price: 499,
    rating: 4.6,
    badge: "Sale",
    img: "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=400&q=80",
    desc: "200W suction, 60-min battery, 5-layer",
  },
  {
    id: 30,
    name: "LG CordZero A9 Plus",
    category: "vacuum-cleaners",
    price: 649,
    rating: 4.5,
    badge: "",
    img: "https://images.unsplash.com/photo-1504502350688-00f5d59bbdeb?w=400&q=80",
    desc: "Dual battery, All-in-One Tower, Kompressor",
  },
  {
    id: 29,
    name: "Samsung Jet 90 Stick",
    category: "vacuum-cleaners",
    price: 499,
    rating: 4.6,
    badge: "Sale",
    img: "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=400&q=80",
    desc: "200W suction, 60-min battery, 5-layer",
  },
  {
    id: 30,
    name: "LG CordZero A9 Plus",
    category: "vacuum-cleaners",
    price: 649,
    rating: 4.5,
    badge: "",
    img: "https://images.unsplash.com/photo-1504502350688-00f5d59bbdeb?w=400&q=80",
    desc: "Dual battery, All-in-One Tower, Kompressor",
  },
  {
    id: 29,
    name: "Samsung Jet 90 Stick",
    category: "vacuum-cleaners",
    price: 499,
    rating: 4.6,
    badge: "Sale",
    img: "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=400&q=80",
    desc: "200W suction, 60-min battery, 5-layer",
  },
  {
    id: 30,
    name: "LG CordZero A9 Plus",
    category: "vacuum-cleaners",
    price: 649,
    rating: 4.5,
    badge: "",
    img: "https://images.unsplash.com/photo-1504502350688-00f5d59bbdeb?w=400&q=80",
    desc: "Dual battery, All-in-One Tower, Kompressor",
  },
  {
    id: 29,
    name: "Samsung Jet 90 Stick",
    category: "vacuum-cleaners",
    price: 499,
    rating: 4.6,
    badge: "Sale",
    img: "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=400&q=80",
    desc: "200W suction, 60-min battery, 5-layer",
  },
  {
    id: 30,
    name: "LG CordZero A9 Plus",
    category: "vacuum-cleaners",
    price: 649,
    rating: 4.5,
    badge: "",
    img: "https://images.unsplash.com/photo-1504502350688-00f5d59bbdeb?w=400&q=80",
    desc: "Dual battery, All-in-One Tower, Kompressor",
  },
  {
    id: 29,
    name: "Samsung Jet 90 Stick",
    category: "vacuum-cleaners",
    price: 499,
    rating: 4.6,
    badge: "Sale",
    img: "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=400&q=80",
    desc: "200W suction, 60-min battery, 5-layer",
  },
  {
    id: 30,
    name: "LG CordZero A9 Plus",
    category: "vacuum-cleaners",
    price: 649,
    rating: 4.5,
    badge: "",
    img: "https://images.unsplash.com/photo-1504502350688-00f5d59bbdeb?w=400&q=80",
    desc: "Dual battery, All-in-One Tower, Kompressor",
  },
  {
    id: 29,
    name: "Samsung Jet 90 Stick",
    category: "vacuum-cleaners",
    price: 499,
    rating: 4.6,
    badge: "Sale",
    img: "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=400&q=80",
    desc: "200W suction, 60-min battery, 5-layer",
  },
  {
    id: 30,
    name: "LG CordZero A9 Plus",
    category: "vacuum-cleaners",
    price: 649,
    rating: 4.5,
    badge: "",
    img: "https://images.unsplash.com/photo-1504502350688-00f5d59bbdeb?w=400&q=80",
    desc: "Dual battery, All-in-One Tower, Kompressor",
  },
  {
    id: 29,
    name: "Samsung Jet 90 Stick",
    category: "vacuum-cleaners",
    price: 499,
    rating: 4.6,
    badge: "Sale",
    img: "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=400&q=80",
    desc: "200W suction, 60-min battery, 5-layer",
  },
  {
    id: 30,
    name: "LG CordZero A9 Plus",
    category: "vacuum-cleaners",
    price: 649,
    rating: 4.5,
    badge: "",
    img: "https://images.unsplash.com/photo-1504502350688-00f5d59bbdeb?w=400&q=80",
    desc: "Dual battery, All-in-One Tower, Kompressor",
  },
  {
    id: 29,
    name: "Samsung Jet 90 Stick",
    category: "vacuum-cleaners",
    price: 499,
    rating: 4.6,
    badge: "Sale",
    img: "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=400&q=80",
    desc: "200W suction, 60-min battery, 5-layer",
  },
  {
    id: 30,
    name: "LG CordZero A9 Plus",
    category: "vacuum-cleaners",
    price: 649,
    rating: 4.5,
    badge: "",
    img: "https://images.unsplash.com/photo-1504502350688-00f5d59bbdeb?w=400&q=80",
    desc: "Dual battery, All-in-One Tower, Kompressor",
  },
  {
    id: 29,
    name: "Samsung Jet 90 Stick",
    category: "vacuum-cleaners",
    price: 499,
    rating: 4.6,
    badge: "Sale",
    img: "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=400&q=80",
    desc: "200W suction, 60-min battery, 5-layer",
  },
  {
    id: 30,
    name: "LG CordZero A9 Plus",
    category: "vacuum-cleaners",
    price: 649,
    rating: 4.5,
    badge: "",
    img: "https://images.unsplash.com/photo-1504502350688-00f5d59bbdeb?w=400&q=80",
    desc: "Dual battery, All-in-One Tower, Kompressor",
  },
  {
    id: 29,
    name: "Samsung Jet 90 Stick",
    category: "vacuum-cleaners",
    price: 499,
    rating: 4.6,
    badge: "Sale",
    img: "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=400&q=80",
    desc: "200W suction, 60-min battery, 5-layer",
  },
  {
    id: 30,
    name: "LG CordZero A9 Plus",
    category: "vacuum-cleaners",
    price: 649,
    rating: 4.5,
    badge: "",
    img: "https://images.unsplash.com/photo-1504502350688-00f5d59bbdeb?w=400&q=80",
    desc: "Dual battery, All-in-One Tower, Kompressor",
  },
  {
    id: 29,
    name: "Samsung Jet 90 Stick",
    category: "vacuum-cleaners",
    price: 499,
    rating: 4.6,
    badge: "Sale",
    img: "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=400&q=80",
    desc: "200W suction, 60-min battery, 5-layer",
  },
  {
    id: 30,
    name: "LG CordZero A9 Plus",
    category: "vacuum-cleaners",
    price: 649,
    rating: 4.5,
    badge: "",
    img: "https://images.unsplash.com/photo-1504502350688-00f5d59bbdeb?w=400&q=80",
    desc: "Dual battery, All-in-One Tower, Kompressor",
  },
  {
    id: 29,
    name: "Samsung Jet 90 Stick",
    category: "vacuum-cleaners",
    price: 499,
    rating: 4.6,
    badge: "Sale",
    img: "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=400&q=80",
    desc: "200W suction, 60-min battery, 5-layer",
  },
  {
    id: 30,
    name: "LG CordZero A9 Plus",
    category: "vacuum-cleaners",
    price: 649,
    rating: 4.5,
    badge: "",
    img: "https://images.unsplash.com/photo-1504502350688-00f5d59bbdeb?w=400&q=80",
    desc: "Dual battery, All-in-One Tower, Kompressor",
  },
  {
    id: 29,
    name: "Samsung Jet 90 Stick",
    category: "vacuum-cleaners",
    price: 499,
    rating: 4.6,
    badge: "Sale",
    img: "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=400&q=80",
    desc: "200W suction, 60-min battery, 5-layer",
  },
  {
    id: 30,
    name: "LG CordZero A9 Plus",
    category: "vacuum-cleaners",
    price: 649,
    rating: 4.5,
    badge: "",
    img: "https://images.unsplash.com/photo-1504502350688-00f5d59bbdeb?w=400&q=80",
    desc: "Dual battery, All-in-One Tower, Kompressor",
  },
  {
    id: 29,
    name: "Samsung Jet 90 Stick",
    category: "vacuum-cleaners",
    price: 499,
    rating: 4.6,
    badge: "Sale",
    img: "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=400&q=80",
    desc: "200W suction, 60-min battery, 5-layer",
  },
  {
    id: 30,
    name: "LG CordZero A9 Plus",
    category: "vacuum-cleaners",
    price: 649,
    rating: 4.5,
    badge: "",
    img: "https://images.unsplash.com/photo-1504502350688-00f5d59bbdeb?w=400&q=80",
    desc: "Dual battery, All-in-One Tower, Kompressor",
  },
  {
    id: 29,
    name: "Samsung Jet 90 Stick",
    category: "vacuum-cleaners",
    price: 499,
    rating: 4.6,
    badge: "Sale",
    img: "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=400&q=80",
    desc: "200W suction, 60-min battery, 5-layer",
  },
  {
    id: 30,
    name: "LG CordZero A9 Plus",
    category: "vacuum-cleaners",
    price: 649,
    rating: 4.5,
    badge: "",
    img: "https://images.unsplash.com/photo-1504502350688-00f5d59bbdeb?w=400&q=80",
    desc: "Dual battery, All-in-One Tower, Kompressor",
  },
  {
    id: 29,
    name: "Samsung Jet 90 Stick",
    category: "vacuum-cleaners",
    price: 499,
    rating: 4.6,
    badge: "Sale",
    img: "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=400&q=80",
    desc: "200W suction, 60-min battery, 5-layer",
  },
  {
    id: 30,
    name: "LG CordZero A9 Plus",
    category: "vacuum-cleaners",
    price: 649,
    rating: 4.5,
    badge: "",
    img: "https://images.unsplash.com/photo-1504502350688-00f5d59bbdeb?w=400&q=80",
    desc: "Dual battery, All-in-One Tower, Kompressor",
  },
  {
    id: 30,
    name: "LG CordZero A9 Plus",
    category: "vacuum-cleaners",
    price: 649,
    rating: 4.5,
    badge: "",
    img: "https://images.unsplash.com/photo-1504502350688-00f5d59bbdeb?w=400&q=80",
    desc: "Dual battery, All-in-One Tower, Kompressor",
  },
];

function initDarkMode() {
  const toggle = document.getElementById("themeToggle");
  const saved = localStorage.getItem("theme") || "light";
  document.documentElement.setAttribute("data-theme", saved);
  updateToggleIcon(saved);

  if (toggle) {
    toggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("theme", next);
      updateToggleIcon(next);
    });
  }
}

function updateToggleIcon(theme) {
  const toggle = document.getElementById("themeToggle");
  if (toggle) toggle.innerHTML = theme === "dark" ? "🔆" : "🌑";
}

/* =============================================
   CART SYSTEM
   ============================================= */
function getCart() {
  return JSON.parse(localStorage.getItem("technoCart") || "[]");
}

function saveCart(cart) {
  localStorage.setItem("technoCart", JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const cart = getCart();
  const existing = cart.find((item) => item.id === productId);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  saveCart(cart);
  showToast(`"${product.name}" added to cart!`);
  animateCartBadge();
}

function removeFromCart(productId) {
  let cart = getCart();
  cart = cart.filter((item) => item.id !== productId);
  saveCart(cart);
}

function updateQty(productId, delta) {
  const cart = getCart();
  const item = cart.find((i) => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(productId);
  } else {
    saveCart(cart);
  }
  renderCart();
}

function updateCartBadge() {
  const cart = getCart();
  const total = cart.reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll(".cart-badge").forEach((el) => {
    el.textContent = total;
    el.style.display = total > 0 ? "flex" : "none";
  });
}

function animateCartBadge() {
  document.querySelectorAll(".cart-badge").forEach((el) => {
    el.classList.remove("pop");
    void el.offsetWidth;
    el.classList.add("pop");
  });
}

/* =============================================
   TOAST NOTIFICATION
   ============================================= */
function showToast(msg) {
  let container = document.getElementById("toastContainer");
  if (!container) {
    container = document.createElement("div");
    container.id = "toastContainer";
    document.body.appendChild(container);
  }
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<span>✅</span> ${msg}`;
  container.appendChild(toast);
  setTimeout(() => toast.classList.add("show"), 10);
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 400);
  }, 3000);
}

/* =============================================
   PRODUCT CARD RENDERER
   ============================================= */
function createProductCard(product) {
  const stars =
    "★".repeat(Math.floor(product.rating)) +
    (product.rating % 1 >= 0.5 ? "½" : "") +
    "☆".repeat(5 - Math.ceil(product.rating));
  const badge = product.badge
    ? `<span class="badge">${product.badge}</span>`
    : "";
  return `
    <div class="product-card" data-category="${product.category}" data-id="${product.id}">
      ${badge}
      <div class="product-img-wrap">
        <img src="${product.img}" alt="${product.name}" loading="lazy" onerror="this.src='https://via.placeholder.com/400x260/e8f0fe/1a73e8?text=TechnoShop'">
      </div>
      <div class="product-info">
        <span class="product-cat">${formatCategory(product.category)}</span>
        <h3 class="product-name">${product.name}</h3>
        <p class="product-desc">${product.desc}</p>
        <div class="product-rating" title="${product.rating}/5">${stars} <span>${product.rating}</span></div>
        <div class="product-footer">
          <span class="product-price">$${product.price.toLocaleString()}</span>
          <button class="btn-cart" onclick="addToCart(${product.id})">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
            Add to Cart
          </button>
        </div>
      </div>
    </div>`;
}

function formatCategory(cat) {
  return cat.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());
}

/* =============================================
   HOME PAGE
   ============================================= */
function initHomePage() {
  const featuredGrid = document.getElementById("featuredProducts");
  if (!featuredGrid) return;

  // Show top 8 products
  const featured = products.slice(0, 8);
  featuredGrid.innerHTML = featured.map(createProductCard).join("");
  animateOnScroll();
}

/* =============================================
   PRODUCTS PAGE
   ============================================= */
let currentFilter = "all";
let currentSort = "default";

function initProductsPage() {
  const grid = document.getElementById("productsGrid");
  if (!grid) return;

  renderProducts();
  initProductFilters();
  initSortSelect();
  animateOnScroll();
}

function renderProducts(filter = currentFilter, sort = currentSort) {
  const grid = document.getElementById("productsGrid");
  if (!grid) return;

  let filtered =
    filter === "all"
      ? [...products]
      : products.filter((p) => p.category === filter);

  if (sort === "price-asc") filtered.sort((a, b) => a.price - b.price);
  else if (sort === "price-desc") filtered.sort((a, b) => b.price - a.price);
  else if (sort === "rating") filtered.sort((a, b) => b.rating - a.rating);
  else if (sort === "name")
    filtered.sort((a, b) => a.name.localeCompare(b.name));

  const countEl = document.getElementById("productCount");
  if (countEl) countEl.textContent = `${filtered.length} products`;

  if (filtered.length === 0) {
    grid.innerHTML =
      '<div class="empty-state"><span>🔍</span><p>No products found.</p></div>';
    return;
  }

  grid.innerHTML = filtered.map(createProductCard).join("");
  animateOnScroll();
}

function initProductFilters() {
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document
        .querySelectorAll(".filter-btn")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.dataset.filter;
      renderProducts(currentFilter, currentSort);
    });
  });
}

function initSortSelect() {
  const select = document.getElementById("sortSelect");
  if (!select) return;
  select.addEventListener("change", () => {
    currentSort = select.value;
    renderProducts(currentFilter, currentSort);
  });
}

/* =============================================
   CATEGORIES PAGE
   ============================================= */
function initCategoriesPage() {
  const cats = [
    {
      id: "washing-machines",
      name: "Washing Machines",
      icon: "🫧",
      desc: `${products.filter((p) => p.category === "washing-machines").length} products`,
      color: "#e8f0fe",
    },
    {
      id: "refrigerators",
      name: "Refrigerators",
      icon: "❄️",
      desc: `${products.filter((p) => p.category === "refrigerators").length} products`,
      color: "#e6f4ea",
    },
    {
      id: "air-conditioners",
      name: "Air Conditioners",
      icon: "💨",
      desc: `${products.filter((p) => p.category === "air-conditioners").length} products`,
      color: "#fce8e6",
    },
    {
      id: "microwaves",
      name: "Microwaves",
      icon: "📡",
      desc: `${products.filter((p) => p.category === "microwaves").length} products`,
      color: "#fff3e0",
    },
    {
      id: "dishwashers",
      name: "Dishwashers",
      icon: "🍽️",
      desc: `${products.filter((p) => p.category === "dishwashers").length} products`,
      color: "#f3e8fd",
    },
    {
      id: "vacuum-cleaners",
      name: "Vacuum Cleaners",
      icon: "🌀",
      desc: `${products.filter((p) => p.category === "vacuum-cleaners").length} products`,
      color: "#e8f5e9",
    },
    {
      id: "ovens",
      name: "Ovens",
      icon: "🔥",
      desc: `${products.filter((p) => p.category === "ovens").length} products`,
      color: "#fef3c7",
    },
  ];

  const grid = document.getElementById("categoriesGrid");
  if (!grid) return;

  grid.innerHTML = cats
    .map(
      (cat) => `
    <a href="products.html?cat=${cat.id}" class="category-card" style="--cat-color: ${cat.color}">
      <div class="cat-icon">${cat.icon}</div>
      <h3>${cat.name}</h3>
      <p>${cat.desc}</p>
      <span class="cat-link">Browse →</span>
    </a>`,
    )
    .join("");

  // Category products preview
  const previewSection = document.getElementById("categoryPreview");
  if (!previewSection) return;

  const selectedCat = new URLSearchParams(window.location.search).get("cat");
  if (selectedCat) {
    const catProds = products.filter((p) => p.category === selectedCat);
    previewSection.innerHTML = `
      <h2 class="section-title">Products in: ${formatCategory(selectedCat)}</h2>
      <div class="products-grid">${catProds.map(createProductCard).join("")}</div>`;
  }
  animateOnScroll();
}

/* =============================================
   SEARCH PAGE
   ============================================= */
function initSearchPage() {
  const input = document.getElementById("searchInput");
  const resultsGrid = document.getElementById("searchResults");
  const searchInfo = document.getElementById("searchInfo");
  if (!input || !resultsGrid) return;

  // Read query param
  const params = new URLSearchParams(window.location.search);
  const query = params.get("q") || "";
  if (query) {
    input.value = query;
    performSearch(query);
  }

  input.addEventListener(
    "input",
    debounce(() => performSearch(input.value), 300),
  );
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") performSearch(input.value);
  });

  function performSearch(query) {
    const q = query.toLowerCase().trim();
    if (!q) {
      resultsGrid.innerHTML =
        '<div class="search-placeholder"><span>🔍</span><p>Start typing to search products...</p></div>';
      if (searchInfo) searchInfo.textContent = "";
      return;
    }

    const results = products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q),
    );

    if (searchInfo)
      searchInfo.textContent = `${results.length} result${results.length !== 1 ? "s" : ""} for "${query}"`;

    if (results.length === 0) {
      resultsGrid.innerHTML = `<div class="empty-state"><span>😔</span><p>No results for "<strong>${query}</strong>". Try different keywords.</p></div>`;
    } else {
      resultsGrid.innerHTML = results.map(createProductCard).join("");
    }
    animateOnScroll();
  }
}

function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

function initCartPage() {
  renderCart();
}

function renderCart() {
  const container = document.getElementById("cartItems");
  const summary = document.getElementById("cartSummary");
  if (!container) return;

  const cart = getCart();

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="empty-cart">
        <span>🛒</span>
        <h2>Your cart is empty</h2>
        <p>Looks like you haven't added anything yet.</p>
        <a href="products.html" class="btn-primary">Start Shopping</a>
      </div>`;
    if (summary) summary.style.display = "none";
    return;
  }

  if (summary) summary.style.display = "block";

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal > 500 ? 0 : 29.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  container.innerHTML = cart
    .map(
      (item) => `
    <div class="cart-item" data-id="${item.id}">
      <img src="${item.img}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/100x80/e8f0fe/1a73e8?text=IMG'">
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <p class="cart-item-cat">${formatCategory(item.category)}</p>
        <span class="cart-item-price">$${item.price.toLocaleString()}</span>
      </div>
      <div class="cart-item-controls">
        <div class="qty-control">
          <button onclick="updateQty(${item.id}, -1)">−</button>
          <span>${item.qty}</span>
          <button onclick="updateQty(${item.id}, 1)">+</button>
        </div>
        <span class="cart-item-total">$${(item.price * item.qty).toLocaleString()}</span>
        <button class="btn-remove" onclick="removeFromCart(${item.id}); renderCart();">🗑</button>
      </div>
    </div>`,
    )
    .join("");

  if (summary) {
    summary.innerHTML = `
      <h3>Order Summary</h3>
      <div class="summary-row"><span>Subtotal (${cart.reduce((s, i) => s + i.qty, 0)} items)</span><span>$${subtotal.toLocaleString("en-US", { minimumFractionDigits: 2 })}</span></div>
      <div class="summary-row"><span>Shipping</span><span>${shipping === 0 ? '<strong style="color:var(--success)">FREE</strong>' : "$" + shipping.toFixed(2)}</span></div>
      <div class="summary-row"><span>Tax (8%)</span><span>$${tax.toFixed(2)}</span></div>
      <div class="summary-row total-row"><span>Total</span><span>$${total.toFixed(2)}</span></div>
      ${subtotal <= 500 ? `<p class="free-ship-note">Add $${(500 - subtotal).toFixed(2)} more for free shipping!</p>` : '<p class="free-ship-note" style="color:var(--success)">✅ You\'ve unlocked free shipping!</p>'}
      <button class="btn-primary btn-block" onclick="checkout()">Proceed to Checkout</button>
      <a href="products.html" class="btn-outline btn-block">Continue Shopping</a>`;
  }
}

function checkout() {
  showToast(
    "🎉 Order placed successfully! Thank you for shopping with TechnoShop!",
  );
  localStorage.removeItem("technoCart");
  updateCartBadge();
  setTimeout(() => renderCart(), 1000);
}

/* =============================================
   CONTACT PAGE
   ============================================= */
function initContactPage() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const btn = form.querySelector("button[type=submit]");
    btn.textContent = "Sending...";
    btn.disabled = true;
    setTimeout(() => {
      showToast("✉️ Message sent! We'll reply within 24 hours.");
      form.reset();
      btn.textContent = "Send Message";
      btn.disabled = false;
    }, 1500);
  });
}

/* =============================================
   SCROLL ANIMATIONS
   ============================================= */
function animateOnScroll() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 },
  );

  document
    .querySelectorAll(
      ".product-card, .category-card, .feature-card, .stat-card",
    )
    .forEach((el) => {
      el.classList.add("fade-in");
      observer.observe(el);
    });
}

/* =============================================
   NAVBAR SCROLL EFFECT + MOBILE MENU
   ============================================= */
function initNavbar() {
  const navbar = document.querySelector(".navbar");
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");

  // Sticky shadow
  window.addEventListener("scroll", () => {
    if (navbar) navbar.classList.toggle("scrolled", window.scrollY > 20);
  });

  // Mobile menu toggle
  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      navMenu.classList.toggle("open");
      menuToggle.setAttribute(
        "aria-expanded",
        navMenu.classList.contains("open"),
      );
    });
    // Close on link click
    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => navMenu.classList.remove("open"));
    });
  }
}

/* =============================================
   COUNTER ANIMATION (Home stats)
   ============================================= */
function animateCounters() {
  document.querySelectorAll("[data-count]").forEach((el) => {
    const target = parseInt(el.dataset.count);
    const duration = 1500;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent =
        Math.floor(current).toLocaleString() + (el.dataset.suffix || "");
      if (current >= target) clearInterval(timer);
    }, 16);
  });
}

/* =============================================
   PRODUCTS PAGE: READ URL PARAMS
   ============================================= */
function readUrlParams() {
  const params = new URLSearchParams(window.location.search);
  const cat = params.get("cat");
  if (cat) {
    currentFilter = cat;
    const btn = document.querySelector(`.filter-btn[data-filter="${cat}"]`);
    if (btn) {
      document
        .querySelectorAll(".filter-btn")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    }
  }
}

/* =============================================
   GLOBAL SEARCH BAR (Navbar)
   ============================================= */
function initGlobalSearch() {
  const form = document.getElementById("globalSearchForm");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = form.querySelector("input").value.trim();
    if (q) window.location.href = `search.html?q=${encodeURIComponent(q)}`;
  });
}

/* =============================================
   INIT
   ============================================= */
document.addEventListener("DOMContentLoaded", () => {
  initDarkMode();
  initNavbar();
  updateCartBadge();
  initGlobalSearch();

  // Page-specific init
  const page = document.body.dataset.page;
  if (page === "home") {
    initHomePage();
    animateCounters();
  }
  if (page === "products") {
    readUrlParams();
    initProductsPage();
  }
  if (page === "categories") initCategoriesPage();
  if (page === "search") initSearchPage();
  if (page === "cart") initCartPage();
  if (page === "contact") initContactPage();
});
