import { Routes, Route } from "react-router-dom"
import { WebatoHome } from "@/pages/WebatoHome"
import { RestaurantsPage } from "@/pages/RestaurantsPage"
import { AboutPage } from "@/pages/AboutPage"
import { ContactPage } from "@/pages/ContactPage"
import { HotelsPage } from "@/pages/HotelsPage"
import GrilliHome from "@/templates/grilli/GrilliHome"
import VelloraEntry from "@/templates/vellora/VelloraEntry"
import LuxoriaHome from "@/templates/luxoria/LuxoriaHome"

function App() {
  return (
    <Routes>
      <Route path="/" element={<WebatoHome />} />
      <Route path="/restaurants" element={<RestaurantsPage />} />
      <Route path="/hotels" element={<HotelsPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/templates/grilli" element={<GrilliHome />} />
      <Route path="/templates/vellora/*" element={<VelloraEntry />} />
      <Route path="/templates/luxoria" element={<LuxoriaHome />} />
    </Routes>
  )
}

export default App
