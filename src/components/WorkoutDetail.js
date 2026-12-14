import { useWorkoutDetails } from '../hooks/useWorkoutDetails';
import { categoryLabel, formatDuration } from '../utils/format';

function WorkoutDetail({ workout, inPlan, onAddToPlan, onClose }) {
  const { status, details, error } = useWorkoutDetails(workout.id);

  return (
    <section className="panel" aria-labelledby="detalle-titulo" data-testid="workout-detail">
      <div className="panel__header">
        <h2 id="detalle-titulo">{workout.title}</h2>
        <button type="button" className="btn btn--ghost" onClick={onClose}>
          Cerrar
        </button>
      </div>
      <p className="card__meta">
        {formatDuration(workout.durationMinutes)} · {categoryLabel(workout.category)}
      </p>

      {status === 'loading' && <p role="status">Cargando detalle...</p>}

      {status === 'error' && (
        <p role="alert" className="message message--error">
          {error}
        </p>
      )}

      {status === 'success' && (
        <>
          <p>{details.description}</p>
          <p data-testid="detail-calories">
            Calorías quemadas: <strong>{details.caloriesBurned} kcal</strong>
          </p>
          <h3>Ejercicios</h3>
          <ul className="exercises" data-testid="exercise-list">
            {details.exercises.map((exercise) => (
              <li key={exercise.name} data-testid="exercise-item">
                <strong>{exercise.name}</strong>
                <span>
                  {exercise.sets} series × {exercise.reps} repeticiones · descanso{' '}
                  {exercise.restSeconds} s
                </span>
              </li>
            ))}
          </ul>
        </>
      )}

      <button
        type="button"
        className="btn"
        disabled={inPlan}
        onClick={() => onAddToPlan(workout)}
      >
        {inPlan ? 'Ya está en tu plan' : 'Agregar a mi plan'}
      </button>
    </section>
  );
}

export default WorkoutDetail;
