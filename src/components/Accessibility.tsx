import { motion } from 'framer-motion'

const accessibilityModes = [
  {
    title: 'Visual',
    label: 'رؤية',
    description: 'تباين واضح، خطوط مريحة، وتنظيم بصري يقلل الإجهاد عند التصفح.',
  },
  {
    title: 'Motor',
    label: 'حركية',
    description: 'أزرار واسعة، مسافات لمس مريحة، وتفاعل مرن يناسب جميع الأجهزة.',
  },
  {
    title: 'Cognitive',
    label: 'إدراكية',
    description: 'لغة مباشرة، خطوات قصيرة، وبنية تساعد على فهم أسرع واتخاذ قرار أسهل.',
  },
]

function Accessibility() {
  return (
    <section id="accessibility" aria-labelledby="accessibility-title" className="py-12 sm:py-16 lg:py-20">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5 }}
        className="rounded-3xl border border-slate-200/80 bg-white/80 p-6 shadow-[0_20px_60px_-42px_rgba(15,23,42,0.28)] backdrop-blur-sm sm:p-8 lg:p-10"
      >
        <div className="max-w-3xl">
          <p className="font-en text-xs font-semibold uppercase tracking-[0.2em] text-blue-700">
            Adaptive UI
          </p>
          <h2 id="accessibility-title" className="font-ar mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
            واجهة تتكيف مع الاحتياج بدل أن تفرضه
          </h2>
          <p className="font-ar mt-5 text-lg leading-8 text-slate-600">
            كل مسار تصميم هنا يدعم استخدامًا أوضح وأكثر راحة للأشخاص ذوي الاحتياجات البصرية،
            الحركية، والإدراكية.
          </p>
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {accessibilityModes.map((mode) => (
            <article key={mode.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <p className="font-en text-sm font-semibold uppercase tracking-[0.16em] text-blue-700">
                {mode.title}
              </p>
              <h3 className="font-ar mt-2 text-xl font-bold text-slate-900">{mode.label}</h3>
              <p className="font-ar mt-3 leading-7 text-slate-600">{mode.description}</p>
            </article>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

export default Accessibility