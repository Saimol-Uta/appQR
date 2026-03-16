export interface DashboardCard {
  id: number;
  title: string;
  value: number | string;
  icon: string;
  trend?: 'up' | 'down' | 'neutral';
  hint?: string;
}

export interface DashboardSummary {
  totalCases: number;
  openCases: number;
  closedCases: number;
  pendingCases: number;
  highPriorityCases: number;
}