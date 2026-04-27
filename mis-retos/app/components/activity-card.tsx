
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Minus, Trash2, Target, Clock, Trophy } from 'lucide-react';
import { Activity } from '../lib/types';
import { getTechniqueInfo, getTechniqueLabel } from '../lib/behavior-techniques';

interface ActivityCardProps {
  activity: Activity;
  onDelete: (activityId: string) => void;
  onUpdateCounter: (activityId: string, newCount: number) => void;
}

export default function ActivityCard({ activity, onDelete, onUpdateCounter }: ActivityCardProps) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const progress = Math.min(activity.count / Math.max(activity.target, 1), 1);
  const progressPercentage = Math.round(progress * 100);
  const technique = getTechniqueInfo(activity.technique);

  const commitmentLabel = ['Bajo', 'Moderado', 'Comprometido', 'Alto', 'Muy alto'][
    Math.max(1, Math.min(activity.commitment, 5)) - 1
  ];

  const handleIncrement = () => {
    onUpdateCounter(activity.id, activity.count + 1);
  };

  const handleDecrement = () => {
    if (activity.count > 0) {
      onUpdateCounter(activity.id, activity.count - 1);
    }
  };

  const handleDelete = () => {
    if (showDeleteConfirm) {
      onDelete(activity.id);
    } else {
      setShowDeleteConfirm(true);
      // Ocultar confirmación después de 3 segundos
      setTimeout(() => setShowDeleteConfirm(false), 3000);
    }
  };

  const handleCancelDelete = () => {
    setShowDeleteConfirm(false);
  };

  return (
    <motion.div 
      className="activity-card"
      layout
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
    >
      <div className="flex flex-col gap-4">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="inline-flex items-center rounded-full bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1">
                {getTechniqueLabel(activity.technique)}
              </span>
              <span className="text-xs text-slate-400">
                Creado el {new Date(activity.createdAt).toLocaleDateString('es-ES')}
              </span>
            </div>
            <h3 className="text-lg font-semibold text-slate-800 break-words">
              {activity.name}
            </h3>
            <p className="text-sm text-slate-600 mt-1">
              {technique.description}
            </p>
          </div>

          <div className="flex items-center gap-3 self-start">
            <div className="text-right">
              <div className="text-xs uppercase text-slate-400">Meta diaria</div>
              <div className="flex items-center gap-1 text-sm font-semibold text-slate-700">
                <Target className="w-4 h-4 text-blue-500" />
                {activity.target} repeticiones
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs uppercase text-slate-400">Compromiso</div>
              <div className="flex items-center gap-1 text-sm font-semibold text-amber-600">
                <Trophy className="w-4 h-4" />
                {activity.commitment}/5 · {commitmentLabel}
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          <div className="bg-slate-50 rounded-lg border border-slate-200 p-4">
            <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">
              Plan de implementación
            </h4>
            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-blue-500 mt-1" />
              <div className="text-sm text-slate-700">
                <p className="mb-1">
                  <span className="font-semibold text-slate-800">Si</span> {activity.trigger}
                </p>
                <p>
                  <span className="font-semibold text-slate-800">Entonces</span> {activity.intention}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 rounded-lg border border-blue-100 p-4">
            <h4 className="text-xs font-semibold text-blue-600 uppercase tracking-wide mb-2">
              Reforzador
            </h4>
            <p className="text-sm text-blue-800">
              {activity.reward || 'Define una recompensa breve y significativa.'}
            </p>
            <p className="text-xs text-blue-600/80 mt-2 leading-relaxed">
              Ideas: {technique.rewardIdeas.slice(0, 2).join(' · ')}
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <div>
            <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
              <span>Progreso del día</span>
              <span>{progressPercentage}%</span>
            </div>
            <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-blue-400 to-teal-400"
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(progress, 1) * 100}%` }}
                transition={{ duration: 0.4 }}
              />
            </div>
            <div className="text-xs text-slate-500 mt-1">
              {activity.count} de {activity.target} repeticiones registradas
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-full px-3 py-1 text-sm font-medium text-slate-600">
              <span className="text-slate-500">{technique.mechanisms[0]}</span>
            </div>
            <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-full px-3 py-1 text-sm text-slate-600">
              <span>{technique.mechanisms[1]}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
          <div className="flex items-center space-x-3">
            <button
              onClick={handleDecrement}
              disabled={activity.count === 0}
              className={`btn rounded-full p-3 transition-all duration-200 ${
                activity.count === 0
                  ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                  : 'btn-secondary hover:scale-105 active:scale-95'
              }`}
              aria-label="Decrementar contador"
            >
              <Minus className="w-5 h-5" />
            </button>

            <div className="bg-slate-50 px-4 py-2 rounded-lg border border-slate-200 min-w-[60px] text-center">
              <span className="text-xl font-bold text-slate-800">
                {activity.count}
              </span>
            </div>

            <button
              onClick={handleIncrement}
              className="btn btn-primary rounded-full p-3 hover:scale-105 active:scale-95 transition-all duration-200"
              aria-label="Incrementar contador"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>

          <div className="relative">
            {showDeleteConfirm ? (
              <motion.div
                className="flex items-center space-x-2 bg-red-50 rounded-lg p-2 border border-red-200"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2 }}
              >
                <span className="text-xs text-red-700 font-medium whitespace-nowrap">
                  ¿Eliminar?
                </span>
                <button
                  onClick={handleDelete}
                  className="btn btn-destructive px-2 py-1 text-xs rounded"
                >
                  Sí
                </button>
                <button
                  onClick={handleCancelDelete}
                  className="btn bg-slate-200 hover:bg-slate-300 text-slate-700 px-2 py-1 text-xs rounded"
                >
                  No
                </button>
              </motion.div>
            ) : (
              <button
                onClick={handleDelete}
                className="btn btn-destructive rounded-full p-3 hover:scale-105 active:scale-95 transition-all duration-200"
                aria-label="Eliminar actividad"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
