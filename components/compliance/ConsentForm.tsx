'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldCheck, 
  Lock, 
  FileText, 
  ChevronRight, 
  CheckCircle2,
  AlertCircle,
  Activity
} from 'lucide-react';

interface ConsentFormProps {
  onAccept: () => void;
}

export default function ConsentForm({ onAccept }: ConsentFormProps) {
  const [accepted, setAccepted] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  const handleAccept = () => {
    if (accepted) {
      onAccept();
    }
  };

  return (
    <div className="flex flex-col h-[600px] md:h-[700px] w-full max-w-3xl mx-auto bg-white rounded-3xl shadow-2xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
      
      {/* Header */}
      <div className="px-6 py-4 border-b border-slate-100 bg-gradient-to-r from-blue-50 to-indigo-50 flex items-center gap-3">
        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
          <ShieldCheck className="text-white w-5 h-5" />
        </div>
        <div>
          <h2 className="text-sm font-bold text-slate-900">Consentimiento Informado</h2>
          <p className="text-[10px] text-slate-500 uppercase tracking-wider">Helena AI Medical Suite</p>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        
        {/* Alerta Principal */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex gap-3"
        >
          <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <h3 className="text-sm font-bold text-amber-800 mb-1">Uso Clínico Limitado</h3>
            <p className="text-xs text-amber-700 leading-relaxed">
              Helena AI es una herramienta de asistencia, no reemplaza el juicio médico profesional. 
              En caso de emergencia, contacte servicios de emergencia inmediatamente.
            </p>
          </div>
        </motion.div>

        {/* Resumen */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-4"
        >
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Activity className="w-5 h-5 text-blue-600" />
            Antes de comenzar
          </h3>
          
          <p className="text-sm text-slate-600 leading-relaxed">
            Para utilizar Helena AI, necesitamos su consentimiento para procesar información 
            médica de manera segura y encriptada. Esta conversación será privada y protegida.
          </p>

          {/* Puntos Clave */}
          <div className="grid gap-3">
            {[
              { icon: Lock, text: 'Encriptación de grado militar (AES-256)' },
              { icon: ShieldCheck, text: 'Cumplimiento HIPAA y GDPR' },
              { icon: FileText, text: 'Historial de conversación privado' },
              { icon: Activity, text: 'Análisis asistido por IA (Llama/Groq)' }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + (idx * 0.05) }}
                className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100"
              >
                <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm">
                  <item.icon className="w-4 h-4 text-blue-600" />
                </div>
                <span className="text-sm font-medium text-slate-700">{item.text}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Detalles Expandibles */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="border border-slate-200 rounded-2xl overflow-hidden"
        >
          <button 
            onClick={() => setShowDetails(!showDetails)}
            className="w-full px-4 py-3 flex items-center justify-between bg-slate-50 hover:bg-slate-100 transition-colors"
          >
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Términos Legales Completos
            </span>
            <ChevronRight 
              className={`w-4 h-4 text-slate-400 transition-transform ${showDetails ? 'rotate-90' : ''}`} 
            />
          </button>
          
          {showDetails && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="p-4 bg-white space-y-3 text-xs text-slate-600 leading-relaxed"
            >
              <p>
                <strong>1. Privacidad de Datos:</strong> Los datos de salud son información sensible protegida 
                bajo HIPAA (EE.UU.) y GDPR (UE). Implementamos encriptación end-to-end y no compartimos 
                información con terceros sin consentimiento explícito.
              </p>
              <p>
                <strong>2. Limitación de Responsabilidad:</strong> Helena AI proporciona información 
                general y no constituye diagnóstico médico, tratamiento o consejo médico profesional. 
                Siempre consulte a un profesional de la salud calificado.
              </p>
              <p>
                <strong>3. Retención de Datos:</strong> Las conversaciones se almacenan temporalmente 
                para mejorar la experiencia del usuario y pueden ser eliminadas bajo solicitud.
              </p>
              <p>
                <strong>4. Tecnología:</strong> Utilizamos modelos de lenguaje de Groq (Llama) para 
                procesamiento de lenguaje natural. Los datos se procesan en infraestructura segura.
              </p>
            </motion.div>
          )}
        </motion.div>

        {/* Checkbox de Aceptación */}
        <motion.label 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className={`flex items-start gap-3 p-4 rounded-2xl border-2 cursor-pointer transition-all ${
            accepted 
              ? 'border-blue-500 bg-blue-50/50' 
              : 'border-slate-200 hover:border-slate-300 bg-white'
          }`}
        >
          <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
            accepted ? 'border-blue-600 bg-blue-600' : 'border-slate-300'
          }`}>
            {accepted && <CheckCircle2 className="w-4 h-4 text-white" />}
          </div>
          <input 
            type="checkbox" 
            checked={accepted}
            onChange={(e) => setAccepted(e.target.checked)}
            className="sr-only"
          />
          <div className="text-sm">
            <span className={`font-semibold ${accepted ? 'text-blue-900' : 'text-slate-700'}`}>
              Acepto los términos de uso
            </span>
            <p className="text-slate-500 text-xs mt-1 leading-relaxed">
              Confirmo que he leído y comprendido que esta es una herramienta de asistencia médica 
              y no sustituye la consulta con un profesional de la salud.
            </p>
          </div>
        </motion.label>
      </div>

      {/* Footer / Action */}
      <div className="p-6 border-t border-slate-100 bg-white">
        <button
          onClick={handleAccept}
          disabled={!accepted}
          className={`w-full py-4 rounded-2xl font-bold text-sm uppercase tracking-wider transition-all ${
            accepted
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25 hover:bg-blue-700 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0'
              : 'bg-slate-100 text-slate-400 cursor-not-allowed'
          }`}
        >
          {accepted ? 'Comenzar Consulta' : 'Acepte los términos para continuar'}
        </button>
        
        <p className="text-[10px] text-slate-400 text-center mt-4">
          Visionary AI Labs © 2026 • HIPAA Compliant • GDPR Ready
        </p>
      </div>
    </div>
  );
}
