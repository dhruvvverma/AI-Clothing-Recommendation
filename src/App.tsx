import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { LandingPage } from './pages/LandingPage'
import { RecommendInputPage } from './pages/recommend/RecommendInputPage'
import { SeasonsPage } from './pages/recommend/SeasonsPage'
import { OccasionsPage } from './pages/recommend/OccasionsPage'
import { ResultPage } from './pages/recommend/ResultPage'
import { RateInputPage } from './pages/rate/RateInputPage'
import { RateResultPage } from './pages/rate/RateResultPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/recommend" element={<RecommendInputPage />} />
          <Route path="/recommend/seasons" element={<SeasonsPage />} />
          <Route path="/recommend/occasions" element={<OccasionsPage />} />
          <Route path="/recommend/result" element={<ResultPage />} />
          <Route path="/rate" element={<RateInputPage />} />
          <Route path="/rate/result" element={<RateResultPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
