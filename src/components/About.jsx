import { motion } from 'framer-motion'

const reveal = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
}

function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-8 sm:py-12 lg:py-16">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5 }}
        variants={reveal}
        className="grid gap-8 rounded-[1.75rem] border border-indigo-300/25 bg-white/[0.06] p-6 shadow-[0_22px_48px_-36px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:p-8 lg:grid-cols-[1.2fr_0.8fr] lg:p-10"
      >
        <div className="relative">
          <figure className="mb-6 overflow-hidden rounded-2xl border border-white/20 shadow-[0_20px_48px_-28px_rgba(0,0,0,0.7)]">
            <img
              src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1400&q=80"
              alt="فريق دعم رقمي يساعد مستخدمة على الوصول لخدمات ذكية بطريقة إنسانية"
              className="h-52 w-full object-cover sm:h-64"
              loading="lazy"
            />
          </figure>
          <p className="font-en text-xs font-semibold uppercase tracking-[0.24em] text-indigo-300">
            عن المنصة
          </p>
          <h2 id="about-title" className="font-ar mt-4 text-3xl font-extrabold text-white sm:text-4xl">
            منظومة رقمية شاملة ومُدمجة للجميع
          </h2>
          <p className="font-ar mt-5 max-w-2xl text-lg font-light leading-8 text-slate-300">
            تمكين AI هو نظام رقمي شامل يربط المساعدة الذكية، الوصول، العمل، والتعلم في مكان
            واحد بسيط وموثوق، مع تجربة مصممة لتكون واضحة ومحترمة لكل مستخدم.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
          {[
            ['100%', 'Focus on clarity'],
            ['WCAG', 'Accessible by design'],
            ['KSA', 'Local-first experience'],
          ].map(([value, label]) => (
            <div key={value} className="rounded-2xl border border-white/15 bg-white/[0.04] px-5 py-6 text-center">
              <div className="font-en text-2xl font-bold text-white">{value}</div>
              <div className="font-en mt-1 text-sm text-slate-300">{label}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

export default About