import { categoryLabel, formatDuration } from './format';

describe('categoryLabel', () => {
  it('debería traducir las categorías conocidas a su etiqueta', () => {
    expect(categoryLabel('cardio')).toBe('Cardio');
    expect(categoryLabel('hiit')).toBe('HIIT');
  });

  it('debería devolver la misma categoría cuando no está registrada', () => {
    expect(categoryLabel('yoga')).toBe('yoga');
  });
});

describe('formatDuration', () => {
  it('debería mostrar minutos cuando dura menos de una hora', () => {
    expect(formatDuration(45)).toBe('45 min');
  });

  it('debería mostrar solo horas cuando son exactas', () => {
    expect(formatDuration(120)).toBe('2 h');
  });

  it('debería mostrar horas y minutos cuando hay resto', () => {
    expect(formatDuration(75)).toBe('1 h 15 min');
  });
});
