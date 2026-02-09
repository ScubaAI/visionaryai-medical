// components/ProjectsShowcase.tsx
'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Calendar, Activity, Brain } from 'lucide-react';
import Link from 'next/link';

const projects = [
  {
    id: 'medical2',
    name: 'Medical2',
    url: 'https://medical2.visionaryai.lat',
    description: 'Plataforma médica esencial con agendamiento Cal.com y asistencia básica.',
    features: ['Cal.com integrado', 'Chat médico', 'Hero optimizado', 'WhatsApp directo'],
    icon: Calendar,
    color: 'emerald',
    status: 'Producción'
  },
  {
    id: 'curie',
    name: 'Curie',
    url: 'https://curie.visionaryai.lat',
    description: 'Agente AI avanzado con memoria biométrica y telemetría de equipos médicos.',
    features: ['Memoria persistente', 'Telemetría real-time', 'Wearables integrados', 'Diagnóstico predictivo'],
    icon: Brain,
    color: 'violet',
    status: 'Beta',
    featured: true
  }
];

export default function ProjectsShowcase() {
  return (
    <section className="py-20 bg-white border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">
            Nuestros Productos
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2">
            Soluciones Médicas en Producción
          </h2>
          <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
            Desde plataformas esenciales hasta agentes AI con telemetría avanzada. 
            Cada proyecto resuelve necesidades reales del sector salud.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`group relative p-8 rounded-3xl border transition-all duration-300 ${
                project.featured 
                  ? 'bg-gradient-to-br from-violet-50 to-white border-violet-200 shadow-lg shadow-violet-100' 
                  : 'bg-slate-50 border-slate-200 hover:border-emerald-300 hover:shadow-lg'
              }`}
            >
              {project.featured && (
                <div className="absolute -top-3 left-6 px-3 py-1 bg-violet-600 text-white text-[10px] font-bold uppercase tracking-wider rounded-full">
                  Avanzado
                </div>
              )}
              
              <div className="flex items-start justify-between mb-6">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                  project.featured ? 'bg-violet-100 text-violet-600' : 'bg-emerald-100 text-emerald-600'
                }`}>
                  <project.icon className="w-6 h-6" />
                </div>
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full ${
                  project.featured ? 'bg-violet-100 text-violet-700' : 'bg-emerald-100 text-emerald-700'
                }`}>
                  {project.status}
                </span>
              </div>

              <h3 className="text-2xl font-bold text-slate-900 mb-2">{project.name}</h3>
              <p className="text-slate-600 mb-6 text-sm leading-relaxed">{project.description}</p>

              <div className="space-y-2 mb-6">
                {project.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-2 text-xs text-slate-500">
                    <div className={`w-1.5 h-1.5 rounded-full ${project.featured ? 'bg-violet-400' : 'bg-emerald-400'}`} />
                    {feature}
                  </div>
                ))}
              </div>

              <Link
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 text-sm font-semibold transition-colors ${
                  project.featured ? 'text-violet-600 hover:text-violet-700' : 'text-emerald-600 hover:text-emerald-700'
                }`}
              >
                Visitar proyecto
                <ExternalLink className="w-4 h-4" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
