/// <reference types="cypress" />

// Flujo 1: el usuario entra a la app y ve los entrenamientos (API REST mock).
describe('Listado de entrenamientos', () => {
  beforeEach(() => {
    cy.visitApp();
  });

  it('muestra los 8 entrenamientos con título, duración y categoría', () => {
    cy.get('[data-testid="workout-card"]').should('have.length', 8);

    cy.workoutCard('Carrera matutina').within(() => {
      cy.get('[data-testid="workout-duration"]').should('have.text', '30 min');
      cy.get('[data-testid="workout-category"]').should('have.text', 'Cardio');
    });
  });

  it('muestra un mensaje inicial en el panel de detalle', () => {
    cy.contains('Selecciona un entrenamiento para ver sus detalles.').should('be.visible');
    cy.contains('Aún no has agregado entrenamientos a tu plan.').should('be.visible');
  });
});
