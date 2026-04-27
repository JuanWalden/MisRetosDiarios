
export type DateString = string; // formato YYYY-MM-DD

export type BehaviorTechnique =
  | 'micro-acciones'
  | 'intencion-implementacion'
  | 'contrato-conductual'
  | 'refuerzo-diferido'
  | 'exposicion-gradual';

export interface Activity {
  id: string;
  name: string;
  technique: BehaviorTechnique;
  intention: string;
  trigger: string;
  reward: string;
  target: number;
  commitment: number;
  count: number;
  date: DateString;
  createdAt: string;
}

export type NewActivityInput = Omit<
  Activity,
  'id' | 'count' | 'createdAt' | 'date'
>;

export interface DayData {
  date: DateString;
  activities: Activity[];
}

export interface StorageData {
  [date: string]: Activity[];
}
