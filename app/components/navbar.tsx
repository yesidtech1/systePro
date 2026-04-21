"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  const [isProductsOpen, setIsProductsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-b border-zinc-100 dark:border-zinc-800">
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
        
        {/* Logo SystePro */}
        <Link href="/" className="flex items-center group">
          <div className="relative w-56 h-14 transition-transform duration-300 group-hover:scale-105">
            <Image 
              src="/logo112.jpg" 
              alt="SystePro Logo"
              fill
              priority
              style={{ objectFit: 'contain', objectPosition: 'left' }}
              className="dark:brightness-110 mix-blend-multiply dark:mix-blend-screen" 
            />
          </div>
        </Link>

        {/* Navegación Central */}
        <div className="hidden md:flex items-center gap-10">
          
          {/* ITEM: PRODUCTOS (CON MEGA MENÚ) */}
          <div 
            className="relative h-20 flex items-center"
            onMouseEnter={() => setIsProductsOpen(true)}
            onMouseLeave={() => setIsProductsOpen(false)}
          >
            <button className="flex items-center gap-1.5 text-sm font-bold text-zinc-900 dark:text-zinc-300 hover:text-emerald-600 transition-colors uppercase tracking-tight">
              Productos
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={`transition-transform duration-300 ${isProductsOpen ? 'rotate-180 text-emerald-500' : ''}`}><path d="m6 9 6 6 6-6"/></svg>
            </button>

            {/* PANEL DESPLEGABLE (MEGA MENÚ ACTUALIZADO) */}
            {isProductsOpen && (
              <div className="absolute top-20 -left-64 w-212.5 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 shadow-2xl rounded-3xl p-10 grid grid-cols-3 gap-10 animate-in fade-in slide-in-from-top-5 duration-300">
                
                {/* Columna 1: Productos Principales */}
                <div className="space-y-6">
                  <h3 className="text-[11px] font-black text-emerald-600 uppercase tracking-[0.2em] border-b border-emerald-500/10 pb-3">Comercial</h3>
                  <div className="space-y-5">
                    <Link href="/facturacion" className="group/item block">
                      <h4 className="text-sm font-bold text-zinc-900 dark:text-white group-hover/item:text-emerald-500 transition-colors">Facturación electrónica</h4>
                      <p className="text-xs text-zinc-500 mt-1 leading-relaxed">Factura en minutos, fácil y al día con la normativa DIAN.</p>
                    </Link>
                    <Link href="/pos" className="group/item block">
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-bold text-zinc-900 dark:text-white group-hover/item:text-emerald-500 transition-colors">Sistema POS</h4>
                        <span className="bg-emerald-100 text-emerald-700 text-[9px] px-1.5 py-0.5 rounded font-black uppercase">Nuevo</span>
                      </div>
                      <p className="text-xs text-zinc-500 mt-1 leading-relaxed">Agiliza la facturación en tu punto de venta online y offline.</p>
                    </Link>
                    <Link href="/nomina" className="group/item block">
                      <h4 className="text-sm font-bold text-zinc-900 dark:text-white group-hover/item:text-emerald-500 transition-colors">Nómina electrónica</h4>
                      <p className="text-xs text-zinc-500 mt-1 leading-relaxed">Liquida tu nómina en pasos y activa el envío a la DIAN.</p>
                    </Link>
                  </div>
                </div>

                {/* Columna 2: Funcionalidades Administrativas */}
                <div className="space-y-6">
                  <h3 className="text-[11px] font-black text-emerald-600 uppercase tracking-[0.2em] border-b border-emerald-500/10 pb-3">Administración</h3>
                  <div className="space-y-5">
                    <Link href="/inventario" className="group/item block">
                      <h4 className="text-sm font-bold text-zinc-900 dark:text-white group-hover/item:text-emerald-500 transition-colors">Inventario</h4>
                      <p className="text-xs text-zinc-500 mt-1 leading-relaxed">Conoce el costo promedio de tu inventario y existencias.</p>
                    </Link>
                    <Link href="/gastos" className="group/item block">
                      <h4 className="text-sm font-bold text-zinc-900 dark:text-white group-hover/item:text-emerald-500 transition-colors">Compras y gastos</h4>
                      <p className="text-xs text-zinc-500 mt-1 leading-relaxed">Registra comprobantes con una foto y actualiza tu stock.</p>
                    </Link>
                    <Link href="/contabilidad" className="group/item block">
                      <h4 className="text-sm font-bold text-zinc-900 dark:text-white group-hover/item:text-emerald-500 transition-colors">Contabilidad</h4>
                      <p className="text-xs text-zinc-500 mt-1 leading-relaxed">Lleva tu contabilidad al día desde cualquier lugar seguro.</p>
                    </Link>
                  </div>
                </div>

                {/* Columna 3: Finanzas y Recaudos */}
                <div className="space-y-6">
                  <h3 className="text-[11px] font-black text-emerald-600 uppercase tracking-[0.2em] border-b border-emerald-500/10 pb-3">Finanzas</h3>
                  <div className="space-y-5">
                    <Link href="/cobranza" className="group/item block">
                      <h4 className="text-sm font-bold text-zinc-900 dark:text-white group-hover/item:text-emerald-500 transition-colors">Gestión de cobranza</h4>
                      <p className="text-xs text-zinc-500 mt-1 leading-relaxed">Envía recordatorios automáticos y recibe pagos en línea.</p>
                    </Link>
                    <Link href="/pay" className="group/item block">
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-bold text-zinc-900 dark:text-white group-hover/item:text-emerald-500 transition-colors">SystePro Pay</h4>
                        <span className="bg-emerald-100 text-emerald-700 text-[9px] px-1.5 py-0.5 rounded font-black uppercase">Nuevo</span>
                      </div>
                      <p className="text-xs text-zinc-500 mt-1 leading-relaxed">La nueva forma de recaudar directamente en tu software.</p>
                    </Link>
                    <Link href="/reportes" className="group/item block">
                      <h4 className="text-sm font-bold text-zinc-900 dark:text-white group-hover/item:text-emerald-500 transition-colors">Reportes Inteligentes</h4>
                      <p className="text-xs text-zinc-500 mt-1 leading-relaxed">Toma decisiones basadas en datos reales de tu negocio.</p>
                    </Link>
                  </div>
                </div>

              </div>
            )}
          </div>

          <Link href="/planes" className="text-sm font-bold text-zinc-900 dark:text-zinc-300 hover:text-emerald-600 transition-colors uppercase tracking-tight">
            Planes
          </Link>
          <Link href="/comunicate" className="text-sm font-bold text-zinc-900 dark:text-zinc-300 hover:text-emerald-600 transition-colors uppercase tracking-tight">
            Comunícate
          </Link>
        </div>

        {/* Botón Login */}
        <Link 
          href="/login" 
          className="bg-emerald-500 hover:bg-zinc-950 text-zinc-950 hover:text-emerald-500 px-8 py-2.5 rounded-full text-sm font-black transition-all shadow-lg shadow-emerald-500/20 border border-emerald-400/20 active:scale-95"
        >
          LOGIN
        </Link>

      </div>
    </nav>
  );
}