"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { api } from "../../services/api";

export default function RegisterPage() {
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const user = await api.post("/auth/register", formData);
      alert(`Expediente Creado. ID: ${user.id}`);
      window.location.href = "/login";
    } catch (err: any) {
      setError(err.message || "Error al procesar solicitud");
    }
  };

  return (
    <div className="w-full min-h-screen flex items-center justify-center p-6 bg-surface">
      <div className="w-full max-w-md border border-border bg-background shadow-none p-12">
        <p className="font-sans text-xs tracking-widest text-gray-400 mb-8 uppercase text-center">Apertura de Expediente</p>
        
        {error && (
          <div className="border border-primary text-primary p-4 mb-8 font-sans text-xs uppercase tracking-widest text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleRegister} className="space-y-6">
          <div>
            <label className="block font-sans text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Nombre del Paciente</label>
            <input 
              type="text" 
              required
              className="input-field"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div>
            <label className="block font-sans text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Identificador (Email)</label>
            <input 
              type="email" 
              required
              className="input-field"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>

          <div>
            <label className="block font-sans text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Clave de Seguridad</label>
            <input 
              type="password" 
              required
              className="input-field"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            />
          </div>

          <button type="submit" className="btn-primary w-full mt-4 flex items-center justify-between group">
            Registrar Paciente
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <div className="mt-12 pt-8 border-t border-border text-center">
          <a href="/login" className="font-sans text-xs uppercase tracking-widest text-gray-500 hover:text-secondary transition-colors">
            ¿Ya posee expediente? Ingresar &rarr;
          </a>
        </div>
      </div>
    </div>
  );
}
