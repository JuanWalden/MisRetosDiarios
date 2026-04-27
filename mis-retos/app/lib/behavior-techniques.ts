import { BehaviorTechnique } from './types';

export interface BehaviorTechniqueInfo {
  id: BehaviorTechnique;
  title: string;
  description: string;
  mechanisms: string[];
  microSteps: string[];
  rewardIdeas: string[];
}

export const BEHAVIOR_TECHNIQUES: BehaviorTechniqueInfo[] = [
  {
    id: 'micro-acciones',
    title: 'Fragmentación en micro-acciones',
    description:
      'Divide proyectos grandes en acciones muy pequeñas para reducir la evitación y generar momentum.',
    mechanisms: [
      'Reduce la respuesta de ansiedad asociada a tareas ambiguas o extensas.',
      'Permite reforzar con rapidez los primeros intentos exitosos.',
    ],
    microSteps: [
      'Define el primer paso que tomaría menos de 5 minutos.',
      'Planifica el siguiente paso inmediato una vez que completes el actual.',
      'Registra cada micro-acción completada para visualizar avance acumulado.',
    ],
    rewardIdeas: [
      'Marcar visualmente cada micro-acción lograda.',
      'Tomar un descanso breve programado después de 2-3 micro-acciones.',
      'Compartir el progreso con alguien que pueda reforzarlo socialmente.',
    ],
  },
  {
    id: 'intencion-implementacion',
    title: 'Intenciones de implementación',
    description:
      'Diseña planes “Si ocurre X, entonces haré Y” para convertir metas en hábitos automáticos.',
    mechanisms: [
      'Aumenta la probabilidad de ejecutar la conducta deseada ante el estímulo específico.',
      'Reduce el esfuerzo cognitivo en el momento crítico porque la respuesta ya está ensayada.',
    ],
    microSteps: [
      'Identifica el disparador o situación donde sueles procrastinar.',
      'Formula la respuesta concreta que ejecutarás cuando aparezca ese disparador.',
      'Ensaya mentalmente la secuencia para consolidar la asociación estímulo-respuesta.',
    ],
    rewardIdeas: [
      'Registrar un check cuando cumplas el plan ante el disparador.',
      'Celebrar con una frase o gesto corto de auto-refuerzo.',
      'Acumular puntos para un refuerzo mayor al finalizar la semana.',
    ],
  },
  {
    id: 'contrato-conductual',
    title: 'Contrato conductual con contingencias',
    description:
      'Establece compromisos explícitos con condiciones y consecuencias para aumentar la adherencia.',
    mechanisms: [
      'Incrementa la responsabilidad percibida mediante un acuerdo escrito o compartido.',
      'Introduce consecuencias diferidas que refuerzan la consistencia a mediano plazo.',
    ],
    microSteps: [
      'Especifica qué conducta realizarás, cuándo y con qué frecuencia.',
      'Define un refuerzo si cumples y una consecuencia si incumples.',
      'Comparte el contrato con alguien que pueda ayudarte a monitorear.',
    ],
    rewardIdeas: [
      'Asignar puntos canjeables por actividades agradables.',
      'Permitir un ocio planificado cuando completes la meta semanal.',
      'Registrar públicamente los logros (ej. tablero, chat de apoyo).',
    ],
  },
  {
    id: 'refuerzo-diferido',
    title: 'Economía de fichas y refuerzo diferido',
    description:
      'Acumula reforzadores simbólicos (puntos, fichas) para canjearlos por recompensas valiosas.',
    mechanisms: [
      'Mantiene la motivación durante tareas largas al dar retroalimentación inmediata.',
      'Permite ajustar la magnitud del refuerzo según la dificultad de la conducta.',
    ],
    microSteps: [
      'Define cuántas fichas otorga cada micro-acción completada.',
      'Elige recompensas específicas y el costo en fichas.',
      'Revisa semanalmente si necesitas ajustar los valores para mantener el interés.',
    ],
    rewardIdeas: [
      'Canjear fichas por actividades placenteras limitadas (serie, paseo).',
      'Guardar puntos para una experiencia especial al final del mes.',
      'Intercambiar fichas por descansos planificados entre bloques de trabajo.',
    ],
  },
  {
    id: 'exposicion-gradual',
    title: 'Exposición gradual a tareas evitadas',
    description:
      'Enfrenta progresivamente tareas que generan malestar, aumentando la dificultad de forma escalonada.',
    mechanisms: [
      'Reduce la evitación al demostrar que puedes tolerar el malestar asociado.',
      'Favorece el aprendizaje de nuevas respuestas ante situaciones difíciles.',
    ],
    microSteps: [
      'Ordena la tarea en niveles del 1 al 5 según el malestar percibido.',
      'Programa sesiones cortas iniciando por el nivel más bajo tolerable.',
      'Evalúa la ansiedad antes y después para registrar la habituación.',
    ],
    rewardIdeas: [
      'Aplicar respiraciones o pausa consciente como refuerzo calmante.',
      'Compartir avances con tu red de apoyo al subir un nivel.',
      'Otorgarte un descanso de autocuidado tras completar un escalón desafiante.',
    ],
  },
];

export function getTechniqueInfo(id: BehaviorTechnique): BehaviorTechniqueInfo {
  return (
    BEHAVIOR_TECHNIQUES.find((technique) => technique.id === id) ??
    BEHAVIOR_TECHNIQUES[0]
  );
}

export function getTechniqueLabel(id: BehaviorTechnique): string {
  return getTechniqueInfo(id).title;
}
