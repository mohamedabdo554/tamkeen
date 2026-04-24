import { motion } from 'framer-motion'

const reveal = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
}

function CTA() {
  return (
    <section id="cta" aria-labelledby="cta-title" className="py-8 sm:py-12 lg:py-16">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        variants={reveal}
        className="grid gap-8 rounded-[2rem] border border-indigo-300/30 bg-[#0f2343] px-6 py-10 text-center text-white shadow-[0_24px_70px_-42px_rgba(2,8,22,0.9)] sm:px-8 sm:py-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:text-right"
      >
        <div>
          <p className="font-en text-xs font-semibold uppercase tracking-[0.24em] text-indigo-300">
            الدعوة النهائية
          </p>
          <h2 id="cta-title" className="font-ar mt-4 text-3xl font-extrabold sm:text-4xl">
            هل أنت جاهز لبدء تمكين AI؟
          </h2>
          <p className="font-ar mt-4 max-w-2xl text-base font-light leading-8 text-slate-300 sm:text-lg lg:mx-0">
            انضم الآن إلى تجربة رقمية موجهة تمنح المستخدم وصولًا أوضح، دعمًا أذكى، وفرصًا أكثر.
          </p>

          <a
            href="#hero"
            className="mt-8 inline-flex min-h-12 items-center justify-center rounded-xl bg-indigo-500 px-8 py-3 font-ar text-base font-semibold text-white transition hover:bg-indigo-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-200"
          >
            سجّل الآن
          </a>
        </div>

        <figure className="overflow-hidden rounded-2xl border border-white/20 shadow-[0_18px_40px_-26px_rgba(0,0,0,0.75)]">
          <img
            src="https://images.unsplash.com/photo-1531746790731-6c087fecd65a?auto=format&fit=crop&w=1100&q=80"
            alt="مستخدمة تتفاعل مع واجهة رقمية ذكية في بيئة حديثة"
            className="h-64 w-full object-cover"
            loading="lazy"
          />
        </figure>
      </motion.div>
    </section>
  )
}

export default CTA