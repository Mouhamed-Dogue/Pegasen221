import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { useState } from 'react'
import Layout from '@/components/layout/Layout'
import HomePage from '@/pages/HomePage'
import DestinationsPage from '@/pages/DestinationsPage'
import TarifsPage from '@/pages/TarifsPage'
import DocumentationPage from '@/pages/DocumentationPage'
import VlogPage from '@/pages/VlogPage'
import ContactPage from '@/pages/ContactPage'
import PanierPage from '@/pages/PanierPage'
import RemetsAVousPage from '@/pages/RemetsAVousPage'
import AdminLoginPage from '@/pages/AdminLoginPage'
import DakarPage from '@/pages/excursions/Dakar'
import PetiteCotePage from '@/pages/excursions/PetiteCote'
import SaloumPage from '@/pages/excursions/Saloum'
import SaintLouisPage from '@/pages/excursions/SaintLouis'
import OrientalPage from '@/pages/excursions/Oriental'
import CasamancePage from '@/pages/excursions/Casamance'
import AdminDashboard from '@/pages/AdminDashboard'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import PanierWidget from '@/components/ui/PanierWidget'
import IntroAnimation from '@/components/ui/IntroAnimation'
import { PanierProvider } from '@/context/PanierContext'

export default function App() {
  const [showIntro, setShowIntro] = useState(true)

  return (
    <BrowserRouter>
      <PanierProvider>
        {showIntro && <IntroAnimation onDone={() => setShowIntro(false)} />}

        <Toaster position="top-right" toastOptions={{
          style: { background: '#FDF3E3', color: '#1C1208', border: '1px solid rgba(212,160,23,0.3)', fontFamily: '"DM Sans", sans-serif', fontSize: '0.9rem' }
        }} />

        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/destinations" element={<DestinationsPage />} />
            <Route path="/circuits" element={<Navigate to="/tarifs" replace />} />
            <Route path="/tarifs" element={<TarifsPage />} />
            <Route path="/documentation" element={<DocumentationPage />} />
            <Route path="/vlog" element={<VlogPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/excursion/dakar" element={<DakarPage />} />
            <Route path="/excursion/petite-cote" element={<PetiteCotePage />} />
            <Route path="/excursion/saloum" element={<SaloumPage />} />
            <Route path="/excursion/saint-louis" element={<SaintLouisPage />} />
            <Route path="/excursion/oriental" element={<OrientalPage />} />
            <Route path="/excursion/casamance" element={<CasamancePage />} />
            <Route path="/mon-circuit" element={<PanierPage />} />
            <Route path="/remets-a-vous" element={<RemetsAVousPage />} />
          </Route>
          <Route path="/admin" element={<AdminLoginPage />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
        </Routes>
        <WhatsAppButton />
        <PanierWidget />
      </PanierProvider>
    </BrowserRouter>
  )
}