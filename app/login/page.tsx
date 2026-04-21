import Link from "next/link";
import Image from "next/image";

export default function LoginPage() {
  return (
    <div className="min-h-[calc(100vh-80px)] w-full grid grid-cols-1 md:grid-cols-2 bg-white dark:bg-zinc-950 font-sans text-zinc-900 dark:text-zinc-100">
      
      {/* --- SECCIÓN IZQUIERDA: IMAGEN COMPLETA Y CLARA --- */}
      <section className="relative hidden md:flex flex-col justify-end overflow-hidden bg-zinc-100">
        
        {/* Imagen: Eliminamos el padding y subimos la opacidad */}
        <div className="absolute inset-0 z-0">
          <Image 
            src="/image_5.png" 
            alt="SystePro POS"
            fill 
            priority 
            className="object-cover object-center brightness-90" // 'object-cover' para que llene todo el recuadro
          />
        </div>

        {/* Overlay: Un degradado más oscuro solo en la base para que el texto resalte */}
        <div className="absolute inset-0 bg-linear-to-t from-zinc-950/80 via-zinc-950/20 to-transparent z-10" />

        {/* Contenido del Branding: Lo movemos abajo para que no tape las pantallas de la foto */}
        <div className="relative z-20 p-16 animate-in fade-in slide-in-from-bottom-6 duration-700">
          <h1 className="text-6xl lg:text-7xl font-extrabold tracking-tighter leading-none mb-4 text-white">
            Gestión <br />
            <span className="text-emerald-400 italic">Sin Límites.</span>
          </h1>
          <p className="text-xl text-zinc-200 font-medium leading-relaxed max-w-md">
            Visualiza el control total de tu inventario y ventas con la interfaz más clara del mercado.
          </p>
        </div>
      </section>

      {/* --- SECCIÓN DERECHA: FORMULARIO --- */}
      <main className="flex flex-col justify-center items-center p-8 lg:p-24 bg-white dark:bg-zinc-950">
        <div className="w-full max-w-md space-y-10">
          
          <div className="text-center md:text-left">
            <h2 className="text-5xl font-black tracking-tight text-zinc-900 dark:text-white italic">Inicia Sesión</h2>
            <p className="text-lg text-zinc-500 dark:text-zinc-400 mt-2 font-medium">Bienvenido de vuelta a tu centro de control.</p>
          </div>

          <form className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-zinc-700 dark:text-zinc-300">Correo Electrónico</label>
              <input 
                type="email" 
                placeholder="admin@systepro.com" 
                className="w-full px-5 py-4 border-2 border-zinc-100 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900 rounded-2xl focus:border-emerald-500 outline-none transition-all"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between">
                <label className="text-sm font-bold text-zinc-700 dark:text-zinc-300">Contraseña</label>
                <Link href="#" className="text-xs font-bold text-emerald-600">¿Olvidaste tu contraseña?</Link>
              </div>
              <input 
                type="password" 
                placeholder="••••••••••••" 
                className="w-full px-5 py-4 border-2 border-zinc-100 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900 rounded-2xl focus:border-emerald-500 outline-none transition-all"
              />
            </div>

            <button className="w-full py-4 bg-emerald-500 hover:bg-emerald-600 text-zinc-950 rounded-2xl font-black text-lg transition-all shadow-lg active:scale-95">
              Acceder al Sistema
            </button>
          </form>

          <div className="text-center pt-6 border-t border-zinc-100 dark:border-zinc-800">
            <Link href="/register" className="text-md font-black text-emerald-600">
              Regístrate gratis aquí →
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}