import { motion } from 'framer-motion'

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
}

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="flex min-h-[88vh] items-center py-10 sm:py-16">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        variants={reveal}
        className="relative w-full overflow-hidden rounded-[2rem] border border-indigo-400/30 bg-white/[0.06] p-8 shadow-[0_24px_80px_-48px_rgba(8,15,29,0.9)] backdrop-blur-xl sm:p-10 lg:p-14"
      >
        <div aria-hidden="true" className="pointer-events-none absolute -left-12 -top-10 h-56 w-56 rounded-full bg-indigo-500/20 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-16 -right-10 h-52 w-52 rounded-full bg-emerald-400/15 blur-3xl" />

        <figure className="pointer-events-none absolute -left-10 bottom-0 hidden h-64 w-56 overflow-hidden rounded-t-[2.5rem] border border-white/15 shadow-2xl lg:block">
          <img
            src="https://images.unsplash.com/photo-1633419461186-7d40a38105ec?auto=format&fit=crop&w=700&q=80"
            alt=""
            className="h-full w-full object-cover opacity-80"
            loading="lazy"
          />
        </figure>

        <figure className="pointer-events-none absolute -right-14 top-8 hidden h-56 w-52 overflow-hidden rounded-[2rem] border border-white/15 shadow-2xl xl:block">
          <img
            src="https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=700&q=80"
            alt=""
            className="h-full w-full object-cover opacity-75"
            loading="lazy"
          />
        </figure>

        <div className="mx-auto max-w-4xl text-center">
          <p className="font-en text-xs font-semibold uppercase tracking-[0.3em] text-indigo-300">
            Tamkeen AI | تمكين AI
          </p>

          <h1 id="hero-title" className="font-ar mt-5 text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
            Tamkeen AI | تمكين AI
          </h1>

          <p className="font-ar mt-4 text-xl font-semibold leading-9 text-slate-200 sm:text-2xl">
            حياة أسهل، دعم أذكى، فرص أكثر
          </p>

          <p className="font-ar mx-auto mt-6 max-w-2xl text-lg font-light leading-8 text-slate-300">
            منصة رقمية شاملة تساعد الأشخاص ذوي الإعاقة في السعودية على الوصول إلى الدعم،
            الخدمات، والعمل، والتدريب من خلال تجربة واضحة ومبسطة.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#cta"
              className="inline-flex min-h-12 items-center justify-center rounded-xl bg-indigo-500 px-8 py-3 font-ar text-base font-semibold text-white transition hover:bg-indigo-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300"
            >
              ابدأ الآن
            </a>
            <a
              href="#about"
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-indigo-200/25 bg-white/5 px-8 py-3 font-en text-base font-semibold text-slate-100 transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300"
            >
              تعرف أكثر
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default Hero