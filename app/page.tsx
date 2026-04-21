import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-zinc-950 font-sans text-zinc-900 dark:text-zinc-100 selection:bg-emerald-500/30">
      
      {/* Fondo con patrón decorativo sutil */}
      <div className="absolute inset-0 -z-10 h-full w-full bg-white dark:bg-zinc-950 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#18181b_1px,transparent_1px)] bg-size:[16px_16px]"></div>

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="flex flex-col items-center justify-center px-6 pt-32 pb-20 text-center">
          <div className="max-w-4xl w-full flex flex-col items-center">
            
            {/* Badge superior estilizado */}
            <div className="mb-8 px-4 py-1.5 bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 text-[10px] font-bold rounded-full border border-zinc-200 dark:border-zinc-800 uppercase tracking-[0.2em] animate-in fade-in slide-in-from-top-4 duration-1000">
              SystePro Cloud POS <span className="text-emerald-500 ml-1">• v2.0</span>
            </div>

            {/* Tipografía principal más grande y limpia */}
            <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight leading-[0.95] mb-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
              Automatizamos <span className="text-emerald-500">procesos</span>, <br />
              <span className="italic font-light">multiplicamos crecimiento.</span>
            </h1>

            <p className="text-xl md:text-2xl text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto mb-12 font-medium leading-relaxed">
              La plataforma inteligente para gestionar ventas e inventario con la potencia del <span className="text-zinc-900 dark:text-white font-bold underline decoration-emerald-500 decoration-4">Esmeralda</span>.
            </p>

            {/* Botones con estilo más "App" */}
            <div className="flex flex-col sm:flex-row gap-4 w-full justify-center items-center">
              <button className="w-full sm:w-auto px-12 py-5 bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 rounded-2xl font-bold text-lg hover:bg-emerald-500 dark:hover:bg-emerald-500 hover:text-zinc-950 transition-all shadow-2xl active:scale-95">
                Prueba Gratis ahora
              </button>
              <button className="w-full sm:w-auto px-12 py-5 bg-transparent border-2 border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 rounded-2xl font-bold text-lg hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-all">
                Ver Demo Interactiva
              </button>
            </div>

            {/* Dashboard Preview - Minimalista */}
            <div className="mt-24 w-full max-w-6xl rounded-t-4xl border-t border-x border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-[0_-20px_50px_-15px_rgba(0,0,0,0.1)] dark:shadow-[0_-20px_50px_-15px_rgba(0,0,0,0.5)] overflow-hidden">
              <div className="h-12 border-b border-zinc-100 dark:border-zinc-800 flex items-center px-6 gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-zinc-200 dark:bg-zinc-800" />
                  <div className="w-3 h-3 rounded-full bg-zinc-200 dark:bg-zinc-800" />
                  <div className="w-3 h-3 rounded-full bg-zinc-200 dark:bg-zinc-800" />
                </div>
              </div>
              <div className="p-8 md:p-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-32 rounded-2xl bg-zinc-50 dark:bg-zinc-950/50 border border-zinc-100 dark:border-zinc-800/50" />
                  ))}
                </div>
                <div className="mt-8 h-64 rounded-2xl bg-zinc-50 dark:bg-zinc-950/50 border border-zinc-100 dark:border-zinc-800/50" />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer Minimalista */}
      <footer className="py-12 border-t border-zinc-100 dark:border-zinc-900 text-center">
        <p className="text-zinc-400 dark:text-zinc-600 text-[11px] tracking-[0.3em] font-bold uppercase">
          SYSTEPRO © 2026 • LA NUEVA ERA DEL POS
        </p>
      </footer>
    </div>
  );
}