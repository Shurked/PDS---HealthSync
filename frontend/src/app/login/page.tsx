"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { api } from "../../services/api";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const user = await api.post("/auth/login", { email, password });
      alert(`Acceso Autorizado. Operador: ${user.name}`);
      window.location.href = "/";
    } catch (err: any) {
      setError(err.message || "Acceso Denegado");
    }
  };

  return (
    <div className="w-full min-h-screen flex items-center justify-center p-6 bg-surface">
      <div className="w-full max-w-md border border-border bg-background shadow-none p-12">
        <p className="font-sans text-xs tracking-widest text-gray-400 mb-8 uppercase text-center">Autenticación Requerida</p>
        
        {error && (
          <div className="border border-primary text-primary p-4 mb-8 font-sans text-xs uppercase tracking-widest text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block font-sans text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Identificador</label>
            <input 
              type="email" 
              required
              className="input-field"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="block font-sans text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Clave de Acceso</label>
            <input 
              type="password" 
              required
              className="input-field"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="btn-primary w-full mt-4 flex items-center justify-between group">
            Ingresar al Sistema
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <div className="mt-12 pt-8 border-t border-border text-center">
          <a href="/register" className="font-sans text-xs uppercase tracking-widest text-gray-500 hover:text-secondary transition-colors">
            Solicitar Nuevo Expediente &rarr;
          </a>
        </div>
      </div>
    </div>
  );
}
