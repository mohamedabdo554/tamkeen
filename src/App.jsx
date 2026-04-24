import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Features from './components/Features.jsx'
import HowItWorks from './components/HowItWorks.jsx'
import CTA from './components/CTA.jsx'
import Footer from './components/Footer.jsx'

function App() {
  return (
    <div dir="rtl" lang="ar" className="min-h-screen bg-[#0A192F] text-slate-100">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_8%,rgba(99,102,241,0.2),transparent_40%),radial-gradient(circle_at_82%_12%,rgba(16,185,129,0.14),transparent_36%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(10,25,47,0.18),rgba(10,25,47,0.8))]" />
      </div>

      <main aria-label="Tamkeen AI landing page" className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:space-y-12 sm:px-6 lg:space-y-16 lg:px-8 lg:py-10">
        <Hero />
        <About />
        <Features />
        <HowItWorks />
        <CTA />
      </main>

      <Footer />
    </div>
  )
}

export default App