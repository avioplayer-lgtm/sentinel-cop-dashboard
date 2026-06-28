export const aors = [
  {
    id: 1,
    name: "Sector Alpha",

    districts: [
      "Siwan",
      "Saran",
      "Gopalganj",
    ],

    center: [25.98, 84.11] as [number, number],

    zoom: 8,

    polygon: [
      [26.35, 83.90],
      [26.35, 84.90],
      [25.60, 84.90],
      [25.60, 83.90],
    ] as [number, number][],
  },

  {
    id: 2,
    name: "Sector Bravo",

    districts: [
      "Kupwara",
      "Baramulla",
      "Bandipora",
    ],

    center: [34.53, 74.26] as [number, number],

    zoom: 9,

    polygon: [
      [34.80, 73.90],
      [34.80, 74.80],
      [34.20, 74.80],
      [34.20, 73.90],
    ] as [number, number][],
  },

  {
    id: 3,
    name: "Sector Charlie",

    districts: [
      "Custom Sector",
    ],

    center: [23.36, 85.33] as [number, number],

    zoom: 7,

    polygon: [
      [23.80, 84.90],
      [23.80, 85.80],
      [22.90, 85.80],
      [22.90, 84.90],
    ] as [number, number][],
  },
];