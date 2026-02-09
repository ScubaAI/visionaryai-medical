'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertTriangle, CheckCircle, XCircle, 
  Zap, Shield, Database, Cpu, Clock,
  BarChart3, ChevronRight, Sparkles, 
  Target, ShieldCheck, Activity, 
  TrendingUp, Server, Lock
} from 'lucide-react';

export default function TechComparison() {
  const [activeView, setActiveView] = useState<'overview' | 'metrics'>('overview');

  const comparisonData = [
    {
      id: 'performance',
      title: 'Velocidad y Rendimiento',
      icon: Zap,
      wordpress: {
        value: 'Lento e inconsistente',
        status: 'poor',
        points: [
          'Servidores tradicionales sobrecargados',
          'Plugins que ralentizan la carga',
          'Sin optimización móvil nativa',
          'Tiempos de carga > 3 segundos'
        ]
      },
      ourSolution: {
        value: 'Edge Computing',
        status: 'excellent',
        points: [
          'Despliegue global en el Edge',
          'Generación estática instantánea',
          'Optimización automática de assets',
          'TTFB < 50ms'
        ],
        badge: '81% más rápido'
      }
    },
    {
      id: 'security',
      title: 'Seguridad Médica',
      icon: ShieldCheck,
      wordpress: {
        value: 'Vulnerable',
        status: 'poor',
        points: [
          'Actualizaciones manuales constantes',
          'Plugins de terceros no verificados',
          'Sin encriptación end-to-end',
          'Riesgo de brechas de datos'
        ]
      },
      ourSolution: {
        value: 'Enterprise Grade',
        status: 'excellent',
        points: [
          'Encriptación AES-256',
          'Arquitectura Zero-Trust',
          'Cumplimiento HIPAA/GDPR nativo',
          'Infraestructura inmutable'
        ],
        badge: 'Nivel bancario'
      }
    },
    {
      id: 'intelligence',
      title: 'Inteligencia Artificial',
      icon: Activity,
      wordpress: {
        value: 'No disponible',
        status: 'poor',
        points: [
          'Formularios estáticos',
          'Sin procesamiento de lenguaje',
          'Búsqueda básica por keywords',
          'Datos aislados sin análisis'
        ]
      },
      ourSolution: {
        value: 'Dr7 AI Engine',
        status: 'excellent',
        points: [
          'Asistente médico conversacional',
          'Triage predictivo integrado',
          'Análisis semántico avanzado',
          'Integración Groq/Llama nativa'
        ],
        badge: 'IA médica proactiva'
      }
    }
  ];

  const technicalMetrics = [
    { label: 'Tiempo de Carga (LCP)', wp: '4.8s', us: '0.9s', improvement: '81% más rápido' },
    { label: 'Seguridad (OWASP)', wp: 'B-', us: 'A+', improvement: 'Enterprise' },
    { label: 'Respuesta IA', wp: 'N/A', us: '<100ms', improvement: 'Tiempo real' },
    { label: 'Uptime Garantizado', wp: '99%', us: '99.99%', improvement: 'Alta disponibilidad' }
  ];

  return (
    <section className="py-20 md:py-32 px-6 bg-slate-50">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-full shadow-sm mb-6"
          >
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider">
              Tecnología de Vanguardia
            </span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-4"
          >
            Ingeniería de{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
              Precisión Médica
            </span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-slate-600 max-w-2xl mx-auto"
          >
            WordPress es para blogs. Nuestra plataforma está diseñada para la 
            <span className="font-semibold text-slate-900"> excelencia clínica</span>.
          </motion.p>
        </div>

        {/* View Switcher */}
        <div className="flex justify-center mb-12">
          <div className="flex bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm">
            {[
              { id: 'overview', label: 'Comparativa', icon: Target },
              { id: 'metrics', label: 'Métricas', icon: BarChart3 }
            ].map((view) => (
              <button
                key={view.id}
                onClick={() => setActiveView(view.id as typeof activeView)}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition-all ${
                  activeView === view.id 
                    ? 'bg-blue-600 text-white shadow-md' 
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <view.icon className="w-4 h-4" />
                {view.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          {activeView === 'overview' ? (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid lg:grid-cols-2 gap-6"
            >
              {/* WordPress Card */}
              <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center">
                    <Server className="w-6 h-6 text-slate-400" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-red-500 uppercase tracking-wider">Legacy</span>
                    <h3 className="text-xl font-bold text-slate-900">WordPress Tradicional</h3>
                  </div>
                </div>

                <div className="space-y-6">
                  {comparisonData.map((item) => (
                    <div key={item.id} className="group">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center shrink-0">
                          <item.icon className="w-5 h-5 text-slate-400" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-slate-700 mb-1">{item.title}</h4>
                          <div className="flex items-center gap-2 mb-2">
                            <XCircle className="w-4 h-4 text-red-400" />
                            <span className="text-sm text-slate-500">{item.wordpress.value}</span>
                          </div>
                          <ul className="space-y-1">
                            {item.wordpress.points.slice(0, 2).map((point, idx) => (
                              <li key={idx} className="text-xs text-slate-400 flex items-start gap-2">
                                <span className="w-1 h-1 bg-slate-300 rounded-full mt-1.5 shrink-0" />
                                {point}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Helena AI Card */}
              <div className="relative">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl blur opacity-10" />
                <div className="relative bg-white rounded-3xl p-8 border border-blue-100 shadow-xl">
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/20">
                        <Cpu className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">Helena AI</span>
                        <h3 className="text-xl font-bold text-slate-900">Nuestra Plataforma</h3>
                      </div>
                    </div>
                    <div className="px-3 py-1 bg-blue-50 text-blue-700 text-[10px] font-bold uppercase rounded-full border border-blue-100">
                      Dr7 Active
                    </div>
                  </div>

                  <div className="space-y-6">
                    {comparisonData.map((item) => (
                      <div key={item.id}>
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center shrink-0">
                            <item.icon className="w-5 h-5 text-blue-600" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                              <h4 className="font-semibold text-slate-900">{item.title}</h4>
                              <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                                {item.ourSolution.badge}
                              </span>
                            </div>
                            <div className="flex items-center gap-2 mb-2">
                              <CheckCircle className="w-4 h-4 text-emerald-500" />
                              <span className="text-sm font-semibold text-slate-700">{item.ourSolution.value}</span>
                            </div>
                            <ul className="space-y-1">
                              {item.ourSolution.points.slice(0, 2).map((point, idx) => (
                                <li key={idx} className="text-xs text-slate-600 flex items-start gap-2">
                                  <span className="w-1 h-1 bg-blue-400 rounded-full mt-1.5 shrink-0" />
                                  {point}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="metrics"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-white rounded-3xl p-8 md:p-12 border border-slate-200 shadow-sm"
            >
              <div className="grid md:grid-cols-2 gap-8">
                {technicalMetrics.map((metric, idx) => (
                  <div key={idx} className="space-y-4">
                    <div className="flex justify-between items-center">
                      <h4 className="font-semibold text-slate-900">{metric.label}</h4>
                      <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                        {metric.improvement}
                      </span>
                    </div>
                    
                    <div className="relative h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div className="absolute inset-y-0 left-0 w-1/3 bg-slate-300 rounded-full" />
                      <div className="absolute inset-y-0 left-0 w-full bg-blue-600 rounded-full origin-left scale-x-0 animate-[grow_1s_ease-out_forwards]" 
                           style={{ animationDelay: `${idx * 0.1}s`, transform: 'scaleX(0.85)' }} />
                    </div>
                    
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-slate-400">WP: <span className="text-slate-600">{metric.wp}</span></span>
                      <span className="text-blue-600">Helena: <span className="font-bold">{metric.us}</span></span>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <div className="mt-12 text-center">
                <div className="inline-flex items-center gap-3 p-2 pr-6 bg-slate-50 rounded-full border border-slate-200">
                  <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-sm text-slate-600">
                    <span className="font-semibold text-slate-900">Resultado:</span> Mejor experiencia para tus pacientes, menos preocupaciones para ti.
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer Note */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-16 text-center"
        >
          <p className="text-sm text-slate-500 max-w-xl mx-auto">
            No compites contra otros médicos, compites contra la{' '}
            <span className="font-semibold text-slate-900">experiencia digital</span> que tus pacientes esperan.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
