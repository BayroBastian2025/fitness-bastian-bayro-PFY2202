import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import PlanSummary from './PlanSummary';

const items = [
  { id: '1', title: 'Carrera matutina', durationMinutes: 30, category: 'cardio', completed: true },
  { id: '4', title: 'Yoga flow', durationMinutes: 40, category: 'flexibilidad', completed: false },
];
const stats = { total: 2, completed: 1, totalMinutes: 70, percentage: 50 };

describe('PlanSummary', () => {
  it('debería mostrar un mensaje cuando el plan está vacío', () => {
    render(<PlanSummary items={[]} stats={{ total: 0 }} onToggle={() => {}} onRemove={() => {}} />);

    expect(screen.getByText('Aún no has agregado entrenamientos a tu plan.')).toBeInTheDocument();
  });

  it('debería mostrar el progreso y los entrenamientos del plan', () => {
    render(<PlanSummary items={items} stats={stats} onToggle={() => {}} onRemove={() => {}} />);

    expect(screen.getByTestId('plan-stats')).toHaveTextContent('1 de 2 completados · 1 h 10 min en total');
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '50');
    expect(screen.getAllByTestId('plan-item')).toHaveLength(2);
    expect(screen.getByRole('checkbox', { name: /carrera matutina/i })).toBeChecked();
    expect(screen.getByRole('checkbox', { name: /yoga flow/i })).not.toBeChecked();
  });

  it('debería avisar al marcar un entrenamiento como completado', async () => {
    const onToggle = jest.fn();
    render(<PlanSummary items={items} stats={stats} onToggle={onToggle} onRemove={() => {}} />);

    await userEvent.click(screen.getByRole('checkbox', { name: /yoga flow/i }));

    expect(onToggle).toHaveBeenCalledWith('4');
  });

  it('debería avisar al quitar un entrenamiento del plan', async () => {
    const onRemove = jest.fn();
    render(<PlanSummary items={items} stats={stats} onToggle={() => {}} onRemove={onRemove} />);

    await userEvent.click(screen.getByRole('button', { name: /quitar yoga flow del plan/i }));

    expect(onRemove).toHaveBeenCalledWith('4');
  });
});
