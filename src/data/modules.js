export const groups = [
  {
    name: "Measurement",
    items: [
      { path: "/length", title: "Length", icon: "📏", desc: "Meter, km, inch, foot, mile" },
      { path: "/weight", title: "Weight", icon: "⚖️", desc: "Gram, kg, quintal, pound" },
      { path: "/temperature", title: "Temperature", icon: "🌡️", desc: "Celsius, Fahrenheit, Kelvin" },
      { path: "/area-volume", title: "Area & Volume", icon: "📐", desc: "Acre, hectare, litre, gallon" },
      { path: "/speed", title: "Speed", icon: "🚀", desc: "km/h, m/s, mph, knot" },
    ],
  },
  {
    name: "Digital & Energy",
    items: [
      { path: "/storage", title: "Storage", icon: "💾", desc: "Bit, KB, MB, GB, TB" },
      { path: "/energy-power", title: "Energy & Power", icon: "⚡", desc: "Joule, kWh, calorie, watt, HP" },
    ],
  },
  {
    name: "Finance & Time",
    items: [
      { path: "/currency", title: "Currency", icon: "💱", desc: "Daily rates and 30-day chart" },
      { path: "/timezone", title: "Time Zone", icon: "🌍", desc: "Convert time between cities" },
      { path: "/date-diff", title: "Date Difference", icon: "📅", desc: "Gap between two dates" },
      { path: "/age", title: "Age Calculator", icon: "🎂", desc: "Exact age and next birthday" },
    ],
  },
  {
    name: "Number",
    items: [{ path: "/roman", title: "Roman Numerals", icon: "🏛️", desc: "Number to Roman and back" }],
  },
  {
    name: "Education",
    items: [{ path: "/cgpa", title: "CGPA ↔ Percentage", icon: "🎓", desc: "CBSE, university and custom formula" }],
  },
  {
    name: "Live",
    items: [{ path: "/weather", title: "Weather", icon: "⛅", desc: "Live, forecast and past weather" }],
  },
];

export const modules = groups.flatMap((g) => g.items.map((i) => ({ ...i, group: g.name })));
