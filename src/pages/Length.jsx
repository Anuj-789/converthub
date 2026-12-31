import PageHeader from "../components/PageHeader.jsx";
import UnitConverter from "../components/UnitConverter.jsx";
import * as U from "../data/units.js";

export default function Length() {
  const tabs = [{ label: "Length", units: U.length, from: "km", to: "mi" }];
  return (
    <>
      <PageHeader icon="📏" title="Length Converter" subtitle="Meter, km, inch, foot, mile and more" />
      <UnitConverter tabs={tabs} />
    </>
  );
}
