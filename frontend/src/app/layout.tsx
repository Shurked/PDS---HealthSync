import type { Metadata } from "next";
import { Space_Grotesk, DM_Sans } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { Activity } from "lucide-react";

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-sans" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "HealthSync - Expediente Clínico",
  description: "Portal de precisión médica y telemedicina.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${spaceGrotesk.variable} ${dmSans.variable} font-body bg-background text-secondary min-h-screen flex`}>
        
        {/* Dossier Left Index (Sidebar) */}
        <aside className="w-1/4 min-w-[280px] fixed h-screen border-r border-border bg-surface flex flex-col p-8 z-50">
          <div className="mb-16">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 border border-secondary flex items-center justify-center group-hover:bg-secondary group-hover:text-white transition-colors">
                <Activity size={24} />
              </div>
              <div className="flex flex-col">
                <span className="font-sans font-bold text-xl uppercase tracking-tighter leading-none">Health</span>
                <span className="font-sans font-bold text-primary text-xl uppercase tracking-tighter leading-none">Sync</span>
              </div>
            </Link>
          </div>

          <nav className="flex flex-col gap-6 flex-grow font-sans text-sm uppercase tracking-widest font-bold">
            <span className="text-gray-400 text-xs tracking-[0.2em] mb-2 border-b border-border pb-2">Índice Operativo</span>
            <Link href="/specialties" className="hover:text-primary transition-colors flex justify-between group">
              Especialidades <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
            </Link>
            <Link href="/doctors" className="hover:text-primary transition-colors flex justify-between group">
              Directorio Médico <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
            </Link>
            <Link href="/telemedicine" className="hover:text-primary transition-colors flex justify-between group">
              Telemedicina <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
            </Link>
          </nav>

          <div className="mt-auto flex flex-col gap-4 border-t border-border pt-8">
            <Link href="/login" className="btn-outline text-center w-full">
              Ingresar
            </Link>
            <Link href="/register" className="btn-primary text-center w-full">
              Registrar Paciente
            </Link>
          </div>
        </aside>

        {/* Right Content Area */}
        <main className="ml-[25%] w-[75%] min-h-screen">
          {children}
        </main>
        
      </body>
    </html>
  );
}
