
'use client';

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Lightbulb, LineChart } from 'lucide-react';
import DateNavigator from '../components/date-navigator';
import ActivityCard from '../components/activity-card';
import AddActivityForm from '../components/add-activity-form';
import ExportButton from '../components/export-button';
import TechniqueGuide from '../components/technique-guide';
import { Activity, DateString, NewActivityInput, BehaviorTechnique } from '../lib/types';
import { getActivitiesForDate, saveActivity, deleteActivity, updateActivityCounter } from '../lib/storage-utils';
import { formatDateForDisplay } from '../lib/date-utils';
import { getTechniqueLabel } from '../lib/behavior-techniques';

export default function HomePage() {
  const [currentDate, setCurrentDate] = useState<DateString>('');
  const [activities, setActivities] = useState<Activity[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Inicializar con la fecha actual
    const today = new Date().toISOString().split('T')[0] as DateString;
    setCurrentDate(today);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (currentDate) {
      loadActivities();
    }
  }, [currentDate]);

  const loadActivities = () => {
    const dateActivities = getActivitiesForDate(currentDate);
    setActivities(dateActivities);
  };

  const handleDateChange = (newDate: DateString) => {
    setCurrentDate(newDate);
  };

  const handleAddActivity = (data: NewActivityInput) => {
    const newActivity: Activity = {
      id: Date.now().toString(),
      name: data.name,
      technique: data.technique,
      intention: data.intention,
      trigger: data.trigger,
      reward: data.reward,
      target: Math.max(1, data.target),
      commitment: Math.min(Math.max(data.commitment, 1), 5),
      count: 0,
      date: currentDate,
      createdAt: new Date().toISOString()
    };

    saveActivity(newActivity);
    loadActivities();
  };

  const handleDeleteActivity = (activityId: string) => {
    deleteActivity(activityId, currentDate);
    loadActivities();
  };

  const handleUpdateCounter = (activityId: string, newCount: number) => {
    updateActivityCounter(activityId, currentDate, newCount);
    loadActivities();
  };

  const totalTarget = useMemo(
    () => activities.reduce((sum, activity) => sum + Math.max(activity.target, 1), 0),
    [activities]
  );

  const totalCompletions = useMemo(
    () => activities.reduce((sum, activity) => sum + activity.count, 0),
    [activities]
  );

  const completionRate = totalTarget > 0 ? Math.min(totalCompletions / totalTarget, 1) : 0;

  const nextAction = useMemo(() => {
    if (activities.length === 0) return null;

    const sorted = [...activities].sort((a, b) => {
      const ratioA = a.target > 0 ? a.count / a.target : 0;
      const ratioB = b.target > 0 ? b.count / b.target : 0;
      return ratioA - ratioB;
    });

    return sorted[0];
  }, [activities]);

  const techniqueDistribution = useMemo(() => {
    return activities.reduce<Record<string, number>>((acc, activity) => {
      acc[activity.technique] = (acc[activity.technique] ?? 0) + 1;
      return acc;
    }, {});
  }, [activities]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-400 mx-auto mb-4"></div>
          <p className="text-slate-600">Cargando...</p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen">
      <div className="container py-6 max-w-5xl">
        {/* Header */}
        <motion.header
          className="flex flex-col sm:flex-row justify-between items-center mb-8 bg-gradient-to-r from-blue-50 via-white to-teal-50 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-slate-200/50"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-center sm:text-left mb-4 sm:mb-0">
            <div className="inline-flex items-center gap-2 text-blue-600 text-sm uppercase tracking-wide">
              <Flame className="w-4 h-4" />
              Programa anti-procrastinación
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-3">
              Mis Retos Conductuales
            </h1>
            <p className="text-slate-600 text-sm sm:text-base max-w-xl">
              Diseña planes diarios basados en técnicas de modificación de conducta para transformar la evitación en avances concretos.
            </p>
          </div>
          <ExportButton />
        </motion.header>

        {/* Panel de progreso */}
        <motion.section
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.05 }}
        >
          <div className="grid gap-4 md:grid-cols-3">
            <div className="card p-5 flex flex-col gap-3">
              <div className="flex items-center gap-2 text-sm font-medium text-blue-600">
                <LineChart className="w-4 h-4" />
                Ritmo de avance
              </div>
              <div className="text-3xl font-semibold text-slate-800">
                {Math.round(completionRate * 100)}%
              </div>
              <p className="text-sm text-slate-600">
                {totalTarget > 0
                  ? `Has completado ${totalCompletions} de ${totalTarget} repeticiones planificadas para hoy.`
                  : 'Crea tu primer plan para comenzar a medir tu progreso.'}
              </p>
              <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-blue-400 to-teal-400"
                  initial={{ width: 0 }}
                  animate={{ width: `${completionRate * 100}%` }}
                  transition={{ duration: 0.6 }}
                />
              </div>
            </div>

            <div className="card p-5 flex flex-col gap-3">
              <div className="flex items-center gap-2 text-sm font-medium text-amber-600">
                <Lightbulb className="w-4 h-4" />
                Próximo paso estratégico
              </div>
              {nextAction ? (
                <>
                  <p className="text-sm text-slate-500 uppercase tracking-wide">
                    Técnica: {getTechniqueLabel(nextAction.technique)}
                  </p>
                  <h3 className="text-lg font-semibold text-slate-800">
                    {nextAction.name}
                  </h3>
                  <p className="text-sm text-slate-600">
                    Completa otra repetición para alcanzar {Math.max(nextAction.target - nextAction.count, 0)} pendientes.
                  </p>
                </>
              ) : (
                <p className="text-sm text-slate-600">
                  Registra una conducta objetivo para recibir sugerencias basadas en tu progreso.
                </p>
              )}
            </div>

            <div className="card p-5 flex flex-col gap-3">
              <div className="flex items-center gap-2 text-sm font-medium text-teal-600">
                <Lightbulb className="w-4 h-4" />
                Técnicas activas hoy
              </div>
              {activities.length > 0 ? (
                <ul className="space-y-1 text-sm text-slate-600">
                  {Object.entries(techniqueDistribution).map(([technique, count]) => (
                    <li key={technique} className="flex items-center justify-between">
                      <span>{getTechniqueLabel(technique as BehaviorTechnique)}</span>
                      <span className="font-semibold text-slate-800">{count}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-slate-600">
                  Explora la guía inferior para elegir la técnica que mejor se adapte a tu objetivo.
                </p>
              )}
            </div>
          </div>
        </motion.section>

        {/* Navegador de Fecha */}
        <motion.section
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <DateNavigator 
            currentDate={currentDate}
            onDateChange={handleDateChange}
          />
        </motion.section>

        {/* Fecha Actual */}
        <motion.div 
          className="text-center mb-8"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h2 className="text-2xl sm:text-3xl font-semibold text-slate-800 mb-2">
            {formatDateForDisplay(currentDate)}
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-teal-400 rounded-full mx-auto"></div>
        </motion.div>

        {/* Lista de Actividades */}
        <motion.section
          className="mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <AnimatePresence mode="wait">
            {activities.length === 0 ? (
              <motion.div 
                key="empty-state"
                className="text-center py-12"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="bg-slate-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                  <svg className="w-10 h-10 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-slate-700 mb-2">
                  No hay retos para hoy
                </h3>
                <p className="text-slate-500">
                  ¡Añade tu primer reto y comienza tu jornada!
                </p>
              </motion.div>
            ) : (
              <motion.div 
                key="activities-list"
                className="space-y-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                {activities.map((activity, index) => (
                  <motion.div
                    key={activity.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    <ActivityCard
                      activity={activity}
                      onDelete={handleDeleteActivity}
                      onUpdateCounter={handleUpdateCounter}
                    />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.section>

        {/* Formulario para Agregar Actividad */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <AddActivityForm onAddActivity={handleAddActivity} />
        </motion.section>

        <TechniqueGuide />

        {/* Footer */}
        <motion.footer
          className="text-center mt-12 pt-8 border-t border-slate-200"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <p className="text-slate-500 text-sm">
            Taller de Regulación Emocional - Juan Orta
          </p>
        </motion.footer>
      </div>
    </main>
  );
}
