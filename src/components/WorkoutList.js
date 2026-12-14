import WorkoutCard from './WorkoutCard';

function WorkoutList({ status, workouts, error, onRetry, selectedId, hasInPlan, onSelect, onAddToPlan }) {
  if (status === 'loading') {
    return <p role="status">Cargando entrenamientos...</p>;
  }

  if (status === 'error') {
    return (
      <div role="alert" className="message message--error">
        <p>{error}</p>
        <button type="button" className="btn" onClick={onRetry}>
          Reintentar
        </button>
      </div>
    );
  }

  if (workouts.length === 0) {
    return <p>No hay entrenamientos en esta categoría.</p>;
  }

  return (
    <ul className="list" data-testid="workout-list">
      {workouts.map((workout) => (
        <WorkoutCard
          key={workout.id}
          workout={workout}
          isSelected={workout.id === selectedId}
          inPlan={hasInPlan(workout.id)}
          onSelect={onSelect}
          onAddToPlan={onAddToPlan}
        />
      ))}
    </ul>
  );
}

export default WorkoutList;
