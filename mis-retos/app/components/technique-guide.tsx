'use client';

import { motion } from 'framer-motion';
import { Lightbulb, Sparkles, Target, Trophy } from 'lucide-react';
import { BEHAVIOR_TECHNIQUES } from '../lib/behavior-techniques';

const icons = [Lightbulb, Target, Trophy, Sparkles, Lightbulb];

export default function TechniqueGuide() {
  return (
    <motion.section
      className="card p-6"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex flex-col gap-2 mb-6">
        <div className="flex items-center gap-2 text-slate-500 text-sm uppercase tracking-wide">
          <Sparkles className="w-4 h-4" />
          Técnicas basadas en evidencia
        </div>
        <h2 className="text-2xl font-semibold text-slate-800">
          Guía rápida para elegir tu estrategia
        </h2>
        <p className="text-slate-600 text-sm">
          Estas técnicas provienen de la modificación de conducta y han mostrado eficacia para reducir la procrastinación. Úsalas como referencia al crear tus planes diarios.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {BEHAVIOR_TECHNIQUES.map((technique, index) => {
          const Icon = icons[index % icons.length];
          return (
            <motion.article
              key={technique.id}
              className="border border-slate-200 rounded-xl p-5 bg-gradient-to-br from-white via-white to-blue-50/40 shadow-sm"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              viewport={{ once: true, amount: 0.4 }}
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="p-2 rounded-full bg-blue-100 text-blue-600">
                  <Icon className="w-5 h-5" />
                </span>
                <h3 className="text-lg font-semibold text-slate-800">
                  {technique.title}
                </h3>
              </div>

              <p className="text-sm text-slate-600 mb-3">
                {technique.description}
              </p>

              <div className="space-y-3">
                <div>
                  <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">
                    ¿Por qué funciona?
                  </h4>
                  <ul className="list-disc list-inside text-sm text-slate-600 space-y-1">
                    {technique.mechanisms.map((mechanism) => (
                      <li key={mechanism}>{mechanism}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">
                    Micro-pasos sugeridos
                  </h4>
                  <ul className="list-disc list-inside text-sm text-slate-600 space-y-1">
                    {technique.microSteps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">
                    Ideas de refuerzo
                  </h4>
                  <ul className="list-disc list-inside text-sm text-slate-600 space-y-1">
                    {technique.rewardIdeas.map((reward) => (
                      <li key={reward}>{reward}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </motion.section>
  );
}
