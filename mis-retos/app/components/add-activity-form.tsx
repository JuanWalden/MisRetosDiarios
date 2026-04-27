
'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Sparkles, Target, Trophy } from 'lucide-react';
import { BEHAVIOR_TECHNIQUES } from '../lib/behavior-techniques';
import { BehaviorTechnique, NewActivityInput } from '../lib/types';

interface AddActivityFormProps {
  onAddActivity: (data: NewActivityInput) => void;
}

const commitmentLabels = {
  1: 'Me costará bastante',
  2: 'Puedo intentarlo',
  3: 'Estoy dispuesto/a',
  4: 'Muy comprometido/a',
  5: '¡Voy con todo!',
} as const;

export default function AddActivityForm({ onAddActivity }: AddActivityFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<NewActivityInput>({
    name: '',
    technique: 'micro-acciones',
    intention: '',
    trigger: '',
    reward: '',
    target: 1,
    commitment: 3,
  });

  const isFormValid = useMemo(() => {
    return (
      formData.name.trim().length > 0 &&
      formData.intention.trim().length > 0 &&
      formData.trigger.trim().length > 0 &&
      formData.reward.trim().length > 0 &&
      formData.target > 0
    );
  }, [formData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isFormValid) return;

    setIsSubmitting(true);

    try {
      onAddActivity({
        ...formData,
        name: formData.name.trim(),
        intention: formData.intention.trim(),
        trigger: formData.trigger.trim(),
        reward: formData.reward.trim(),
      });
      setFormData({
        name: '',
        technique: formData.technique,
        intention: '',
        trigger: '',
        reward: '',
        target: 1,
        commitment: formData.commitment,
      });
    } catch (error) {
      console.error('Error al agregar actividad:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = <K extends keyof NewActivityInput>(field: K, value: NewActivityInput[K]) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <motion.div
      className="card p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex flex-col gap-2 mb-6">
        <div className="flex items-center gap-2 text-slate-500 text-sm uppercase tracking-wide">
          <Sparkles className="w-4 h-4" />
          Plan anti-procrastinación
        </div>
        <h3 className="text-xl font-semibold text-slate-800">
          Diseña una intervención conductual
        </h3>
        <p className="text-slate-600 text-sm">
          Define la conducta objetivo, el contexto donde la realizarás y la recompensa que refuerza tu avance.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid gap-5">
        <div className="grid gap-2">
          <label className="text-sm font-medium text-slate-700" htmlFor="activity-name">
            Conducta específica
          </label>
          <input
            id="activity-name"
            type="text"
            value={formData.name}
            onChange={(e) => handleChange('name', e.target.value)}
            placeholder="Ej. Escribir 5 minutos del informe"
            className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 focus:outline-none transition-all duration-200 text-slate-800 placeholder-slate-500"
            disabled={isSubmitting}
            maxLength={120}
          />
          <div className="text-xs text-slate-500">
            {formData.name.length}/120 caracteres
          </div>
        </div>

        <div className="grid gap-2">
          <label className="text-sm font-medium text-slate-700" htmlFor="technique">
            Técnica de modificación de conducta
          </label>
          <select
            id="technique"
            value={formData.technique}
            onChange={(e) => handleChange('technique', e.target.value as BehaviorTechnique)}
            className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 focus:outline-none bg-white text-slate-800"
            disabled={isSubmitting}
          >
            {BEHAVIOR_TECHNIQUES.map((technique) => (
              <option key={technique.id} value={technique.id}>
                {technique.title}
              </option>
            ))}
          </select>
          <p className="text-xs text-slate-500 leading-relaxed">
            Selecciona la estrategia que guiará esta conducta. En la parte inferior encontrarás un resumen de cada técnica.
          </p>
        </div>

        <div className="grid gap-2">
          <label className="text-sm font-medium text-slate-700" htmlFor="trigger">
            Disparador o contexto (Si...)
          </label>
          <input
            id="trigger"
            type="text"
            value={formData.trigger}
            onChange={(e) => handleChange('trigger', e.target.value)}
            placeholder="Si es las 9:00 y me siento frente al portátil..."
            className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 focus:outline-none text-slate-800 placeholder-slate-500"
            disabled={isSubmitting}
            maxLength={160}
          />
        </div>

        <div className="grid gap-2">
          <label className="text-sm font-medium text-slate-700" htmlFor="intention">
            Respuesta planificada (entonces...)
          </label>
          <textarea
            id="intention"
            value={formData.intention}
            onChange={(e) => handleChange('intention', e.target.value)}
            placeholder="Entonces abriré el documento y escribiré el primer párrafo sin editar."
            className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 focus:outline-none text-slate-800 placeholder-slate-500 min-h-[96px] resize-y"
            disabled={isSubmitting}
            maxLength={220}
          />
        </div>

        <div className="grid gap-2">
          <label className="text-sm font-medium text-slate-700" htmlFor="reward">
            Recompensa o autorrefuerzo
          </label>
          <input
            id="reward"
            type="text"
            value={formData.reward}
            onChange={(e) => handleChange('reward', e.target.value)}
            placeholder="Luego marcaré 1 ficha y tomaré un descanso consciente de 3 minutos."
            className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 focus:outline-none text-slate-800 placeholder-slate-500"
            disabled={isSubmitting}
            maxLength={160}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-2">
            <label className="text-sm font-medium text-slate-700" htmlFor="target">
              Objetivo diario (número de repeticiones)
            </label>
            <div className="flex items-center gap-3">
              <Target className="w-5 h-5 text-blue-500" />
              <input
                id="target"
                type="number"
                min={1}
                max={20}
                value={formData.target}
                onChange={(e) => handleChange('target', Number(e.target.value) || 1)}
                className="w-24 px-3 py-2 rounded-lg border border-slate-200 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 focus:outline-none text-slate-800"
                disabled={isSubmitting}
              />
              <span className="text-sm text-slate-500">veces</span>
            </div>
            <p className="text-xs text-slate-500">
              Define la frecuencia que reforzará el hábito sin volverse inalcanzable.
            </p>
          </div>

          <div className="grid gap-2">
            <label className="text-sm font-medium text-slate-700" htmlFor="commitment">
              Nivel de compromiso percibido
            </label>
            <div className="flex items-center gap-3">
              <input
                id="commitment"
                type="range"
                min={1}
                max={5}
                value={formData.commitment}
                onChange={(e) => handleChange('commitment', Number(e.target.value) as NewActivityInput['commitment'])}
                className="flex-1 accent-blue-400"
                disabled={isSubmitting}
              />
              <Trophy className="w-5 h-5 text-amber-500" />
            </div>
            <div className="text-sm font-medium text-blue-600">
              {commitmentLabels[formData.commitment]}
            </div>
            <p className="text-xs text-slate-500">
              Ajusta tu plan si el compromiso es menor a 3 para garantizar adherencia.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-sm text-slate-500 flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            Recuerda registrar cada repetición desde la tarjeta del plan.
          </p>
          <button
            type="submit"
            disabled={!isFormValid || isSubmitting}
            className={`btn flex items-center justify-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
              !isFormValid || isSubmitting
                ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                : 'btn-primary hover:scale-105 active:scale-95'
            }`}
          >
            {isSubmitting ? (
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
            ) : (
              <>
                <Plus className="w-5 h-5" />
                <span>Guardar plan</span>
              </>
            )}
          </button>
        </div>
      </form>
    </motion.div>
  );
}
