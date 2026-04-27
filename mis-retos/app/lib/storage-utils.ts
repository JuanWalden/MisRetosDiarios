
import { Activity, DateString, BehaviorTechnique, StorageData } from './types';

const STORAGE_KEY = 'mis-retos-data';

function migrateActivity(rawActivity: any): Activity {
  const technique = (rawActivity.technique ?? 'micro-acciones') as BehaviorTechnique;

  return {
    id: String(rawActivity.id ?? Date.now()),
    name: String(rawActivity.name ?? 'Nueva conducta'),
    technique,
    intention: String(rawActivity.intention ?? ''),
    trigger: String(rawActivity.trigger ?? ''),
    reward: String(rawActivity.reward ?? ''),
    target: Number(rawActivity.target ?? Math.max(1, rawActivity.count ?? 1)),
    commitment: Number(rawActivity.commitment ?? 3),
    count: Number(rawActivity.count ?? 0),
    date: String(rawActivity.date ?? new Date().toISOString().split('T')[0]),
    createdAt: String(
      rawActivity.createdAt ?? new Date().toISOString(),
    ),
  };
}

function migrateStorageData(data: Record<string, any[]>): StorageData {
  return Object.entries(data).reduce<StorageData>((acc, [date, activities]) => {
    acc[date] = Array.isArray(activities)
      ? activities.map((activity) => migrateActivity(activity))
      : [];
    return acc;
  }, {});
}

// Obtener todos los datos del localStorage
export function getAllStorageData(): StorageData {
  if (typeof window === 'undefined') return {};

  try {
    const data = localStorage.getItem(STORAGE_KEY);
    const parsed = data ? JSON.parse(data) : {};
    return migrateStorageData(parsed);
  } catch (error) {
    console.error('Error al leer datos del localStorage:', error);
    return {};
  }
}

// Guardar todos los datos en localStorage
export function saveAllStorageData(data: StorageData): void {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Error al guardar datos en localStorage:', error);
  }
}

// Obtener actividades para una fecha específica
export function getActivitiesForDate(date: DateString): Activity[] {
  const allData = getAllStorageData();
  return allData[date] || [];
}

// Guardar una nueva actividad
export function saveActivity(activity: Activity): void {
  const allData = getAllStorageData();

  if (!allData[activity.date]) {
    allData[activity.date] = [];
  }

  allData[activity.date].push(activity);
  saveAllStorageData(allData);
}

// Actualizar el contador de una actividad
export function updateActivityCounter(activityId: string, date: DateString, newCount: number): void {
  const allData = getAllStorageData();

  if (allData[date]) {
    const activityIndex = allData[date].findIndex(activity => activity.id === activityId);
    if (activityIndex !== -1) {
      const activity = allData[date][activityIndex];
      const goal = Math.max(activity.target, 1);
      const nextValue = Math.min(Math.max(0, newCount), goal * 3);
      allData[date][activityIndex].count = nextValue;
      saveAllStorageData(allData);
    }
  }
}

// Eliminar una actividad
export function deleteActivity(activityId: string, date: DateString): void {
  const allData = getAllStorageData();
  
  if (allData[date]) {
    allData[date] = allData[date].filter(activity => activity.id !== activityId);
    
    // Si no quedan actividades para esa fecha, eliminar la entrada
    if (allData[date].length === 0) {
      delete allData[date];
    }
    
    saveAllStorageData(allData);
  }
}

// Obtener estadísticas generales
export function getStatistics() {
  const allData = getAllStorageData();
  const dates = Object.keys(allData);

  let totalActivities = 0;
  let totalCompletions = 0;
  let totalTarget = 0;
  let activeDays = 0;

  dates.forEach(date => {
    const activities = allData[date];
    if (activities.length > 0) {
      activeDays++;
      totalActivities += activities.length;
      totalCompletions += activities.reduce((sum, activity) => sum + activity.count, 0);
      totalTarget += activities.reduce((sum, activity) => sum + Math.max(activity.target, 1), 0);
    }
  });

  return {
    totalActivities,
    totalCompletions,
    totalTarget,
    completionRate: totalTarget > 0 ? totalCompletions / totalTarget : 0,
    activeDays,
    totalDates: dates.length
  };
}

// Limpiar todos los datos (para resetear la aplicación)
export function clearAllData(): void {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Error al limpiar datos:', error);
  }
}
