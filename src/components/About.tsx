import { motion } from 'framer-motion'

function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-12 sm:py-16 lg:py-20">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5 }}
        className="grid gap-8 rounded-3xl border border-slate-200/80 bg-white/80 p-6 shadow-[0_20px_60px_-42px_rgba(15,23,42,0.28)] backdrop-blur-sm sm:p-8 lg:grid-cols-[1.1fr_0.9fr] lg:p-10"
      >
        <div>
          <p className="font-en text-xs font-semibold uppercase tracking-[0.2em] text-blue-700">
            Why Tamkeen AI
          </p>
          <h2 id="about-title" className="font-ar mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
            تجربة رقمية هادئة تدعم الاستقلال الحقيقي
          </h2>
          <p className="font-ar mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            تمكين AI منصة سعودية ذكية مصممة لمساندة الأشخاص ذوي الإعاقة عبر واجهة واضحة،
            تدفق بسيط، ومحتوى يركز على الاحتياج الفعلي بدل التشويش البصري.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
          {[
            ['24/7', 'دعم متواصل'],
            ['WCAG', 'تصميم وصولي'],
            ['KSA', 'سياق محلي'],
          ].map(([value, label]) => (
            <div key={value} className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-center">
              <div className="font-en text-2xl font-bold text-slate-900">{value}</div>
              <div className="font-ar mt-1 text-sm text-slate-600">{label}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

export default About