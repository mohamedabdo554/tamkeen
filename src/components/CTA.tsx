import { motion } from 'framer-motion'

function CTA() {
  return (
    <section id="cta" aria-labelledby="cta-title" className="py-12 sm:py-16 lg:py-20">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5 }}
        className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-900 px-6 py-10 text-center text-white shadow-[0_28px_70px_-38px_rgba(15,23,42,0.7)] sm:px-8 sm:py-12"
      >
        <p className="font-en text-xs font-semibold uppercase tracking-[0.2em] text-blue-200">
          Start With Impact
        </p>
        <h2 id="cta-title" className="font-ar mt-4 text-3xl font-bold sm:text-4xl">
          جاهز تبدأ تجربة أكثر شمولًا؟
        </h2>
        <p className="font-ar mx-auto mt-4 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
          اطلق منصة تمكين AI كواجهة ترحيبية عالية الجودة توصل المستخدم إلى المساعدة بسرعة ووضوح.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#hero"
            className="inline-flex min-h-11 min-w-40 items-center justify-center rounded-xl bg-white px-8 py-3 font-ar text-base font-semibold text-slate-900 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            ابدأ الآن
          </a>
          <a
            href="#features"
            className="inline-flex min-h-11 min-w-40 items-center justify-center rounded-xl border border-white/25 bg-white/5 px-8 py-3 font-en text-base font-semibold text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            View Features
          </a>
        </div>
      </motion.div>
    </section>
  )
}

export default CTA