import { motion } from 'framer-motion'

const steps = [
  {
    title: 'Profile',
    text: 'أنشئ ملفًا شخصيًا يلتقط التفضيلات والسياق واحتياجات الدعم.',
    image:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Needs',
    text: 'حدّد الاحتياجات الأساسية في الوصول أو الصحة أو العمل أو التعلم.',
    image:
      'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Personalization',
    text: 'خصّص التجربة للمستخدم عبر مسار بسيط ومتكيّف.',
    image:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Support',
    text: 'قدّم المساعدة والمحتوى والخطوة المناسبة في اللحظة المناسبة.',
    image:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80',
  },
]

const reveal = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
}

function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-it-works-title" className="py-8 sm:py-12 lg:py-16">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5 }}
        variants={reveal}
        className="rounded-[1.75rem] border border-indigo-300/25 bg-white/[0.06] p-6 shadow-[0_22px_48px_-36px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:p-8 lg:p-10"
      >
        <div className="max-w-3xl">
            <p className="font-en text-xs font-semibold uppercase tracking-[0.24em] text-indigo-300">
            كيف تعمل المنصة
          </p>
          <h2 id="how-it-works-title" className="font-ar mt-4 text-3xl font-extrabold text-white sm:text-4xl">
            الملف الشخصي ← الاحتياجات ← التخصيص ← الدعم
          </h2>
          <p className="font-ar mt-5 text-lg font-light leading-8 text-slate-300">
            رحلة بسيطة تحفظ وضوح الواجهة وتبقي التجربة سريعة وسهلة الفهم.
          </p>
        </div>

        <ol className="mt-8 grid gap-4 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title} className="relative rounded-2xl border border-white/15 bg-white/[0.04] p-5">
              <figure className="mb-4 overflow-hidden rounded-xl border border-white/15">
                <img
                  src={step.image}
                  alt={`تمثيل بصري لخطوة ${step.title}`}
                  className="h-24 w-full object-cover"
                  loading="lazy"
                />
              </figure>
              <div className="font-en text-xs font-semibold uppercase tracking-[0.2em] text-indigo-300">
                Step {index + 1}
              </div>
              <h3 className="font-en mt-3 text-xl font-semibold text-white">{step.title}</h3>
              <p className="font-ar mt-3 font-light leading-8 text-slate-300">{step.text}</p>
            </li>
          ))}
        </ol>
      </motion.div>
    </section>
  )
}

export default HowItWorks