'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Send, Bot, User, Activity, Sparkles, 
  RefreshCw, Phone, Calendar, ShieldCheck, 
  AlertTriangle, HeartPulse, Loader2 
} from 'lucide-react';
import { getCalApi } from "@calcom/embed-react";

import MedicalAlert from '../ui/medical-alert';
import RecoveryActions from '../ui/recovery-actions';
import ConsentForm from '../../../components/compliance/ConsentForm';

interface ModernChatProps {
  patientId?: string;
}

interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export default function ModernChat({ patientId = 'DEMO-PATIENT' }: ModernChatProps) {
  const [hasConsent, setHasConsent] = useState<boolean>(false);
  const [isCalReady, setIsCalReady] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // 1. Inicialización de Cal.com (una sola vez)
  useEffect(() => {
    let isMounted = true;
    
    const initCal = async () => {
      try {
        const cal = await getCalApi();
        if (isMounted) {
          cal("ui", {
            theme: "light",
            styles: { branding: { brandColor: "#2563eb" } },
            hideEventTypeDetails: false,
            layout: "month_view"
          });
          setIsCalReady(true);
        }
      } catch (err) {
        console.error('Cal.com init failed:', err);
      }
    };
    
    initCal();
    return () => { isMounted = false; };
  }, []);

  // 2. Verificación de Consentimiento
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const consent = localStorage.getItem('helena_medical_consent');
    setHasConsent(consent === 'true');
  }, []);

  // 3. Auto-scroll a mensajes nuevos
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, hasConsent]);

  const handleConsentComplete = useCallback(() => {
    localStorage.setItem('helena_medical_consent', 'true');
    setHasConsent(true);
  }, []);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue.trim()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/medical-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMessage],
          patientId
        })
      });

      if (!response.ok) throw new Error('Error en la respuesta');

      const data = await response.json();
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.content || 'Lo siento, no pude procesar tu solicitud.'
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (err) {
      setError('No se pudo conectar con el motor de IA.');
      console.error('Chat Error:', err);
    } finally {
      setIsLoading(false);
    }
  }, [inputValue, messages, patientId]);

  const handleReload = useCallback(() => {
    setError(null);
    if (messages.length > 0) {
      const lastUserMessage = [...messages].reverse().find(m => m.role === 'user');
      if (lastUserMessage) {
        setInputValue(lastUserMessage.content);
      }
    }
  }, [messages]);

  // 5. Analizador de Contexto para Acciones Proactivas
  const getContextualActions = useCallback((content: string) => {
    const text = content.toLowerCase();
    
    // A. DETECCIÓN DE AGENDAMIENTO
    const schedulingKeywords = ['agendar', 'cita', 'disponibilidad', 'consultorio', 'reservar', 'programar'];
    if (schedulingKeywords.some(keyword => text.includes(keyword))) {
      return (
        <motion.div 
          initial={{ opacity: 0, y: 10 }} 
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 p-4 bg-blue-50 border border-blue-100 rounded-2xl"
        >
          <div className="flex items-center gap-2 mb-3">
            <Calendar size={16} className="text-blue-600" />
            <span className="text-xs font-bold text-blue-800 uppercase tracking-wider">
              Asistente de Agendamiento
            </span>
          </div>
          <button 
            data-cal-link="visionary-ai/consulta-especializada"
            className="w-full py-3 bg-blue-600 text-white rounded-xl text-sm font-bold shadow-md hover:bg-blue-700 transition-all active:scale-[0.98] disabled:opacity-50"
            disabled={!isCalReady}
          >
            {isCalReady ? 'Ver Horarios Disponibles' : 'Cargando calendario...'}
          </button>
          <p className="text-[10px] text-blue-600/70 mt-2 text-center">
            Sincronización directa con Cal.com
          </p>
        </motion.div>
      );
    }
    
    // B. DETECCIÓN DE URGENCIA
    const urgencyKeywords = ['urgente', 'emergencia', 'dolor fuerte', 'dolor intenso', 'sangrado', 'desmayo', 'infarto'];
    if (urgencyKeywords.some(keyword => text.includes(keyword))) {
      return (
        <motion.div 
          initial={{ opacity: 0, y: 10 }} 
          animate={{ opacity: 1, y: 0 }}
          className="mt-3"
        >
          <MedicalAlert
            type="warning"
            title="Protocolo de Prioridad Detectado"
            description="Basado en el análisis de síntomas, Helena sugiere atención inmediata."
            actions={
              <RecoveryActions 
                actions={[
                  { 
                    label: 'Llamar a Emergencias', 
                    variant: 'primary', 
                    icon: <Phone size={16} />, 
                    onClick: () => window.open('tel:911')
                  },
                  { 
                    label: 'Contactar Clínica', 
                    variant: 'secondary', 
                    icon: <Activity size={16} />,
                    onClick: () => window.open('tel:+525616737467')
                  }
                ]} 
              />
            }
          />
        </motion.div>
      );
    }
    
    return null;
  }, [isCalReady]);

  if (!hasConsent) {
    return <ConsentForm onAccept={handleConsentComplete} />;
  }

  return (
    <div className="flex flex-col h-[600px] md:h-[700px] w-full max-w-3xl mx-auto bg-white rounded-3xl shadow-2xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
      
      {/* Header */}
      <div className="px-6 py-4 border-b border-slate-100 bg-white flex justify-between items-center shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
            <Activity className="text-white w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              Helena AI 
              <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-[10px] rounded-full uppercase font-black tracking-wider">
                PRO
              </span>
            </h2>
            <div className="flex items-center gap-1.5 text-[10px] text-emerald-600 font-semibold uppercase tracking-wider">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Dr7 Inference Active
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-2 text-slate-400">
          <div className="relative group">
            <ShieldCheck size={18} className="text-blue-500 cursor-help" />
            <div className="absolute bottom-full right-0 mb-2 hidden group-hover:block w-max px-2 py-1 bg-slate-800 text-white text-xs rounded">
              HIPAA Compliant
            </div>
          </div>
          <div className="relative group">
            <HeartPulse size={18} className="text-rose-400 cursor-help" />
            <div className="absolute bottom-full right-0 mb-2 hidden group-hover:block w-max px-2 py-1 bg-slate-800 text-white text-xs rounded">
              Vital Signs Monitoring
            </div>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/30">
        <AnimatePresence mode="popLayout">
          {messages.length === 0 && !error && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} 
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center h-full text-center py-12"
            >
              <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-4 text-blue-500 shadow-sm">
                <Sparkles className="w-8 h-8" />
              </div>
              <h3 className="text-slate-800 font-bold text-lg mb-2">
                Consulta Médica Inteligente
              </h3>
              <p className="text-slate-500 text-sm max-w-xs leading-relaxed">
                Describe síntomas o preguntas médicas. Helena analizará y sugerirá el mejor curso de acción.
              </p>
              <div className="flex gap-2 mt-6">
                <span className="px-3 py-1 bg-white border border-slate-200 rounded-full text-[10px] text-slate-500">
                  "Tengo dolor de cabeza"
                </span>
                <span className="px-3 py-1 bg-white border border-slate-200 rounded-full text-[10px] text-slate-500">
                  "Agendar cita"
                </span>
              </div>
            </motion.div>
          )}

          {error && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} 
              animate={{ opacity: 1, scale: 1 }}
              className="mb-4"
            >
              <MedicalAlert
                type="error"
                title="Error de Conexión"
                description={error}
                actions={
                  <RecoveryActions 
                    actions={[{ 
                      label: 'Reintentar', 
                      variant: 'primary', 
                      icon: <RefreshCw size={16} />, 
                      onClick: handleReload
                    }]} 
                  />
                }
              />
            </motion.div>
          )}

          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex gap-3 max-w-[85%] ${message.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                  message.role === 'user' 
                    ? 'bg-slate-200 text-slate-600' 
                    : 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                }`}>
                  {message.role === 'user' ? <User size={14} /> : <Bot size={14} />}
                </div>
                
                <div className="space-y-1">
                  <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                    message.role === 'user' 
                      ? 'bg-slate-900 text-white rounded-tr-none shadow-md' 
                      : 'bg-white border border-slate-200 text-slate-700 rounded-tl-none shadow-sm'
                  }`}>
                    {message.content}
                  </div>
                  
                  {message.role === 'assistant' && getContextualActions(message.content)}
                </div>
              </div>
            </motion.div>
          ))}

          {isLoading && (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }}
              className="flex gap-3 items-center ml-2"
            >
              <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
                <Loader2 className="w-4 h-4 text-blue-600 animate-spin" />
              </div>
              <span className="text-[11px] text-slate-400 font-medium">
                Helena está analizando...
              </span>
            </motion.div>
          )}
          
          <div ref={messagesEndRef} />
        </AnimatePresence>
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-slate-100 shrink-0">
        <form onSubmit={handleSubmit} className="relative">
          <input
            className="w-full pl-5 pr-14 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm placeholder:text-slate-400 disabled:opacity-60"
            value={inputValue}
            placeholder="Escribe tu consulta médica..."
            onChange={(e) => setInputValue(e.target.value)}
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !inputValue.trim()}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:opacity-40 disabled:hover:bg-blue-600 transition-all shadow-md hover:shadow-lg active:scale-95"
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
          </button>
        </form>
        
        <div className="flex items-center justify-center gap-2 mt-3">
          <AlertTriangle size={12} className="text-amber-500" />
          <p className="text-[10px] text-slate-400 text-center">
            Uso informativo solo. En emergencias, llama al 911.
          </p>
        </div>
      </div>
    </div>
  );
}
