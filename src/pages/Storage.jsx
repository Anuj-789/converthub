import PageHeader from "../components/PageHeader.jsx";
import UnitConverter from "../components/UnitConverter.jsx";
import * as U from "../data/units.js";

export default function Storage() {
  const tabs = [{ label: "Storage", units: U.storage, from: "GB", to: "MB" }];
  return (
    <>
      <PageHeader icon="💾" title="Storage Converter" subtitle="Bit to petabyte (1 KB = 1024 bytes)" />
      <UnitConverter tabs={tabs} />
    </>
  );
}
