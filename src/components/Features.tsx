import { motion } from 'framer-motion'

const features = [
  {
    title: 'المساعد الذكي',
    english: 'AI Assistant',
    description: 'مساعدة فورية صوتية ونصية لفهم الاحتياجات اليومية وتقديم خطوات عملية.',
  },
  {
    title: 'صحتي',
    english: 'Health',
    description: 'متابعة مواعيد العلاج والتذكيرات الصحية بطريقة مبسطة وسهلة الوصول.',
  },
  {
    title: 'إمكانية الوصول',
    english: 'Accessibility',
    description: 'أدوات قراءة، تباين، وتحكم مرن مصممة لتجربة رقمية أكثر شمولًا.',
  },
  {
    title: 'عملي',
    english: 'Jobs',
    description: 'توصيات ذكية لفرص التوظيف المناسبة للمهارات والقدرات الشخصية.',
  },
  {
    title: 'التدريب',
    english: 'Training',
    description: 'مسارات تعلم مهنية قابلة للتخصيص لدعم النمو المهاري المستمر.',
  },
  {
    title: 'المجتمع',
    english: 'Community',
    description: 'ربط المستخدمين مع شبكات دعم، مبادرات محلية، وفرص تعاون فعالة.',
  },
]

function Features() {
  return (
    <section id="features" aria-labelledby="features-title" className="py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl">
        <header className="mx-auto max-w-3xl text-center">
          <p className="font-en text-xs font-semibold uppercase tracking-[0.2em] text-blue-700">
            Core Capabilities
          </p>
          <h2 id="features-title" className="font-ar mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
            كل ميزة مصممة لتوسيع الاستقلال
          </h2>
          <p className="font-ar mt-5 text-lg leading-8 text-slate-600">
            تصميم هادئ بمساحات مريحة يركز على الوضوح، مع تفاعل بصري خفيف عند المرور على
            كل بطاقة.
          </p>
        </header>

        <div className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {features.map((feature, index) => (
            <motion.article
              key={feature.english}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              className="group rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_2px_14px_-10px_rgba(15,23,42,0.22)] transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_14px_28px_-22px_rgba(15,23,42,0.30)] focus-within:-translate-y-1 focus-within:shadow-[0_14px_28px_-22px_rgba(15,23,42,0.30)]"
            >
              <h3 className="font-ar text-xl font-bold text-slate-900">{feature.title}</h3>
              <p className="font-en mt-1 text-sm font-medium tracking-wide text-blue-700">
                {feature.english}
              </p>
              <p className="font-ar mt-4 leading-8 text-slate-600">{feature.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features