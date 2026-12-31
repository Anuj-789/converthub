import PageHeader from "../components/PageHeader.jsx";
import UnitConverter from "../components/UnitConverter.jsx";
import * as U from "../data/units.js";

export default function Weight() {
  const tabs = [{ label: "Weight", units: U.weight, from: "kg", to: "lb" }];
  return (
    <>
      <PageHeader icon="⚖️" title="Weight Converter" subtitle="Gram, kg, quintal, pound and more" />
      <UnitConverter tabs={tabs} />
    </>
  );
}
