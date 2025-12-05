import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import NirdPage from './pages/NirdPage'
import SoftwarePage from './pages/SoftwarePage'
import HardwarePage from './pages/HardwarePage'
import CompatibilityPage from './pages/CompatibilityPage'
import AlternativesPage from './pages/AlternativesPage'
import CPRPage from './pages/CPRPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="nird" element={<NirdPage />} />
          <Route path="software" element={<SoftwarePage />} />
          <Route path="hardware" element={<HardwarePage />} />
          <Route path="compatibility" element={<CompatibilityPage />} />
          <Route path="alternatives" element={<AlternativesPage />} />
          <Route path="cpr" element={<CPRPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App

