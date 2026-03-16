import { DashboardCard, DashboardSummary } from '../interfaces/dashboard.interface';

export const DASHBOARD_SUMMARY: DashboardSummary = {
  totalCases: 25,
  openCases: 10,
  closedCases: 12,
  pendingCases: 3,
  highPriorityCases: 4
};

export const DASHBOARD_CARDS: DashboardCard[] = [
  {
    id: 1,
    title: 'Total de casos',
    value: 25,
    icon: 'assignment',
    trend: 'up',
    hint: '+8% respecto al mes anterior'
  },
  {
    id: 2,
    title: 'Casos abiertos',
    value: 10,
    icon: 'folder_open',
    trend: 'neutral',
    hint: 'En seguimiento'
  },
  {
    id: 3,
    title: 'Casos cerrados',
    value: 12,
    icon: 'check_circle',
    trend: 'up',
    hint: 'Buen nivel de resolución'
  },
  {
    id: 4,
    title: 'Alta prioridad',
    value: 4,
    icon: 'priority_high',
    trend: 'down',
    hint: '2 menos que la semana anterior'
  }
];