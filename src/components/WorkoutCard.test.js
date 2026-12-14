import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import WorkoutCard from './WorkoutCard';

const workout = { id: '5', title: 'Ciclismo indoor', durationMinutes: 50, category: 'cardio' };

function setup(props = {}) {
  const handlers = { onSelect: jest.fn(), onAddToPlan: jest.fn() };
  render(<ul><WorkoutCard workout={workout} inPlan={false} {...handlers} {...props} /></ul>);
  return handlers;
}

describe('WorkoutCard', () => {
  it('debería mostrar título, duración y categoría', () => {
    setup();

    expect(screen.getByRole('heading', { name: 'Ciclismo indoor' })).toBeInTheDocument();
    expect(screen.getByText('50 min')).toBeInTheDocument();
    expect(screen.getByText('Cardio')).toBeInTheDocument();
  });

  it('debería seleccionar el entrenamiento al pulsar "Ver detalle"', async () => {
    const { onSelect } = setup();

    await userEvent.click(screen.getByRole('button', { name: /ver detalle de ciclismo indoor/i }));

    expect(onSelect).toHaveBeenCalledWith(workout);
  });

  it('debería agregar el entrenamiento al plan', async () => {
    const { onAddToPlan } = setup();

    await userEvent.click(screen.getByRole('button', { name: /agregar ciclismo indoor a mi plan/i }));

    expect(onAddToPlan).toHaveBeenCalledWith(workout);
  });

  it('debería deshabilitar el botón cuando ya está en el plan', () => {
    setup({ inPlan: true });

    expect(screen.getByRole('button', { name: /agregar ciclismo indoor a mi plan/i })).toBeDisabled();
    expect(screen.getByText('En tu plan')).toBeInTheDocument();
  });

  it('debería resaltar la tarjeta seleccionada', () => {
    setup({ isSelected: true });

    expect(screen.getByTestId('workout-card')).toHaveClass('card--selected');
  });
});
