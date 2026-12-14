import { rest } from 'msw';
import { server } from '../mocks/server';
import { fetchWorkoutDetails } from './graphqlClient';

describe('fetchWorkoutDetails (GraphQL)', () => {
  it('debería devolver ejercicios, repeticiones y calorías del entrenamiento', async () => {
    const details = await fetchWorkoutDetails('2');

    expect(details.caloriesBurned).toBe(280);
    expect(details.exercises[0]).toMatchObject({ name: 'Press de banca', sets: 4, reps: 8 });
  });

  it('debería lanzar el mensaje de GraphQL cuando el entrenamiento no existe', async () => {
    await expect(fetchWorkoutDetails('999')).rejects.toThrow('Entrenamiento 999 no encontrado.');
  });

  it('debería lanzar un error cuando el servidor responde con fallo HTTP', async () => {
    server.use(rest.post('/graphql', (req, res, ctx) => res(ctx.status(503))));

    await expect(fetchWorkoutDetails('1')).rejects.toThrow('HTTP 503');
  });
});
