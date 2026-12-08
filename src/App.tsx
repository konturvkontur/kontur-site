import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router'
import Blog from './pages/Blog'
import Categories from './pages/Categories'
import Contacts from './pages/Contacts'
import Home from './pages/Home'
import Portfolio from './pages/Portfolio'
import Prices from './pages/Prices'

export default function App() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      const target = document.querySelector(location.hash)
      if (target) {
        window.setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80)
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [location.pathname, location.hash])

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/categories" element={<Categories />} />
      <Route path="/prices" element={<Prices />} />
      <Route path="/portfolio" element={<Portfolio />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/contacts" element={<Contacts />} />
    </Routes>
  )
}
