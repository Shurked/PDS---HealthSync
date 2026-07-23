"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function SpecialtiesPage() {
  const specialties = [
    { id: "01", name: "Cardiología", desc: "Monitoreo y análisis del sistema cardiovascular." },
    { id: "02", name: "Neurología", desc: "Diagnóstico y tratamiento de la red nerviosa central." },
    { id: "03", name: "Traumatología", desc: "Reconstrucción y mantenimiento del sistema óseo." },
    { id: "04", name: "Oftalmología", desc: "Cirugía láser y corrección de la visión de alta precisión." },
  ];

  return (
    <div className="w-full min-h-screen p-12">
      <div className="mb-16 border-b border-border pb-8">
        <p className="font-sans text-xs tracking-widest text-gray-400 mb-4 uppercase">Divisiones Clínicas</p>
        <h1 className="text-5xl lg:text-7xl font-sans font-bold text-secondary uppercase tracking-tighter">
          Especialidades
        </h1>
      </div>

      <div className="flex flex-col border-t border-border">
        {specialties.map((spec, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="border-b border-border p-8 bg-surface hover:bg-secondary hover:text-white transition-colors group flex flex-col md:flex-row md:items-center justify-between"
          >
            <div className="flex flex-col md:flex-row md:items-center gap-8 w-full max-w-3xl">
              <span className="font-sans text-xl font-bold opacity-30 group-hover:opacity-100 transition-opacity">
                {spec.id}
              </span>
              <div>
                <h3 className="font-sans font-bold text-4xl uppercase tracking-tighter mb-2">{spec.name}</h3>
                <p className="font-body opacity-80 text-lg">{spec.desc}</p>
              </div>
            </div>
            
            <div className="mt-8 md:mt-0 flex-shrink-0">
              <a href={`/doctors?specialty=${encodeURIComponent(spec.name)}`} className="w-12 h-12 rounded-full border border-current flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-colors">
                <ArrowUpRight size={20} />
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
