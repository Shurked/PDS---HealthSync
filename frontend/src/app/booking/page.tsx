"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Check, ArrowRight } from "lucide-react";
import { api } from "../../services/api";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";

function BookingContent() {
  const searchParams = useSearchParams();
  const initialDoctorId = searchParams.get("doctorId");
  
  const [step, setStep] = useState(initialDoctorId ? 2 : 1);
  const [formData, setFormData] = useState({ doctorId: initialDoctorId || "", date: "" });
  const [doctors, setDoctors] = useState<any[]>([]);

  useEffect(() => {
    api.get("/doctors")
      .then(data => setDoctors(data))
      .catch(err => console.error(err));
  }, []);

  const handleNext = () => setStep(step + 1);

  return (
    <div className="w-full h-full min-h-screen flex flex-col md:flex-row">
      {/* Dossier Steps Indicator */}
      <div className="w-full md:w-1/3 border-r border-b md:border-b-0 border-border bg-surface p-12">
        <p className="font-sans text-xs tracking-widest text-gray-400 mb-12 uppercase">Protocolo de Asignación</p>
        
        <div className="space-y-0">
          {[
            { id: 1, label: "Especialista" },
            { id: 2, label: "Asignación Temporal" },
            { id: 3, label: "Confirmación" }
          ].map((s, idx) => (
            <div key={s.id} className="relative">
              {idx !== 2 && <div className="absolute left-[11px] top-8 bottom-[-16px] w-[1px] bg-border z-0"></div>}
              <div className={`flex items-start gap-6 py-4 relative z-10 ${step === s.id ? 'opacity-100' : 'opacity-40'}`}>
                <div className={`w-6 h-6 rounded-none border flex items-center justify-center mt-1 ${step >= s.id ? 'bg-secondary text-white border-secondary' : 'bg-background border-border text-transparent'}`}>
                  {step > s.id ? <Check size={14} /> : <span className="font-sans text-[10px]">{s.id}</span>}
                </div>
                <div>
                  <h3 className="font-sans font-bold text-lg uppercase tracking-tight">{s.label}</h3>
                  {step === s.id && <p className="text-xs text-gray-500 mt-1">Requiere acción</p>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Content Area */}
      <div className="w-full md:w-2/3 p-12 bg-background">
        <motion.div
          key={step}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="max-w-2xl"
        >
          {step === 1 && (
            <div>
              <h2 className="font-sans text-3xl font-bold uppercase tracking-tighter mb-8 pb-4 border-b border-border">
                Selección de Personal
              </h2>
              <div className="flex flex-col gap-0 border-t border-l border-r border-border">
                {doctors.length === 0 ? (
                  <p className="p-6 text-gray-500">Recuperando registros...</p>
                ) : (
                  doctors.map(doc => (
                    <div 
                      key={doc.id}
                      onClick={() => { setFormData({...formData, doctorId: doc.id.toString()}); handleNext(); }}
                      className="p-6 border-b border-border bg-surface cursor-pointer hover:bg-secondary hover:text-white transition-colors group flex justify-between items-center"
                    >
                      <div>
                        <p className="font-sans font-bold text-xl uppercase">{doc.name}</p>
                        <p className="text-sm font-body opacity-60 mt-1">{doc.specialty}</p>
                      </div>
                      <ArrowRight size={20} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="font-sans text-3xl font-bold uppercase tracking-tighter mb-8 pb-4 border-b border-border">
                Asignación Temporal
              </h2>
              <div className="space-y-6">
                <label className="block font-sans text-sm font-bold uppercase tracking-widest text-gray-400">Fecha de Ingreso</label>
                <input 
                  type="date" 
                  className="input-field text-xl"
                  onChange={(e) => setFormData({...formData, date: e.target.value})}
                />
                <button 
                  onClick={handleNext}
                  className="btn-primary mt-8 w-full flex items-center justify-between"
                >
                  Proceder a Confirmación
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="pt-12">
              <div className="w-16 h-16 bg-primary text-white flex items-center justify-center mb-8">
                <Check size={32} />
              </div>
              <h2 className="font-sans text-4xl font-bold uppercase tracking-tighter mb-4">
                Expediente Abierto
              </h2>
              <p className="text-lg text-secondary mb-12">
                La solicitud ha sido procesada y registrada en el sistema. Fecha asignada: <span className="font-bold">{formData.date}</span>.
              </p>
              <button 
                onClick={() => window.location.href = '/'}
                className="btn-outline"
              >
                Retornar al Índice
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}

export default function BookingPage() {
  return (
    <Suspense fallback={<div className="p-12 font-sans uppercase">Inicializando Protocolo...</div>}>
      <BookingContent />
    </Suspense>
  );
}
