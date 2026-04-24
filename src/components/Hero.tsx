import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
}

function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative flex min-h-[88vh] items-center justify-center py-16 sm:py-20"
    >
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        variants={fadeUp}
        className="w-full max-w-4xl rounded-3xl border border-white/60 bg-white/75 p-8 text-center shadow-[0_24px_80px_-36px_rgba(15,23,42,0.4)] backdrop-blur-lg sm:p-12"
      >
        <p className="font-en text-sm font-semibold uppercase tracking-[0.2em] text-blue-700">
          Tamkeen AI | تمكين AI
        </p>

        <h1
          id="hero-title"
          className="font-ar mt-5 text-3xl font-bold leading-tight text-slate-900 sm:text-5xl"
        >
          منصة ذكية لتمكين ذوي الإعاقة
          <span className="font-en mt-2 block text-xl font-medium text-slate-600 sm:text-2xl">
            Smart assistance designed for inclusion in Saudi Arabia
          </span>
        </h1>

        <p className="font-ar mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-700 sm:text-lg">
          Tamkeen AI يجمع الدعم الصحي، الوصول الذكي، التدريب، وفرص العمل في تجربة واحدة
          بسيطة تساعد كل مستخدم على التقدم بثقة واستقلالية.
        </p>

        <nav
          aria-label="Hero actions"
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href="#cta"
            className="font-ar inline-flex min-h-11 min-w-40 items-center justify-center rounded-xl bg-blue-700 px-8 py-3 text-base font-semibold text-white transition hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            ابدأ الآن
          </a>
          <a
            href="#about"
            className="font-en inline-flex min-h-11 min-w-40 items-center justify-center rounded-xl border border-slate-300 bg-white/90 px-8 py-3 text-base font-semibold text-slate-800 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-600"
          >
            Learn More
          </a>
        </nav>
      </motion.div>
    </section>
  )
}

export default Hero