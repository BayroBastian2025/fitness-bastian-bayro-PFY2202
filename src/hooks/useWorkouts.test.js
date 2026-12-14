import { act, renderHook, waitFor } from '@testing-library/react';
import { rest } from 'msw';
import { server } from '../mocks/server';
import { useWorkouts } from './useWorkouts';

describe('useWorkouts', () => {
  it('debería pasar de "loading" a "success" con la lista de entrenamientos', async () => {
    const { result } = renderHook(() => useWorkouts('todas'));

    expect(result.current.status).toBe('loading');
    await waitFor(() => expect(result.current.status).toBe('success'));
    expect(result.current.workouts).toHaveLength(8);
  });

  it('debería volver a consultar cuando cambia la categoría', async () => {
    const { result, rerender } = renderHook(({ category }) => useWorkouts(category), {
      initialProps: { category: 'todas' },
    });
    await waitFor(() => expect(result.current.status).toBe('success'));

    rerender({ category: 'fuerza' });

    await waitFor(() => expect(result.current.workouts).toHaveLength(2));
  });

  it('debería informar el error y permitir reintentar con reload', async () => {
    server.use(rest.get('/api/workouts', (req, res, ctx) => res.once(ctx.status(500))));
    const { result } = renderHook(() => useWorkouts('todas'));

    await waitFor(() => expect(result.current.status).toBe('error'));
    expect(result.current.error).toMatch(/HTTP 500/);

    act(() => result.current.reload());

    await waitFor(() => expect(result.current.status).toBe('success'));
  });
});
