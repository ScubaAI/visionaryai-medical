export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-12">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <span className="font-bold text-slate-900">Visionary AI</span>
          <span className="text-slate-400">|</span>
          <span className="text-slate-600">División Médica</span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-500 mb-6">
          <a href="mailto:aisynths@proton.me" className="hover:text-blue-600 transition-colors">
            aisynths@proton.me
          </a>
          <span className="hidden sm:inline">•</span>
          <a href="https://wa.me/525616737467" className="hover:text-green-600 transition-colors">
            +52 5616 737467
          </a>
          <span className="hidden sm:inline">•</span>
          <span>medical.visionaryai.lat</span>
        </div>
        <p className="text-xs text-slate-400">
          © 2026 Visionary AI Labs. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
