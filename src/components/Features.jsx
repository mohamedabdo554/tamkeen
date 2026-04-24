import { motion } from 'framer-motion'
import { Accessibility, Activity, Bot, Briefcase, Globe, HeartPulse } from 'lucide-react'

const features = [
  {
    icon: Bot,
    title: 'المساعد الذكي',
    description: 'Guided assistance that understands needs and suggests the next best action.',
    image:
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80',
  },
  {
    icon: HeartPulse,
    title: 'الصحة',
    description: 'Simple care reminders and health support in a calm, readable interface.',
    image:
      'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=900&q=80',
  },
  {
    icon: Accessibility,
    title: 'إمكانية الوصول',
    description: 'Tools that improve readability, contrast, and comfort across the journey.',
    image:
      'https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?auto=format&fit=crop&w=900&q=80',
  },
  {
    icon: Briefcase,
    title: 'المسار المهني',
    description: 'Job discovery and career support aligned with real abilities and goals.',
    image:
      'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=900&q=80',
  },
  {
    icon: Activity,
    title: 'التدريب التكيّفي',
    description: 'Learning paths that adapt to pace, attention, and preferred interaction style.',
    image:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80',
  },
  {
    icon: Globe,
    title: 'المجتمع',
    description: 'A connected ecosystem for support, belonging, and useful opportunities.',
    image:
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80',
  },
]

const reveal = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
}

function Features() {
  const handleCardMove = (event) => {
    const target = event.currentTarget
    const rect = target.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top

    target.style.setProperty('--mx', `${x}px`)
    target.style.setProperty('--my', `${y}px`)
  }

  return (
    <section id="features" aria-labelledby="features-title" className="py-8 sm:py-12 lg:py-16">
      <div className="mx-auto max-w-6xl">
        <header className="mx-auto max-w-3xl text-center">
          <p className="font-en text-xs font-semibold uppercase tracking-[0.24em] text-indigo-300">
            الوحدات الأساسية
          </p>
          <h2 id="features-title" className="font-ar mt-4 text-3xl font-extrabold text-white sm:text-4xl">
            ست وحدات أساسية مبنية على الوضوح والثقة
          </h2>
          <p className="font-ar mt-5 text-lg font-light leading-8 text-slate-300">
            تم توزيع البطاقات بمساحات مريحة وإحساس بصري هادئ مع حركة Hover خفيفة جدًا حتى
            تبقى التجربة راقية بدون تشتيت.
          </p>
        </header>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon

            return (
              <motion.article
                key={feature.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                variants={reveal}
                whileHover={{ y: -8, scale: 1.015 }}
                onMouseMove={handleCardMove}
                className="group relative overflow-hidden rounded-[1.5rem] border border-white/20 bg-white/[0.08] p-6 shadow-[0_22px_42px_-30px_rgba(0,0,0,0.85)] backdrop-blur-lg transition-all duration-300 ease-out"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      'radial-gradient(240px circle at var(--mx, 50%) var(--my, 50%), rgba(99,102,241,0.28), transparent 55%)',
                  }}
                />
                <div aria-hidden="true" className="pointer-events-none absolute inset-[1px] rounded-[1.4rem] border border-white/10" />

                <figure className="absolute -left-7 top-4 h-24 w-24 overflow-hidden rounded-2xl border border-white/20 shadow-lg">
                  <img
                    src={feature.image}
                    alt=""
                    className="h-full w-full object-cover opacity-80"
                    loading="lazy"
                  />
                </figure>

                <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/20 text-indigo-200 transition group-hover:bg-indigo-500 group-hover:text-white">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </div>

                <h3 className="font-ar relative z-10 mt-5 text-2xl font-extrabold text-white">{feature.title}</h3>
                <p className="font-en relative z-10 mt-1 text-xs uppercase tracking-[0.2em] text-emerald-300">
                  {index + 1} / 6
                </p>
                <p className="font-ar relative z-10 mt-3 leading-8 font-light text-slate-200">{feature.description}</p>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Features