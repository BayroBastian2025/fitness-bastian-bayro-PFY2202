// Cliente GraphQL: obtiene el detalle de un entrenamiento (POST /graphql).

export const WORKOUT_DETAILS_QUERY = `
  query WorkoutDetails($id: ID!) {
    workout(id: $id) {
      id
      description
      caloriesBurned
      exercises {
        name
        sets
        reps
        restSeconds
      }
    }
  }
`;

export async function fetchWorkoutDetails(id) {
  const response = await fetch('/graphql', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      operationName: 'WorkoutDetails',
      query: WORKOUT_DETAILS_QUERY,
      variables: { id },
    }),
  });

  if (!response.ok) {
    throw new Error(
      `No se pudo cargar el detalle del entrenamiento (HTTP ${response.status}).`
    );
  }

  const { data, errors } = await response.json();

  // GraphQL responde con HTTP 200 incluso cuando hay errores de negocio.
  if (errors && errors.length > 0) {
    throw new Error(errors[0].message);
  }

  return data.workout;
}
