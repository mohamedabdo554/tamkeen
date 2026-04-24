function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-white/80 py-8 backdrop-blur-sm" aria-label="Footer">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <p className="font-en font-medium text-slate-900">Tamkeen AI | تمكين AI</p>
          <p className="font-ar mt-1">© 2026. جميع الحقوق محفوظة.</p>
        </div>

        <nav aria-label="Footer links" className="font-en flex flex-wrap items-center gap-5">
          <a href="#about" className="transition hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-600">
            About
          </a>
          <a href="#features" className="transition hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-600">
            Features
          </a>
          <a href="#cta" className="transition hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-600">
            Contact
          </a>
        </nav>
      </div>
    </footer>
  )
}

export default Footer