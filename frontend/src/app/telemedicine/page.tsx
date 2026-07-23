"use client";

import { motion } from "framer-motion";
import { ArrowRight, Video } from "lucide-react";

export default function TelemedicinePage() {
  return (
    <div className="w-full min-h-screen flex flex-col xl:flex-row">
      <div className="w-full xl:w-1/2 p-12 flex flex-col justify-center border-r border-border">
        <p className="font-sans text-xs tracking-widest text-primary mb-8 uppercase font-bold flex items-center gap-3">
          <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
          Conexión Segura
        </p>
        <h1 className="text-5xl lg:text-7xl font-sans font-bold text-secondary uppercase tracking-tighter mb-8">
          Consulta <br /> Remota.
        </h1>
        <p className="font-body text-xl opacity-80 mb-12 max-w-lg leading-relaxed">
          Diagnósticos precisos en tiempo real mediante transmisión de video encriptado de extremo a extremo.
        </p>
        
        <div className="flex gap-4">
          <a href="/booking" className="btn-primary">
            Iniciar Transmisión
          </a>
          <a href="/specialties" className="btn-outline">
            Ver Protocolos
          </a>
        </div>
      </div>

      <div className="w-full xl:w-1/2 bg-secondary p-12 flex items-center justify-center relative overflow-hidden">
        {/* Technical Grid Overlay */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-lg aspect-video bg-black border border-white/20 relative flex flex-col justify-between p-6 shadow-2xl"
        >
          <div className="flex justify-between items-center text-white font-sans text-xs uppercase tracking-widest">
            <span className="flex items-center gap-2"><span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span> REC</span>
            <span>CH-01 // MENDOZA</span>
          </div>
          
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <Video size={48} className="text-white/20" />
          </div>

          <div className="flex justify-between items-end text-white font-sans text-xs uppercase tracking-widest border-t border-white/20 pt-4 mt-auto z-10">
            <span>Señal Estable</span>
            <span className="font-bold text-primary">AES-256</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
