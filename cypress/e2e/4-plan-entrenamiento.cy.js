/// <reference types="cypress" />

// Flujo 4: el usuario arma su plan y hace seguimiento de su progreso.
describe('Plan de entrenamiento', () => {
  beforeEach(() => {
    cy.visitApp();
  });

  it('agrega entrenamientos al plan y los marca como completados', () => {
    cy.workoutCard('Carrera matutina').contains('button', 'Agregar al plan').click();
    cy.workoutCard('Yoga flow').contains('button', 'Agregar al plan').click();

    cy.get('[data-testid="plan-item"]').should('have.length', 2);
    cy.get('[data-testid="plan-stats"]').should('contain', '0 de 2 completados');

    cy.contains('[data-testid="plan-item"]', 'Carrera matutina').find('input[type="checkbox"]').check();

    cy.get('[data-testid="plan-stats"]').should('contain', '1 de 2 completados');
    cy.get('[data-testid="plan-percentage"]').should('have.text', '50%');
  });

  it('agrega un entrenamiento desde el detalle y lo quita del plan', () => {
    cy.workoutCard('Tabata express').contains('button', 'Ver detalle').click();
    cy.contains('[data-testid="workout-detail"]', 'Escaladores').should('be.visible');
    cy.get('[data-testid="workout-detail"]').contains('button', 'Agregar a mi plan').click();

    cy.get('[data-testid="plan-item"]').should('have.length', 1);
    cy.get('[data-testid="workout-detail"]').contains('button', 'Ya está en tu plan').should('be.disabled');

    cy.contains('button', 'Quitar').click();

    cy.get('[data-testid="plan-item"]').should('not.exist');
    cy.contains('Aún no has agregado entrenamientos a tu plan.').should('be.visible');
  });

  it('conserva el plan al recargar la página', () => {
    cy.workoutCard('Ciclismo indoor').contains('button', 'Agregar al plan').click();
    cy.get('[data-testid="plan-item"]').should('have.length', 1);

    cy.reload();

    cy.get('[data-testid="workout-list"]').should('be.visible');
    cy.get('[data-testid="plan-item"]').should('have.length', 1).and('contain', 'Ciclismo indoor');
  });
});
