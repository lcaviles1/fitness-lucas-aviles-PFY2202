function openTrack() {
  cy.contains('article', 'Intervalos de pista').contains('button', 'Ver detalle').click()
}
function addTrack() {
  openTrack()
  cy.contains('button', 'Agregar a mi plan').click()
  cy.contains('nav button', 'Mi plan').click()
}

describe('Entrenamientos y seguimiento personal', () => {
  it('filtra el catálogo por categoría y recupera la lista completa', () => {
    cy.visit('/')
    cy.get('select').select('Fuerza')
    cy.get('article').should('have.length', 1).and('contain', 'Fuerza de base').and('contain', '40 min')
    cy.get('select').select('Todas')
    cy.get('article').should('have.length', 4)
  })
  it('consulta ejercicios, series y calorías de dos entrenamientos distintos', () => {
    cy.visit('/')
    openTrack()
    cy.get('section.detail').should('contain', 'Trote suave').and('contain', '8 × 1 min').and('contain', '280 kcal')
    cy.contains('article', 'Fuerza de base').contains('button', 'Ver detalle').click()
    cy.get('section.detail').should('contain', 'Sentadilla').and('contain', '4 × 10').and('contain', '240 kcal')
    cy.contains('Cerrar detalle').click()
    cy.get('section.detail').should('not.exist')
  })
  it('registra una sesión y conserva el plan después de recargar', () => {
    cy.visit('/')
    addTrack()
    cy.contains('PENDIENTE').should('be.visible')
    cy.reload()
    openTrack()
    cy.contains('Agregado al plan').should('be.disabled')
    cy.contains('nav button', 'Mi plan').click()
    cy.contains('0 de 1 completadas').should('be.visible')
  })
  it('completa una sesión, la recupera, la vuelve a pendiente y la quita', () => {
    cy.visit('/')
    addTrack()
    cy.contains('Marcar completada').click()
    cy.reload()
    cy.contains('nav button', 'Mi plan').click()
    cy.contains('1 de 1 completadas').should('be.visible')
    cy.contains('Volver a pendiente').click()
    cy.contains('0 de 1 completadas').should('be.visible')
    cy.contains('Quitar').click()
    cy.contains('Tu plan está vacío').should('be.visible')
  })
  it('recupera el catálogo desde la interfaz tras una caída temporal', () => {
    cy.intercept({method: 'GET', pathname: '/api/workouts', times: 1}, {statusCode: 503}).as('catalogoCaido')
    cy.visit('/')
    cy.wait('@catalogoCaido')
    cy.contains('No se pudo cargar el catálogo').should('be.visible')
    cy.contains('Reintentar').click()
    cy.get('article').should('have.length', 4)
  })
})
