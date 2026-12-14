// Comandos personalizados para mantener las pruebas legibles.

// Visita la app con el plan vacío (estado conocido y reproducible).
Cypress.Commands.add('visitApp', () => {
  cy.visit('/', {
    onBeforeLoad(win) {
      win.localStorage.clear();
    },
  });
  // La app solo se renderiza cuando los mocks (MSW) están listos.
  cy.get('[data-testid="workout-list"]').should('be.visible');
});

// Obtiene la tarjeta de un entrenamiento por su título.
Cypress.Commands.add('workoutCard', (title) =>
  cy.contains('[data-testid="workout-card"]', title)
);
