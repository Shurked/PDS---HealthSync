"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";

export default function HomePage() {
  // Simple interactive biological pulse that shifts based on mouse position
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="w-full h-full min-h-screen flex flex-col">
      {/* Hero Header Section (Massive Typography) */}
      <section className="border-b border-border p-12 flex-grow flex flex-col justify-center relative overflow-hidden">
        {/* Background Biological Pulse Signature */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-5 transition-transform duration-1000 ease-out"
          style={{ transform: `translate(${(mousePos.x - 50) * -0.5}px, ${(mousePos.y - 50) * -0.5}px)` }}
        >
          <svg viewBox="0 0 1000 500" className="w-full h-full preserve-3d">
            <path 
              d="M 0 250 L 300 250 L 350 100 L 400 400 L 450 200 L 500 300 L 550 250 L 1000 250" 
              fill="none" 
              stroke="#0D1317" 
              strokeWidth="2" 
              strokeLinejoin="miter" 
            />
          </svg>
        </div>

        <div className="relative z-10 max-w-4xl">
          <p className="font-sans text-xs tracking-[0.2em] uppercase text-primary font-bold mb-6 flex items-center gap-4">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
            Sistema en Línea
          </p>
          <h1 className="text-6xl lg:text-8xl font-sans font-bold text-secondary uppercase tracking-tighter leading-[0.9]">
            Precisión <br/> <span className="text-gray-300">Orgánica.</span>
          </h1>
          <p className="mt-8 text-xl font-body text-secondary max-w-xl leading-relaxed">
            Tu expediente clínico, tu agenda médica y tus diagnósticos, manejados con la misma exactitud que un bisturí.
          </p>
          
          <div className="mt-12 flex gap-6">
            <Link href="/booking" className="btn-primary flex items-center gap-3 group">
              Agendar Procedimiento
              <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Grid Stats / Info Footer */}
      <section className="grid grid-cols-1 md:grid-cols-3 bg-surface">
        <div className="p-8 border-r border-b md:border-b-0 border-border">
          <p className="font-sans text-xs tracking-widest text-gray-400 mb-2 uppercase">Doctores Disponibles</p>
          <p className="font-sans text-4xl font-bold">142</p>
        </div>
        <div className="p-8 border-r border-b md:border-b-0 border-border">
          <p className="font-sans text-xs tracking-widest text-gray-400 mb-2 uppercase">Tiempo Promedio</p>
          <p className="font-sans text-4xl font-bold">{'<'} 5 min</p>
        </div>
        <div className="p-8 border-border">
          <p className="font-sans text-xs tracking-widest text-gray-400 mb-2 uppercase">Cifrado de Datos</p>
          <p className="font-sans text-4xl font-bold text-primary">AES-256</p>
        </div>
      </section>
    </div>
  );
}
