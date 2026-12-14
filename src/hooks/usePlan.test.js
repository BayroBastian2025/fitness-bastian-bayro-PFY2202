import { act, renderHook } from '@testing-library/react';
import { planReducer, STORAGE_KEY, usePlan } from './usePlan';

const run = { id: '1', title: 'Carrera matutina', durationMinutes: 30, category: 'cardio' };
const yoga = { id: '4', title: 'Yoga flow', durationMinutes: 40, category: 'flexibilidad' };

describe('usePlan', () => {
  it('debería iniciar con un plan vacío', () => {
    const { result } = renderHook(() => usePlan());

    expect(result.current.items).toEqual([]);
    expect(result.current.stats).toEqual({
      total: 0,
      completed: 0,
      totalMinutes: 0,
      percentage: 0,
    });
  });

  it('debería agregar entrenamientos sin duplicarlos', () => {
    const { result } = renderHook(() => usePlan());

    act(() => result.current.add(run));
    act(() => result.current.add(run));

    expect(result.current.items).toHaveLength(1);
    expect(result.current.has('1')).toBe(true);
    expect(result.current.has('4')).toBe(false);
  });

  it('debería marcar y desmarcar un entrenamiento como completado', () => {
    const { result } = renderHook(() => usePlan());

    act(() => result.current.add(run));
    act(() => result.current.toggle('1'));
    expect(result.current.isCompleted('1')).toBe(true);

    act(() => result.current.toggle('1'));
    expect(result.current.isCompleted('1')).toBe(false);
  });

  it('debería calcular las estadísticas del plan', () => {
    const { result } = renderHook(() => usePlan());

    act(() => {
      result.current.add(run);
      result.current.add(yoga);
    });
    act(() => result.current.toggle('1'));

    expect(result.current.stats).toEqual({
      total: 2,
      completed: 1,
      totalMinutes: 70,
      percentage: 50,
    });
  });

  it('debería quitar un entrenamiento del plan', () => {
    const { result } = renderHook(() => usePlan());

    act(() => result.current.add(run));
    act(() => result.current.remove('1'));

    expect(result.current.items).toEqual([]);
  });

  it('debería guardar el plan en localStorage y recuperarlo al volver a montar', () => {
    const { result: firstResult, unmount } = renderHook(() => usePlan());
    act(() => firstResult.current.add(run));
    unmount();

    const { result: secondResult } = renderHook(() => usePlan());

    expect(secondResult.current.items).toEqual([{ ...run, completed: false }]);
  });

  it('debería ignorar datos corruptos en localStorage', () => {
    window.localStorage.setItem(STORAGE_KEY, '{no-es-json');

    const { result } = renderHook(() => usePlan());

    expect(result.current.items).toEqual([]);
  });

  it('debería ignorar valores guardados que no son una lista', () => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ a: 1 }));

    const { result } = renderHook(() => usePlan());

    expect(result.current.items).toEqual([]);
  });
});

describe('planReducer', () => {
  it('debería devolver el mismo estado ante una acción desconocida', () => {
    const state = [{ ...run, completed: false }];

    expect(planReducer(state, { type: 'otra' })).toBe(state);
  });
});
