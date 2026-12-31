import PageHeader from "../components/PageHeader.jsx";
import UnitConverter from "../components/UnitConverter.jsx";
import * as U from "../data/units.js";

export default function Speed() {
  const tabs = [{ label: "Speed", units: U.speed, from: "kmh", to: "mph" }];
  return (
    <>
      <PageHeader icon="🚀" title="Speed Converter" subtitle="km/h, m/s, mph and knots" />
      <UnitConverter tabs={tabs} />
    </>
  );
}
