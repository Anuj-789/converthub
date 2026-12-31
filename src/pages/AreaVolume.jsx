import PageHeader from "../components/PageHeader.jsx";
import UnitConverter from "../components/UnitConverter.jsx";
import * as U from "../data/units.js";

export default function AreaVolume() {
  const tabs = [
    { label: "Area", units: U.area, from: "acre", to: "sqm" },
    { label: "Volume", units: U.volume, from: "l", to: "gal" },
  ];
  return (
    <>
      <PageHeader icon="📐" title="Area & Volume Converter" subtitle="Switch between area and volume" />
      <UnitConverter tabs={tabs} />
    </>
  );
}
