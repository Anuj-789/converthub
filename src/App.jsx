import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Loader from "./components/Loader.jsx";

const Dashboard = lazy(() => import("./pages/Dashboard.jsx"));
const Currency = lazy(() => import("./pages/Currency.jsx"));
const Length = lazy(() => import("./pages/Length.jsx"));
const Temperature = lazy(() => import("./pages/Temperature.jsx"));
const Weight = lazy(() => import("./pages/Weight.jsx"));
const AreaVolume = lazy(() => import("./pages/AreaVolume.jsx"));
const Speed = lazy(() => import("./pages/Speed.jsx"));
const Storage = lazy(() => import("./pages/Storage.jsx"));
const EnergyPower = lazy(() => import("./pages/EnergyPower.jsx"));
const TimeZone = lazy(() => import("./pages/TimeZone.jsx"));
const DateDiff = lazy(() => import("./pages/DateDiff.jsx"));
const Age = lazy(() => import("./pages/Age.jsx"));
const Roman = lazy(() => import("./pages/Roman.jsx"));
const CgpaPercentage = lazy(() => import("./pages/CgpaPercentage.jsx"));
const Weather = lazy(() => import("./pages/Weather.jsx"));
const AboutContact = lazy(() => import("./pages/AboutContact.jsx"));
const NotFound = lazy(() => import("./pages/NotFound.jsx"));

export default function App() {
  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/currency" element={<Currency />} />
          <Route path="/length" element={<Length />} />
          <Route path="/temperature" element={<Temperature />} />
          <Route path="/weight" element={<Weight />} />
          <Route path="/area-volume" element={<AreaVolume />} />
          <Route path="/speed" element={<Speed />} />
          <Route path="/storage" element={<Storage />} />
          <Route path="/energy-power" element={<EnergyPower />} />
          <Route path="/timezone" element={<TimeZone />} />
          <Route path="/date-diff" element={<DateDiff />} />
          <Route path="/age" element={<Age />} />
          <Route path="/roman" element={<Roman />} />
          <Route path="/cgpa" element={<CgpaPercentage />} />
          <Route path="/weather" element={<Weather />} />
          <Route path="/about" element={<AboutContact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
