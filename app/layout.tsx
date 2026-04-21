import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Fuente moderna y profesional
import "./globals.css";
import Navbar from "./components/navbar";
import Footer from "./components/footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SystePro - Gestión Empresarial Inteligente",
  description: "Software de facturación, POS y nómina electrónica en la nube.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={`${inter.className} bg-white dark:bg-zinc-950 antialiased flex flex-col min-h-screen`}>
        
        {/* Navegación superior persistente */}
        <Navbar />

        {/* El contenido principal usa flex-grow para empujar el footer 
            hacia abajo si la página tiene poco contenido.
        */}
        <main className="grow">
          {children}
        </main>

        {/* Pie de página corporativo persistente */}
        <Footer />
        
      </body>
    </html>
  );
}