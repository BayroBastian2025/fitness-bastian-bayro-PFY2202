import { rest } from 'msw';
import { server } from '../mocks/server';
import { workouts } from '../mocks/data';
import { fetchWorkouts } from './restClient';

describe('fetchWorkouts (REST)', () => {
  it('debería devolver todos los entrenamientos sin filtro', async () => {
    await expect(fetchWorkouts()).resolves.toEqual(workouts);
  });

  it('debería filtrar por categoría usando query string', async () => {
    const result = await fetchWorkouts('cardio');

    expect(result).toHaveLength(2);
    expect(result.every((workout) => workout.category === 'cardio')).toBe(true);
  });

  it('debería lanzar un error cuando la API responde con fallo HTTP', async () => {
    server.use(rest.get('/api/workouts', (req, res, ctx) => res(ctx.status(500))));

    await expect(fetchWorkouts()).rejects.toThrow('HTTP 500');
  });
});
