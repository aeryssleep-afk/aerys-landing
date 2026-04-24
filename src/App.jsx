import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ScienceSection from './components/ScienceSection'
import JawlineSection from './components/JawlineSection'
import DoctorSection from './components/DoctorSection'
import MechanismSection from './components/MechanismSection'
import VideoSocialProof from './components/VideoSocialProof'
import VisualReviews from './components/VisualReviews'
import ProductsSection from './components/ProductsSection'
import TrustBadges from './components/TrustBadges'
import ResultsSection from './components/ResultsSection'
import FAQSection from './components/FAQSection'
import CTASection from './components/CTASection'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <ScienceSection />
        <JawlineSection />
        <DoctorSection />
        <MechanismSection />
        <VideoSocialProof />
        <VisualReviews />
        <ProductsSection />
        <TrustBadges />
        <ResultsSection />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
