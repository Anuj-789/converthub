const f = (label, factor) => ({ label, toBase: (v) => v * factor, fromBase: (v) => v / factor });

export const length = {
  mm: f("Millimeter", 0.001), cm: f("Centimeter", 0.01), m: f("Meter", 1), km: f("Kilometer", 1000),
  inch: f("Inch", 0.0254), ft: f("Foot", 0.3048), yd: f("Yard", 0.9144), mi: f("Mile", 1609.344),
};

export const weight = {
  mg: f("Milligram", 1e-6), g: f("Gram", 0.001), kg: f("Kilogram", 1), quintal: f("Quintal", 100),
  tonne: f("Tonne", 1000), oz: f("Ounce", 0.028349523125), lb: f("Pound", 0.45359237),
};

export const temperature = {
  C: { label: "Celsius", toBase: (v) => v, fromBase: (v) => v },
  F: { label: "Fahrenheit", toBase: (v) => ((v - 32) * 5) / 9, fromBase: (v) => (v * 9) / 5 + 32 },
  K: { label: "Kelvin", toBase: (v) => v - 273.15, fromBase: (v) => v + 273.15 },
};

export const area = {
  sqcm: f("Square cm", 0.0001), sqm: f("Square meter", 1), sqft: f("Square foot", 0.09290304),
  sqyd: f("Square yard", 0.83612736), acre: f("Acre", 4046.8564224), hectare: f("Hectare", 10000), sqkm: f("Square km", 1e6),
};

export const volume = {
  ml: f("Millilitre", 0.001), l: f("Litre", 1), m3: f("Cubic meter", 1000),
  cup: f("Cup (US)", 0.2365882365), floz: f("Fluid ounce (US)", 0.0295735295625), gal: f("Gallon (US)", 3.785411784),
};

export const speed = {
  ms: f("Meter/second", 1), kmh: f("Kilometer/hour", 1 / 3.6), mph: f("Mile/hour", 0.44704),
  knot: f("Knot", 0.514444), fts: f("Foot/second", 0.3048),
};

export const storage = {
  bit: f("Bit", 0.125), B: f("Byte", 1), KB: f("Kilobyte (1024)", 1024), MB: f("Megabyte", 1024 ** 2),
  GB: f("Gigabyte", 1024 ** 3), TB: f("Terabyte", 1024 ** 4), PB: f("Petabyte", 1024 ** 5),
};

export const energy = {
  J: f("Joule", 1), kJ: f("Kilojoule", 1000), cal: f("Calorie", 4.184), kcal: f("Kilocalorie", 4184),
  Wh: f("Watt-hour", 3600), kWh: f("Kilowatt-hour", 3.6e6),
};

export const power = {
  W: f("Watt", 1), kW: f("Kilowatt", 1000), MW: f("Megawatt", 1e6), HP: f("Horsepower", 745.699872),
  BTUh: f("BTU/hour", 0.29307107),
};
