import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { HomePage } from './pages/Home'
import { ResourcesPage } from './pages/Resources'
import { ResourceDetailsPage } from './pages/ResourceDetails'
import { ComparePage } from './pages/Compare'
import { AssessmentPage } from './pages/Assessment'
import { FeedbackPage } from './pages/Feedback'
import { GalleryPage } from './pages/Gallery'
import { AboutPage } from './pages/About'
import { UsabilityTestingPage } from './pages/UsabilityTesting'
import { SurveyResultsPage } from './pages/SurveyResults'

export function App() {
  return (
    <Router>
      <div className="flex min-h-screen flex-col bg-background text-foreground">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/resources" element={<ResourcesPage />} />
            <Route path="/resources/:id" element={<ResourceDetailsPage />} />
            <Route path="/compare" element={<ComparePage />} />
            <Route path="/assessment" element={<AssessmentPage />} />
            <Route path="/feedback" element={<FeedbackPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/testing" element={<UsabilityTestingPage />} />
            <Route path="/survey" element={<SurveyResultsPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App