// Funciones de formato para mostrar datos al usuario.

const CATEGORY_LABELS = {
  cardio: 'Cardio',
  fuerza: 'Fuerza',
  hiit: 'HIIT',
  flexibilidad: 'Flexibilidad',
};

export function categoryLabel(category) {
  return CATEGORY_LABELS[category] || category;
}

export function formatDuration(minutes) {
  if (minutes < 60) {
    return `${minutes} min`;
  }

  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;

  return rest === 0 ? `${hours} h` : `${hours} h ${rest} min`;
}
