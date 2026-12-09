import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import HomePage from './pages/HomePage'
import ImpressumPage from './pages/ImpressumPage'
import DatenschutzPage from './pages/DatenschutzPage'

/** Bei Seitenwechsel nach oben bzw. zum Anker (#leistungen, #kontakt …) */
function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  useEffect(() => {
    let target: HTMLElement | null = null
    try { target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null } catch { /* ungültiger Anker wie #% */ }
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash, key])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Routes>
        <Route path="/impressum" element={<ImpressumPage />} />
        <Route path="/datenschutz" element={<DatenschutzPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </BrowserRouter>
  )
}
