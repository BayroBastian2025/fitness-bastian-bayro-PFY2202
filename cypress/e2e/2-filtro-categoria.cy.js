/// <reference types="cypress" />

// Flujo 2: el usuario filtra los entrenamientos por categoría.
describe('Filtro por categoría', () => {
  beforeEach(() => {
    cy.visitApp();
  });

  it('muestra solo los entrenamientos de la categoría elegida', () => {
    cy.get('[data-testid="category-cardio"]').click();

    cy.get('[data-testid="workout-card"]').should('have.length', 2);
    cy.get('[data-testid="workout-category"]').each(($badge) => {
      expect($badge.text()).to.equal('Cardio');
    });
    cy.get('[data-testid="category-cardio"]').should('have.attr', 'aria-pressed', 'true');
  });

  it('vuelve a mostrar todos los entrenamientos al elegir "Todas"', () => {
    cy.get('[data-testid="category-fuerza"]').click();
    cy.get('[data-testid="workout-card"]').should('have.length', 2);

    cy.get('[data-testid="category-todas"]').click();

    cy.get('[data-testid="workout-card"]').should('have.length', 8);
  });
});
