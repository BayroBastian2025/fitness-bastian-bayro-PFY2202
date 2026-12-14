import { useCallback, useEffect, useState } from 'react';
import { fetchWorkouts } from '../api/restClient';

// Carga la lista de entrenamientos (REST) y expone estado de carga / error.
export function useWorkouts(category) {
  const [state, setState] = useState({ status: 'loading', workouts: [], error: null });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;

    setState((previous) => ({ ...previous, status: 'loading', error: null }));

    fetchWorkouts(category)
      .then((workouts) => {
        if (!cancelled) setState({ status: 'success', workouts, error: null });
      })
      .catch((error) => {
        if (!cancelled) setState({ status: 'error', workouts: [], error: error.message });
      });

    return () => {
      cancelled = true;
    };
  }, [category, attempt]);

  const reload = useCallback(() => setAttempt((value) => value + 1), []);

  return { ...state, reload };
}
