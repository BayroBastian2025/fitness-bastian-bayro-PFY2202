/// <reference types="cypress" />

// Flujo 3: el usuario revisa el detalle de un entrenamiento (API GraphQL mock).
describe('Detalle de un entrenamiento', () => {
  beforeEach(() => {
    cy.visitApp();
  });

  it('muestra ejercicios, repeticiones y calorías del entrenamiento', () => {
    cy.workoutCard('Fuerza tren superior').contains('button', 'Ver detalle').click();

    cy.get('[data-testid="workout-detail"]').within(() => {
      cy.contains('h2', 'Fuerza tren superior').should('be.visible');
      cy.get('[data-testid="detail-calories"]').should('contain', '280 kcal');
      cy.get('[data-testid="exercise-item"]').should('have.length', 3);
      cy.contains('Press de banca').should('be.visible');
      cy.contains('4 series × 8 repeticiones').should('be.visible');
    });
  });

  it('permite cerrar el detalle', () => {
    cy.workoutCard('Yoga flow').contains('button', 'Ver detalle').click();
    cy.get('[data-testid="workout-detail"]').should('be.visible');

    cy.contains('button', 'Cerrar').click();

    cy.get('[data-testid="workout-detail"]').should('not.exist');
  });
});
