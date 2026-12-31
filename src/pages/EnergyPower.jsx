import PageHeader from "../components/PageHeader.jsx";
import UnitConverter from "../components/UnitConverter.jsx";
import * as U from "../data/units.js";

export default function EnergyPower() {
  const tabs = [
    { label: "Energy", units: U.energy, from: "kWh", to: "J" },
    { label: "Power", units: U.power, from: "HP", to: "kW" },
  ];
  return (
    <>
      <PageHeader icon="⚡" title="Energy & Power Converter" subtitle="Joule, kWh, calorie, watt, HP" />
      <UnitConverter tabs={tabs} />
    </>
  );
}
