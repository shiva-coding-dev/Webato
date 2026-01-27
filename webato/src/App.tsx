import { Routes, Route } from "react-router-dom"
import { WebatoHome } from "@/pages/WebatoHome"
import { RestaurantsPage } from "@/pages/RestaurantsPage"
import { AboutPage } from "@/pages/AboutPage"
import { ContactPage } from "@/pages/ContactPage"
import GrilliHome from "@/templates/grilli/GrilliHome"
import TexoraEntry from "@/templates/texora/TexoraEntry"

function App() {
  return (
    <Routes>
      <Route path="/" element={<WebatoHome />} />
      <Route path="/restaurants" element={<RestaurantsPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/templates/grilli" element={<GrilliHome />} />
      <Route path="/templates/texora/*" element={<TexoraEntry />} />
    </Routes>
  )
}

export default App
