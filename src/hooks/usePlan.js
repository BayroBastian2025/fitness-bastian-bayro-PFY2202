import { useEffect, useMemo, useReducer } from 'react';

export const STORAGE_KEY = 'fittrack-plan';

// Lee el plan guardado; si no existe o está corrupto, parte vacío.
function loadPlan() {
  try {
    const stored = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
    return Array.isArray(stored) ? stored : [];
  } catch (error) {
    return [];
  }
}

export function planReducer(items, action) {
  switch (action.type) {
    case 'add':
      if (items.some((item) => item.id === action.workout.id)) return items;
      return [...items, { ...action.workout, completed: false }];
    case 'remove':
      return items.filter((item) => item.id !== action.id);
    case 'toggle':
      return items.map((item) =>
        item.id === action.id ? { ...item, completed: !item.completed } : item
      );
    default:
      return items;
  }
}

// Plan personal del usuario: agregar, quitar y completar entrenamientos.
export function usePlan() {
  const [items, dispatch] = useReducer(planReducer, undefined, loadPlan);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const stats = useMemo(() => {
    const completed = items.filter((item) => item.completed);
    return {
      total: items.length,
      completed: completed.length,
      totalMinutes: items.reduce((sum, item) => sum + item.durationMinutes, 0),
      percentage: items.length ? Math.round((completed.length / items.length) * 100) : 0,
    };
  }, [items]);

  return {
    items,
    stats,
    add: (workout) => dispatch({ type: 'add', workout }),
    remove: (id) => dispatch({ type: 'remove', id }),
    toggle: (id) => dispatch({ type: 'toggle', id }),
    has: (id) => items.some((item) => item.id === id),
    isCompleted: (id) => items.some((item) => item.id === id && item.completed),
  };
}
