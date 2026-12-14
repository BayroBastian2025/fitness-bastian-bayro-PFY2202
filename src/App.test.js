import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { rest } from 'msw';
import App from './App';
import { server } from './mocks/server';

// Espera a que termine la carga inicial del listado (REST).
async function renderApp() {
  render(<App />);
  await screen.findByText('Carrera matutina');
}

describe('App (integración)', () => {
  it('debería listar los entrenamientos obtenidos desde la API REST', async () => {
    await renderApp();

    expect(screen.getAllByTestId('workout-card')).toHaveLength(8);
    expect(screen.getByText('Selecciona un entrenamiento para ver sus detalles.')).toBeInTheDocument();
  });

  it('debería filtrar los entrenamientos por categoría', async () => {
    await renderApp();

    await userEvent.click(screen.getByRole('button', { name: 'Cardio' }));

    await waitFor(() => expect(screen.getAllByTestId('workout-card')).toHaveLength(2));
    expect(screen.getByText('Ciclismo indoor')).toBeInTheDocument();
    expect(screen.queryByText('Yoga flow')).not.toBeInTheDocument();
  });

  it('debería mostrar el detalle (GraphQL) y poder cerrarlo', async () => {
    await renderApp();

    await userEvent.click(screen.getByRole('button', { name: /ver detalle de yoga flow/i }));

    const detail = await screen.findByTestId('workout-detail');
    expect(await within(detail).findByText('Saludo al sol')).toBeInTheDocument();
    expect(within(detail).getByTestId('detail-calories')).toHaveTextContent('150 kcal');

    await userEvent.click(within(detail).getByRole('button', { name: 'Cerrar' }));

    expect(screen.queryByTestId('workout-detail')).not.toBeInTheDocument();
  });

  it('debería agregar un entrenamiento al plan, completarlo y quitarlo', async () => {
    await renderApp();

    await userEvent.click(screen.getByRole('button', { name: /agregar carrera matutina a mi plan/i }));

    const plan = screen.getByTestId('plan-summary');
    expect(within(plan).getByTestId('plan-stats')).toHaveTextContent('0 de 1 completados');

    await userEvent.click(within(plan).getByRole('checkbox', { name: /carrera matutina/i }));
    expect(within(plan).getByTestId('plan-percentage')).toHaveTextContent('100%');

    await userEvent.click(within(plan).getByRole('button', { name: /quitar carrera matutina/i }));
    expect(within(plan).getByText('Aún no has agregado entrenamientos a tu plan.')).toBeInTheDocument();
  });

  it('debería agregar al plan desde el panel de detalle', async () => {
    await renderApp();
    await userEvent.click(screen.getByRole('button', { name: /ver detalle de tabata express/i }));
    const detail = await screen.findByTestId('workout-detail');
    await within(detail).findByText('Escaladores');

    await userEvent.click(within(detail).getByRole('button', { name: 'Agregar a mi plan' }));

    expect(within(detail).getByRole('button', { name: 'Ya está en tu plan' })).toBeDisabled();
    expect(within(screen.getByTestId('plan-summary')).getAllByTestId('plan-item')).toHaveLength(1);
  });

  it('debería mostrar un error y recuperarse al reintentar', async () => {
    server.use(rest.get('/api/workouts', (req, res, ctx) => res.once(ctx.status(500))));
    render(<App />);

    expect(await screen.findByRole('alert')).toHaveTextContent('HTTP 500');

    await userEvent.click(screen.getByRole('button', { name: 'Reintentar' }));

    expect(await screen.findByText('Carrera matutina')).toBeInTheDocument();
  });
});
