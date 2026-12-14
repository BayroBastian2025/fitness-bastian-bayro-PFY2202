import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import WorkoutDetail from './WorkoutDetail';

const workout = { id: '2', title: 'Fuerza tren superior', durationMinutes: 45, category: 'fuerza' };

function setup(props = {}) {
  const handlers = { onAddToPlan: jest.fn(), onClose: jest.fn() };
  render(<WorkoutDetail workout={workout} inPlan={false} {...handlers} {...props} />);
  return handlers;
}

describe('WorkoutDetail', () => {
  it('debería mostrar el detalle obtenido desde GraphQL', async () => {
    setup();

    expect(screen.getByRole('status')).toHaveTextContent('Cargando detalle...');
    expect(await screen.findByText('Press de banca')).toBeInTheDocument();
    expect(screen.getByTestId('detail-calories')).toHaveTextContent('280 kcal');
    expect(screen.getAllByTestId('exercise-item')).toHaveLength(3);
    expect(screen.getByText(/4 series × 8 repeticiones/)).toBeInTheDocument();
  });

  it('debería mostrar un error cuando falla la consulta GraphQL', async () => {
    setup({ workout: { ...workout, id: '999' } });

    expect(await screen.findByRole('alert')).toHaveTextContent('Entrenamiento 999 no encontrado.');
  });

  it('debería agregar el entrenamiento al plan', async () => {
    const { onAddToPlan } = setup();
    await screen.findByText('Press de banca');

    await userEvent.click(screen.getByRole('button', { name: 'Agregar a mi plan' }));

    expect(onAddToPlan).toHaveBeenCalledWith(workout);
  });

  it('debería deshabilitar el botón si ya está en el plan', async () => {
    setup({ inPlan: true });
    await screen.findByText('Press de banca');

    expect(screen.getByRole('button', { name: 'Ya está en tu plan' })).toBeDisabled();
  });

  it('debería cerrar el panel de detalle', async () => {
    const { onClose } = setup();
    await screen.findByText('Press de banca');

    await userEvent.click(screen.getByRole('button', { name: 'Cerrar' }));

    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
