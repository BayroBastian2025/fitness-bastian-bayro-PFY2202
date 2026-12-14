import { formatDuration } from '../utils/format';

function PlanSummary({ items, stats, onToggle, onRemove }) {
  return (
    <section className="panel" aria-labelledby="plan-titulo" data-testid="plan-summary">
      <h2 id="plan-titulo">Mi plan</h2>

      {items.length === 0 ? (
        <p>Aún no has agregado entrenamientos a tu plan.</p>
      ) : (
        <>
          <p data-testid="plan-stats">
            {stats.completed} de {stats.total} completados · {formatDuration(stats.totalMinutes)} en
            total
          </p>
          <div
            className="progress"
            role="progressbar"
            aria-label="Progreso del plan"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={stats.percentage}
          >
            <div className="progress__bar" style={{ width: `${stats.percentage}%` }} />
          </div>
          <p data-testid="plan-percentage">{stats.percentage}%</p>

          <ul className="plan-list">
            {items.map((item) => (
              <li key={item.id} data-testid="plan-item">
                <label>
                  <input
                    type="checkbox"
                    checked={item.completed}
                    onChange={() => onToggle(item.id)}
                    aria-label={`Marcar ${item.title} como completado`}
                  />
                  <span className={item.completed ? 'done' : ''}>{item.title}</span>
                </label>
                <button
                  type="button"
                  className="btn btn--ghost"
                  aria-label={`Quitar ${item.title} del plan`}
                  onClick={() => onRemove(item.id)}
                >
                  Quitar
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}

export default PlanSummary;
