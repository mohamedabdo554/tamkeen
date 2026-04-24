function Footer() {
  return (
    <footer aria-label="Footer" className="border-t border-indigo-200/15 bg-[#081428]/95">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-slate-300 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <p className="font-en font-semibold text-white">Tamkeen AI | تمكين AI</p>
          <p className="font-ar mt-1 font-light">© 2026 — منصة سعودية ذكية لدعم الأشخاص ذوي الإعاقة.</p>
        </div>

        <p className="font-en max-w-xl text-slate-300">
          Minimal, accessible, and future-ready digital support for a more inclusive Saudi experience.
        </p>
      </div>
    </footer>
  )
}

export default Footer