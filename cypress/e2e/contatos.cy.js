describe('Ciclo de um contato de teste', () => {
  it('inclui, edita e remove exclusivamente o contato criado no teste', () => {
    const id = Date.now()
    const nome = 'Contato teste ' + id
    const alterado = 'Contato atualizado ' + id
    const email = 'teste' + id + '@example.org'
    const cartao = () => cy.contains('.contato', email)
    cy.visit('/')
    cy.get('input[placeholder="Nome"]').type(nome)
    cy.get('input[type=email]').type(email)
    cy.get('input[type=tel]').type('11999998888')
    cy.get('button.adicionar').click()
    cartao().should('contain.text', nome)
    cartao().find('button.edit').click()
    cy.get('input[placeholder="Nome"]').should('have.value', nome)
      .clear().type(alterado)
    cy.get('button.alterar').click()
    cartao().should('contain.text', alterado).and('not.contain.text', nome)
    cartao().find('button.delete').click()
    cy.contains('.contato', email).should('not.exist')
  })
})
