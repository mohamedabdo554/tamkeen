import Hero from './components/Hero'
import About from './components/About'
import Features from './components/Features'
import Accessibility from './components/Accessibility'
import CTA from './components/CTA'
import Footer from './components/Footer'

function App() {
  return (
    <div
      dir="rtl"
      lang="ar"
      className="relative min-h-screen overflow-x-hidden bg-slate-50 text-slate-900"
    >
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      >
        <div className="absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-blue-100/60 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(15,23,42,0.08),transparent_35%),radial-gradient(circle_at_85%_15%,rgba(29,78,216,0.10),transparent_40%)]" />
      </div>

      <main
        aria-label="Tamkeen AI Landing Page"
        className="mx-auto max-w-7xl space-y-12 px-4 pb-20 sm:space-y-16 sm:px-6 sm:pb-24 lg:px-8"
      >
        <Hero />
        <About />
        <Features />
        <Accessibility />
        <CTA />
      </main>

      <Footer />
    </div>
  )
}

export default App
