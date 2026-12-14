import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CategoryFilter from './CategoryFilter';

describe('CategoryFilter', () => {
  it('debería mostrar todas las categorías y marcar la seleccionada', () => {
    render(<CategoryFilter selected="cardio" onChange={() => {}} />);

    expect(screen.getAllByRole('button')).toHaveLength(5);
    expect(screen.getByRole('button', { name: 'Cardio' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'Todas' })).toHaveAttribute('aria-pressed', 'false');
  });

  it('debería avisar la categoría elegida al hacer clic', async () => {
    const onChange = jest.fn();
    render(<CategoryFilter selected="todas" onChange={onChange} />);

    await userEvent.click(screen.getByRole('button', { name: 'Fuerza' }));

    expect(onChange).toHaveBeenCalledWith('fuerza');
  });
});
