"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { api } from "../../services/api";

function DoctorsContent() {
  const [doctors, setDoctors] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const searchParams = useSearchParams();
  const specialtyFilter = searchParams.get("specialty");

  useEffect(() => {
    api.get("/doctors")
      .then(data => setDoctors(data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const filteredDoctors = specialtyFilter 
    ? doctors.filter(doc => doc.specialty.toLowerCase() === specialtyFilter.toLowerCase())
    : doctors;

  return (
    <div className="w-full min-h-screen p-12">
      <div className="mb-16 border-b border-border pb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="font-sans text-xs tracking-widest text-gray-400 mb-4 uppercase">Directorio Activo</p>
          <h1 className="text-5xl lg:text-7xl font-sans font-bold text-secondary uppercase tracking-tighter">
            Personal Médico
          </h1>
        </div>
        {specialtyFilter && (
          <div className="bg-secondary text-white px-4 py-2 text-xs uppercase tracking-widest font-sans font-bold">
            Filtro: {specialtyFilter}
            <a href="/doctors" className="ml-4 text-primary hover:text-white transition-colors">✕</a>
          </div>
        )}
      </div>

      {loading ? (
        <div className="font-sans text-xl uppercase animate-pulse">Cargando registros...</div>
      ) : filteredDoctors.length === 0 ? (
        <div className="font-sans text-xl text-gray-500 uppercase mt-8">
          No se encontraron especialistas para la división solicitada.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border-t border-l border-border">
          {filteredDoctors.map((doc, idx) => (
            <motion.div
              key={doc.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: idx * 0.05 }}
              className="border-b border-r border-border p-8 bg-surface hover:bg-secondary hover:text-white transition-colors group flex flex-col justify-between min-h-[250px]"
            >
              <div>
                <p className="font-sans text-xs tracking-widest opacity-50 mb-4 uppercase">ID: {doc.id.toString().padStart(4, '0')}</p>
                <h3 className="font-sans font-bold text-3xl uppercase tracking-tighter mb-2">{doc.name}</h3>
                <p className="font-body opacity-80">{doc.specialty}</p>
              </div>
              
              <div className="mt-8">
                <a 
                  href={`/booking?doctorId=${doc.id}`}
                  className="inline-flex items-center gap-2 font-sans text-sm font-bold uppercase tracking-widest group-hover:text-primary transition-colors"
                >
                  Asignar Cita <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function DoctorsPage() {
  return (
    <Suspense fallback={<div className="p-12 font-sans uppercase">Inicializando Directorio...</div>}>
      <DoctorsContent />
    </Suspense>
  );
}
