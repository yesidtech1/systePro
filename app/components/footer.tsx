"use client";
import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="w-full py-20 px-6 md:px-20 bg-white dark:bg-zinc-950 border-t border-zinc-100 dark:border-zinc-800">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 text-sm">
        
        {/* Columna: Sobre Nosotros */}
        <div className="space-y-6">
          <h3 className="text-emerald-600 font-black uppercase tracking-widest text-[11px]">Sobre Nosotros</h3>
          <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed font-medium">
            SystePro es la plataforma líder en automatización para PYMES en Colombia. 
            Transformamos la gestión administrativa en una ventaja competitiva mediante tecnología cloud de alto impacto.
          </p>
        </div>

        {/* Columna: Empleados */}
        <div className="space-y-6">
          <h3 className="text-emerald-600 font-black uppercase tracking-widest text-[11px]">Empleados</h3>
          <ul className="space-y-3 font-bold text-zinc-800 dark:text-zinc-200">
            <li><Link href="/portal-empleado" className="hover:text-emerald-500 transition-colors">Portal de Colaborador</Link></li>
            <li><Link href="/vacantes" className="hover:text-emerald-500 transition-colors">Carreras y Vacantes</Link></li>
            <li><Link href="/etica" className="hover:text-emerald-500 transition-colors">Código de Ética</Link></li>
          </ul>
        </div>

        {/* Columna: Clientes */}
        <div className="space-y-6">
          <h3 className="text-emerald-600 font-black uppercase tracking-widest text-[11px]">Clientes</h3>
          <ul className="space-y-3 font-bold text-zinc-800 dark:text-zinc-200">
            <li><Link href="/ayuda" className="hover:text-emerald-500 transition-colors">Centro de Soporte</Link></li>
            <li><Link href="/casos-exito" className="hover:text-emerald-500 transition-colors">Casos de Éxito</Link></li>
            <li><Link href="/alianzas" className="hover:text-emerald-500 transition-colors">Alianzas Contables</Link></li>
          </ul>
        </div>

        {/* Columna: Políticas */}
        <div className="space-y-6">
          <h3 className="text-emerald-600 font-black uppercase tracking-widest text-[11px]">Políticas</h3>
          <ul className="space-y-3 font-bold text-zinc-800 dark:text-zinc-200">
            <li><Link href="/privacidad" className="hover:text-emerald-500 transition-colors">Privacidad de Datos</Link></li>
            <li><Link href="/terminos" className="hover:text-emerald-500 transition-colors">Términos de Servicio</Link></li>
            <li><Link href="/cookies" className="hover:text-emerald-500 transition-colors">Uso de Cookies</Link></li>
          </ul>
        </div>

      </div>

      {/* Barra Inferior Legal */}
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-zinc-100 dark:border-zinc-900 flex flex-col md:row justify-between items-center gap-6">
        <div className="relative w-32 h-8 grayscale opacity-40">
          <Image src="/logo112.jpg" alt="SystePro Logo Footer" fill className="object-contain" />
        </div>
        <div className="flex flex-col items-center md:items-end gap-1">
          <p className="text-[10px] font-mono text-zinc-400 tracking-tighter italic">
            © 2026 SYSTEPRO S.A.S • TODOS LOS DERECHOS RESERVADOS
          </p>
          <p className="text-[9px] font-bold text-zinc-300 dark:text-zinc-700 uppercase tracking-widest">
            DIAN Authorized Software Provider
          </p>
        </div>
      </div>
    </footer>
  );
}