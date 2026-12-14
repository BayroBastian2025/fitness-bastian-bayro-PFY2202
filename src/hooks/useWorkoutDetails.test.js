import { renderHook, waitFor } from '@testing-library/react';
import { useWorkoutDetails } from './useWorkoutDetails';

describe('useWorkoutDetails', () => {
  it('debería cargar el detalle de un entrenamiento existente', async () => {
    const { result } = renderHook(() => useWorkoutDetails('3'));

    expect(result.current.status).toBe('loading');
    await waitFor(() => expect(result.current.status).toBe('success'));
    expect(result.current.details.exercises).toHaveLength(2);
  });

  it('debería informar el error cuando el entrenamiento no existe', async () => {
    const { result } = renderHook(() => useWorkoutDetails('999'));

    await waitFor(() => expect(result.current.status).toBe('error'));
    expect(result.current.error).toBe('Entrenamiento 999 no encontrado.');
  });
});
