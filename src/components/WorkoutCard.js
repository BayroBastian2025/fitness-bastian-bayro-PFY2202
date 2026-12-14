import { categoryLabel, formatDuration } from '../utils/format';

function WorkoutCard({ workout, isSelected, inPlan, onSelect, onAddToPlan }) {
  return (
    <li
      className={`card ${isSelected ? 'card--selected' : ''}`}
      data-testid="workout-card"
    >
      <div className="card__body">
        <h3>{workout.title}</h3>
        <p className="card__meta">
          <span data-testid="workout-duration">{formatDuration(workout.durationMinutes)}</span>
          <span className={`badge badge--${workout.category}`} data-testid="workout-category">
            {categoryLabel(workout.category)}
          </span>
        </p>
      </div>
      <div className="card__actions">
        <button
          type="button"
          className="btn"
          aria-label={`Ver detalle de ${workout.title}`}
          onClick={() => onSelect(workout)}
        >
          Ver detalle
        </button>
        <button
          type="button"
          className="btn btn--secondary"
          aria-label={`Agregar ${workout.title} a mi plan`}
          disabled={inPlan}
          onClick={() => onAddToPlan(workout)}
        >
          {inPlan ? 'En tu plan' : 'Agregar al plan'}
        </button>
      </div>
    </li>
  );
}

export default WorkoutCard;
