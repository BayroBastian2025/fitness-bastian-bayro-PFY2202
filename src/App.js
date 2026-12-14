import { useState } from 'react';
import { ALL_CATEGORIES } from './api/restClient';
import CategoryFilter from './components/CategoryFilter';
import Header from './components/Header';
import PlanSummary from './components/PlanSummary';
import WorkoutDetail from './components/WorkoutDetail';
import WorkoutList from './components/WorkoutList';
import { usePlan } from './hooks/usePlan';
import { useWorkouts } from './hooks/useWorkouts';
import './App.css';

function App() {
  const [category, setCategory] = useState(ALL_CATEGORIES);
  const [selected, setSelected] = useState(null);
  const { status, workouts, error, reload } = useWorkouts(category);
  const plan = usePlan();

  return (
    <div className="app">
      <Header />
      <main className="layout">
        <section aria-labelledby="catalogo-titulo">
          <h2 id="catalogo-titulo">Entrenamientos disponibles</h2>
          <CategoryFilter selected={category} onChange={setCategory} />
          <WorkoutList
            status={status}
            workouts={workouts}
            error={error}
            onRetry={reload}
            selectedId={selected ? selected.id : null}
            hasInPlan={plan.has}
            onSelect={setSelected}
            onAddToPlan={plan.add}
          />
        </section>

        <aside className="sidebar">
          {selected ? (
            <WorkoutDetail
              key={selected.id}
              workout={selected}
              inPlan={plan.has(selected.id)}
              onAddToPlan={plan.add}
              onClose={() => setSelected(null)}
            />
          ) : (
            <p className="placeholder">Selecciona un entrenamiento para ver sus detalles.</p>
          )}
          <PlanSummary
            items={plan.items}
            stats={plan.stats}
            onToggle={plan.toggle}
            onRemove={plan.remove}
          />
        </aside>
      </main>
    </div>
  );
}

export default App;
