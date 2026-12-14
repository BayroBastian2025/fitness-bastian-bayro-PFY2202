import { useEffect, useState } from 'react';
import { fetchWorkoutDetails } from '../api/graphqlClient';

// Carga el detalle de un entrenamiento (GraphQL).
export function useWorkoutDetails(id) {
  const [state, setState] = useState({ status: 'loading', details: null, error: null });

  useEffect(() => {
    let cancelled = false;

    setState({ status: 'loading', details: null, error: null });

    fetchWorkoutDetails(id)
      .then((details) => {
        if (!cancelled) setState({ status: 'success', details, error: null });
      })
      .catch((error) => {
        if (!cancelled) setState({ status: 'error', details: null, error: error.message });
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  return state;
}
