import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import WorkoutList from './WorkoutList';
import { workouts } from '../mocks/data';

const baseProps = {
  status: 'success',
  workouts,
  error: null,
  onRetry: jest.fn(),
  selectedId: null,
  hasInPlan: () => false,
  onSelect: jest.fn(),
  onAddToPlan: jest.fn(),
};

describe('WorkoutList', () => {
  it('debería mostrar un mensaje mientras carga', () => {
    render(<WorkoutList {...baseProps} status="loading" workouts={[]} />);

    expect(screen.getByRole('status')).toHaveTextContent('Cargando entrenamientos...');
  });

  it('debería mostrar el error y permitir reintentar', async () => {
    const onRetry = jest.fn();
    render(
      <WorkoutList {...baseProps} status="error" error="Falló la carga" workouts={[]} onRetry={onRetry} />
    );

    expect(screen.getByRole('alert')).toHaveTextContent('Falló la carga');
    await userEvent.click(screen.getByRole('button', { name: 'Reintentar' }));

    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it('debería avisar cuando no hay entrenamientos', () => {
    render(<WorkoutList {...baseProps} workouts={[]} />);

    expect(screen.getByText('No hay entrenamientos en esta categoría.')).toBeInTheDocument();
  });

  it('debería listar una tarjeta por entrenamiento', () => {
    render(<WorkoutList {...baseProps} selectedId="2" />);

    expect(screen.getAllByTestId('workout-card')).toHaveLength(workouts.length);
  });
});
