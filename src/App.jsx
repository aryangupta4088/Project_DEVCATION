import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom'
import LanguageSelection from './pages/LanguageSelection'
import Dashboard from './pages/Dashboard'
import AgriTrend from './pages/AgriTrend'
import AskKrishiAI from './pages/AskKrishiAI'   // ← THIS LINE WAS MISSING
import SchemeRadar from './pages/SchemeRadar'
import CropTracker from './pages/CropTracker'
import DiagnoseProtect from './pages/DiagnoseProtect'
 import GrowSmart from './pages/GrowSmart'
 import EarnMore from './pages/EarnMore'
 import MyProfile from './pages/MyProfile'



function LanguageWrapper() {
  const navigate = useNavigate()
  return (
    <LanguageSelection onContinue={() => navigate('/dashboard')} />
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LanguageWrapper />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/agritrend" element={<AgriTrend />} />
        <Route path="/ask-krishi-ai" element={<AskKrishiAI />} />
        <Route path="/scheme-radar" element={<SchemeRadar />} />
        <Route path="/crop-tracker" element={<CropTracker />} />
        <Route path="/diagnose-protect" element={<DiagnoseProtect />} />
        <Route path="/earn-more" element={<EarnMore />} />
        <Route path="/my-profile" element={<MyProfile />} />
       
<Route path="/grow-smart" element={<GrowSmart />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App