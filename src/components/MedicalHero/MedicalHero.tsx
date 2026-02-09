'use client';

import { Activity, ShieldCheck, Zap } from 'lucide-react';

export default function MedicalHero() {
  return (
    <div className="max-w-6xl mx-auto px-4 pt-8 pb-20">
      {/* Header */}
      <nav className="w-full border-b border-slate-200 bg-white/90 backdrop-blur-xl sticky top-0 z-50 mb-12">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
              <Activity className="text-white w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-black text-slate-900 tracking-tight text-lg leading-none">
                HELENA<span className="text-blue-600">AI</span>
              </span>
              <span className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">
                Medical Suite
              </span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-blue-50 border border-blue-100 rounded-full">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
              <span className="text-[11px] font-bold text-blue-700 uppercase tracking-wider">
                Dr7 Inference Active
              </span>
            </div>
            <ShieldCheck className="text-slate-400 w-5 h-5 hover:text-blue-600 transition-colors" />
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="text-center mb-12 space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-full shadow-sm mb-4">
          <Zap className="w-4 h-4 text-amber-500" />
          <span className="text-xs font-semibold text-slate-600">
            Ecosistema Médico Integral
          </span>
        </div>
        
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900">
          Tecnología Médica <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
            Sin Límites
          </span>
        </h1>
        
        <p className="text-slate-500 text-lg max-w-2xl mx-auto leading-relaxed">
          Desde agendamiento básico hasta inteligencia artificial de diagnóstico avanzada. 
          Todo en una plataforma unificada.
        </p>
      </div>
    </div>
  );
}
