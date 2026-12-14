// Cliente REST: lista los entrenamientos disponibles (GET /api/workouts).

export const ALL_CATEGORIES = 'todas';

export async function fetchWorkouts(category = ALL_CATEGORIES) {
  const url =
    category && category !== ALL_CATEGORIES
      ? `/api/workouts?category=${encodeURIComponent(category)}`
      : '/api/workouts';

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(
      `No se pudo cargar la lista de entrenamientos (HTTP ${response.status}).`
    );
  }

  return response.json();
}
