'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';

type Challenge = {
  situation: string;
  prediccion: string;
  experimento: string;
  resultado: string;
  aprendizaje: string;
};

const MICRO_EXPOSICIONES = [
  'Enviar un mensaje sin releerlo más de una vez.',
  'Elegir un menú en menos de 2 minutos sin buscar más reseñas.',
  'Salir de casa sin revisar 3 veces si cerraste la puerta.',
  'Dejar una tarea al 90% en lugar de perfeccionarla al 100%.',
  'Esperar 20 minutos antes de pedir una confirmación por chat.'
];

const EVIDENCIA = [
  {
    hallazgo:
      'Los experimentos conductuales enfocados en tolerar la incertidumbre reducen síntomas de TAG, preocupación e IU frente a lista de espera, con mantenimiento hasta 12 meses.',
    cita:
      'Dugas et al., 2022, RCT, Behaviour Therapy. DOI: 10.1016/j.beth.2022.05.003'
  },
  {
    hallazgo:
      'La terapia de intolerancia a la incertidumbre (IUT) y la terapia metacognitiva muestran eficacia clínica en TAG en contextos ambulatorios.',
    cita:
      'van der Heiden et al., 2012, RCT, Behaviour Research and Therapy. DOI: 10.1016/j.brat.2011.12.005'
  },
  {
    hallazgo:
      'Un ensayo reciente de TCC digital para TAG observó mejorías significativas y sostenidas, apoyando intervenciones interactivas digitales como vía de acceso.',
    cita:
      'Carlbring et al., 2024, JAMA Network Open/PubMed 41396602'
  }
];

export default function IUTrainerApp() {
  const [ansiedad, setAnsiedad] = useState(65);
  const [evitacion, setEvitacion] = useState(70);
  const [control, setControl] = useState(80);
  const [retoIndex, setRetoIndex] = useState(0);
  const [challenge, setChallenge] = useState<Challenge>({
    situation: '',
    prediccion: '',
    experimento: '',
    resultado: '',
    aprendizaje: ''
  });

  const progreso = useMemo(() => {
    const base = 100 - (ansiedad + evitacion + control) / 3;
    return Math.max(0, Math.min(100, Math.round(base)));
  }, [ansiedad, evitacion, control]);

  return (
    <main className="min-h-screen bg-gradient-to-br from-sky-50 to-indigo-50 py-8">
      <div className="container max-w-5xl space-y-6">
        <motion.header initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white rounded-2xl p-6 shadow">
          <h1 className="text-3xl font-bold text-slate-800">Entrenador de Tolerancia a la Incertidumbre</h1>
          <p className="text-slate-600 mt-2">
            App psicoeducativa basada en técnicas de TCC: exposición gradual a incertidumbre, experimentos conductuales y
            reevaluación de predicciones catastróficas.
          </p>
        </motion.header>

        <section className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow space-y-5">
            <h2 className="text-xl font-semibold">1) Termómetro de incertidumbre (hoy)</h2>
            {[{ label: 'Ansiedad anticipatoria', value: ansiedad, setter: setAnsiedad }, { label: 'Evitación', value: evitacion, setter: setEvitacion }, { label: 'Necesidad de control/certeza', value: control, setter: setControl }].map((item) => (
              <label key={item.label} className="block">
                <div className="flex justify-between text-sm mb-1"><span>{item.label}</span><span>{item.value}/100</span></div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={item.value}
                  onChange={(e) => item.setter(Number(e.target.value))}
                  className="w-full"
                />
              </label>
            ))}
            <div className="rounded-xl bg-slate-100 p-3">
              <p className="text-sm text-slate-700">Índice estimado de tolerancia actual</p>
              <p className="text-2xl font-bold text-indigo-700">{progreso}%</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow space-y-4">
            <h2 className="text-xl font-semibold">2) Microexposición guiada</h2>
            <p className="text-slate-700">Objetivo: practicar incertidumbre manejable cada día.</p>
            <div className="rounded-xl border p-4 bg-indigo-50 text-indigo-900 font-medium">{MICRO_EXPOSICIONES[retoIndex]}</div>
            <div className="flex gap-3">
              <button
                onClick={() => setRetoIndex((prev) => (prev + 1) % MICRO_EXPOSICIONES.length)}
                className="px-4 py-2 rounded-lg bg-indigo-600 text-white"
              >
                Nuevo reto
              </button>
              <button className="px-4 py-2 rounded-lg bg-emerald-600 text-white">Lo hice hoy</button>
            </div>
          </div>
        </section>

        <section className="bg-white rounded-2xl p-6 shadow space-y-4">
          <h2 className="text-xl font-semibold">3) Registro de experimento conductual</h2>
          <p className="text-slate-600 text-sm">Modelo breve usado en terapias centradas en IU: situación ➜ predicción ➜ prueba ➜ resultado ➜ aprendizaje.</p>
          <div className="grid md:grid-cols-2 gap-3">
            {([
              ['situation', 'Situación incierta'],
              ['prediccion', 'Predicción catastrófica'],
              ['experimento', 'Experimento (qué harás diferente)'],
              ['resultado', 'Resultado real'],
              ['aprendizaje', 'Aprendizaje / nueva creencia']
            ] as const).map(([key, label]) => (
              <textarea
                key={key}
                value={challenge[key]}
                onChange={(e) => setChallenge((prev) => ({ ...prev, [key]: e.target.value }))}
                placeholder={label}
                className="min-h-24 border rounded-lg p-3"
              />
            ))}
          </div>
        </section>

        <section className="bg-white rounded-2xl p-6 shadow">
          <h2 className="text-xl font-semibold mb-3">Base científica resumida</h2>
          <ul className="space-y-3 list-disc pl-6">
            {EVIDENCIA.map((item) => (
              <li key={item.cita}>
                <p className="text-slate-800">{item.hallazgo}</p>
                <p className="text-xs text-slate-500">{item.cita}</p>
              </li>
            ))}
          </ul>
          <p className="text-xs text-slate-500 mt-4">
            Nota: Esta herramienta no sustituye psicoterapia. Si hay malestar clínico significativo, idealmente usarla con acompañamiento profesional.
          </p>
        </section>
      </div>
    </main>
  );
}
