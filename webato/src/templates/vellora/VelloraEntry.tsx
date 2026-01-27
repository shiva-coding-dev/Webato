import { Routes, Route } from "react-router-dom";
import VelloraHome from "./VelloraHome";

function VelloraEntry() {
  return (
    <Routes>
      <Route path="/" element={<VelloraHome />} />
      <Route path="*" element={<VelloraHome />} />
    </Routes>
  );
}

export default VelloraEntry;
