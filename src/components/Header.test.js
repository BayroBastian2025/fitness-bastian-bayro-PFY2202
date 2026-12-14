import { render, screen } from '@testing-library/react';
import Header from './Header';

describe('Header', () => {
  it('debería mostrar el nombre de la aplicación', () => {
    render(<Header />);

    expect(screen.getByRole('heading', { name: 'FitTrack' })).toBeInTheDocument();
  });
});
