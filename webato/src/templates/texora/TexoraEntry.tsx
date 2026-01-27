import { Routes, Route } from "react-router-dom";
import TexoraHome from "./TexoraHome";

function TexoraEntry() {
  return (
    <Routes>
      <Route path="/" element={<TexoraHome />} />
      <Route path="*" element={<TexoraHome />} />
    </Routes>
  );
}

export default TexoraEntry;
