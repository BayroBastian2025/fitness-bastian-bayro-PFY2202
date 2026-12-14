// Handlers de MSW: simulan la API REST y la API GraphQL del backend.
import { graphql, rest } from 'msw';
import { workoutDetails, workouts } from './data';

export const handlers = [
  // REST: lista de entrenamientos, con filtro opcional por categoría.
  rest.get('/api/workouts', (req, res, ctx) => {
    const category = req.url.searchParams.get('category');
    const result = category
      ? workouts.filter((workout) => workout.category === category)
      : workouts;

    return res(ctx.delay(), ctx.status(200), ctx.json(result));
  }),

  // GraphQL: detalle de un entrenamiento (ejercicios, repeticiones, calorías).
  graphql.query('WorkoutDetails', (req, res, ctx) => {
    const { id } = req.variables;
    const workout = workoutDetails[id];

    if (!workout) {
      return res(
        ctx.delay(),
        ctx.errors([{ message: `Entrenamiento ${id} no encontrado.` }])
      );
    }

    return res(ctx.delay(), ctx.data({ workout }));
  }),
];
