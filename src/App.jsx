import FeatureSection from "./Components/FeatureSection"
import Footer from "./Components/Footer"
import HeroSection from "./Components/HeroSection"
import Navbar from "./Components/Navbar"
import Pricing from "./Components/Pricing"
import Testimonials from "./Components/Testimonials"
import Workflow from "./Components/Workflow"


function App() {

  return (
    <>
       <Navbar />
       <div className="max-w-7xl mx-auto px-6 pt-20">
          <HeroSection />
          <FeatureSection />
          <Workflow />
          <Pricing />
          <Testimonials />
          <Footer />
       </div>
    </>
  )
}

export default App
