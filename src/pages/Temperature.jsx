import PageHeader from "../components/PageHeader.jsx";
import UnitConverter from "../components/UnitConverter.jsx";
import * as U from "../data/units.js";

export default function Temperature() {
  const tabs = [{ label: "Temperature", units: U.temperature, from: "C", to: "F" }];
  return (
    <>
      <PageHeader icon="🌡️" title="Temperature Converter" subtitle="Celsius, Fahrenheit and Kelvin" />
      <UnitConverter tabs={tabs} />
    </>
  );
}
