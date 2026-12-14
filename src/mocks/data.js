// Datos de ejemplo que usan tanto la API REST como la API GraphQL mock.

export const workouts = [
  { id: '1', title: 'Carrera matutina', durationMinutes: 30, category: 'cardio' },
  { id: '2', title: 'Fuerza tren superior', durationMinutes: 45, category: 'fuerza' },
  { id: '3', title: 'HIIT quema grasa', durationMinutes: 20, category: 'hiit' },
  { id: '4', title: 'Yoga flow', durationMinutes: 40, category: 'flexibilidad' },
  { id: '5', title: 'Ciclismo indoor', durationMinutes: 50, category: 'cardio' },
  { id: '6', title: 'Piernas y glúteos', durationMinutes: 60, category: 'fuerza' },
  { id: '7', title: 'Movilidad y estiramientos', durationMinutes: 25, category: 'flexibilidad' },
  { id: '8', title: 'Tabata express', durationMinutes: 15, category: 'hiit' },
];

export const workoutDetails = {
  1: {
    id: '1',
    description: 'Trote continuo a ritmo moderado para activar el sistema cardiovascular.',
    caloriesBurned: 320,
    exercises: [
      { name: 'Calentamiento caminando', sets: 1, reps: 5, restSeconds: 0 },
      { name: 'Trote continuo', sets: 1, reps: 20, restSeconds: 0 },
      { name: 'Enfriamiento', sets: 1, reps: 5, restSeconds: 0 },
    ],
  },
  2: {
    id: '2',
    description: 'Rutina de empuje y tracción para pecho, espalda y brazos.',
    caloriesBurned: 280,
    exercises: [
      { name: 'Press de banca', sets: 4, reps: 8, restSeconds: 90 },
      { name: 'Remo con barra', sets: 4, reps: 10, restSeconds: 90 },
      { name: 'Fondos en paralelas', sets: 3, reps: 12, restSeconds: 60 },
    ],
  },
  3: {
    id: '3',
    description: 'Intervalos de alta intensidad para maximizar el gasto calórico.',
    caloriesBurned: 260,
    exercises: [
      { name: 'Burpees', sets: 5, reps: 12, restSeconds: 30 },
      { name: 'Saltos de tijera', sets: 5, reps: 30, restSeconds: 30 },
    ],
  },
  4: {
    id: '4',
    description: 'Secuencia fluida de posturas para mejorar flexibilidad y equilibrio.',
    caloriesBurned: 150,
    exercises: [
      { name: 'Saludo al sol', sets: 3, reps: 5, restSeconds: 20 },
      { name: 'Guerrero II', sets: 2, reps: 6, restSeconds: 15 },
    ],
  },
  5: {
    id: '5',
    description: 'Sesión de pedaleo con cambios de resistencia y cadencia.',
    caloriesBurned: 450,
    exercises: [
      { name: 'Pedaleo suave', sets: 1, reps: 10, restSeconds: 0 },
      { name: 'Sprints en bicicleta', sets: 8, reps: 1, restSeconds: 60 },
    ],
  },
  6: {
    id: '6',
    description: 'Trabajo de fuerza para tren inferior con énfasis en glúteos.',
    caloriesBurned: 350,
    exercises: [
      { name: 'Sentadilla con barra', sets: 4, reps: 8, restSeconds: 120 },
      { name: 'Peso muerto rumano', sets: 4, reps: 10, restSeconds: 90 },
      { name: 'Puente de glúteos', sets: 3, reps: 15, restSeconds: 60 },
    ],
  },
  7: {
    id: '7',
    description: 'Estiramientos guiados para recuperar movilidad articular.',
    caloriesBurned: 90,
    exercises: [
      { name: 'Rotación de cadera', sets: 2, reps: 10, restSeconds: 15 },
      { name: 'Estiramiento de isquiotibiales', sets: 3, reps: 1, restSeconds: 10 },
    ],
  },
  8: {
    id: '8',
    description: 'Protocolo Tabata de 20 segundos de trabajo por 10 de descanso.',
    caloriesBurned: 180,
    exercises: [
      { name: 'Sentadillas con salto', sets: 8, reps: 20, restSeconds: 10 },
      { name: 'Escaladores', sets: 8, reps: 20, restSeconds: 10 },
    ],
  },
};
