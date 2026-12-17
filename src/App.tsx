import { Navigate, Route, Routes } from 'react-router-dom'

import Home from './pages/Home'
import Windows from './pages/Windows'
import Doors from './pages/Doors'
import Projects from './pages/Projects'
import Financing from './pages/Financing'
import ServiceAreas from './pages/ServiceAreas'
import Contact from './pages/Contact'
import About from './pages/About'

export default function App() {
  return (
    <Routes>
      {/* Public website */}
      <Route
        path="/"
        element={<Home />}
      />

      <Route
        path="/windows"
        element={<Windows />}
      />

      <Route
        path="/doors"
        element={<Doors />}
      />

      <Route
        path="/projects"
        element={<Projects />}
      />

      <Route
        path="/financing"
        element={<Financing />}
      />

      <Route
        path="/service-areas"
        element={<ServiceAreas />}
      />

      <Route
        path="/about"
        element={<About />}
      />

      <Route
        path="/contact"
        element={<Contact />}
      />

      {/* Cronus is a public marketing website only. */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
