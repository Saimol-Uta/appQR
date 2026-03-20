export function getStatusLabel(statusId: number): string {
  switch (statusId) {
    case 1: return 'Registrado';
    case 2: return 'Asignado';
    case 3: return 'En proceso';
    case 4: return 'Pendiente cliente';
    case 5: return 'Resuelto';
    case 6: return 'Cerrado';
    case 7: return 'Anulado';
    default: return 'Desconocido';
  }
}

export function getStatusVariant(statusId: number): 'default' | 'info' | 'warning' | 'success' | 'danger' {
  switch (statusId) {
    case 1: return 'default';
    case 2: return 'info';
    case 3: return 'warning';
    case 4: return 'warning';
    case 5: return 'success';
    case 6: return 'success';
    case 7: return 'danger';
    default: return 'default';
  }
}

export function getPriorityLabel(priorityId: number): string {
  switch (priorityId) {
    case 1: return 'Baja';
    case 2: return 'Media';
    case 3: return 'Alta';
    case 4: return 'Urgente';
    default: return 'No definida';
  }
}

export function getPriorityClass(priorityId: number): string {
  switch (priorityId) {
    case 1: return 'priority-low';
    case 2: return 'priority-medium';
    case 3: return 'priority-high';
    case 4: return 'priority-urgent';
    default: return 'priority-default';
  }
}