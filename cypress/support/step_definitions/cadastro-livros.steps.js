import { Given, When, Then, } from '@badeball/cypress-cucumber-preprocessor';

Given(`que estou na pagina de Adminstrador de livros`, () => {
    cy.login()
    cy.get('.btn-primary').click()
    cy.wait(1000)
    cy.get('.btn-success').click()
    cy.wait(1000)

});

When(`preencho o título, autor e categoria`, () => {
    cy.get('#book-title').type('Livro de Historia')
    cy.get('#book-author').type('Lucas Matheus')
    cy.get('#book-category').select('História')
   
});

When(`clico em salvar livro`, () => {
     cy.get('#save-book-btn').click()
     cy.wait(1000)
});

Then(`devo visualizar uma mensagem: {string}`, (mensagem) => {
    cy.get('#alert-container').should('contain', mensagem)
});

When(`deixo o título vazio`, () => {
    cy.wait(1000)
});

When(`preencho autor e categoria`, () => {
    cy.get('#book-author').type('Lucas Matheus')
    cy.get('#book-category').select('História')
    cy.get('#save-book-btn').click()
    cy.wait(1000)
});

Then(`o sistema deve exigir o título`, () => {
        cy.get('#book-title').should(($input) => {
          expect($input[0].validationMessage)
            .to.not.be.empty;
             });
});

When(`deixo o autor vazio`, () => {
     cy.wait(1000)
});

When(`preencho título e categoria`, () => {
    cy.get('#book-title').type('Livro de Historia')
    cy.get('#book-category').select('História')
});

Then(`o sistema deve exigir o autor`, () => {
            cy.get('#book-author').should(($input) => {
          expect($input[0].validationMessage)
            .to.not.be.empty;
             });
});

When(`deixo a categoria vazia`, () => {
     cy.wait(1000)
});

When(`preencho título e autor`, () => {
    cy.get('#book-title').type('Livro de Historia')
    cy.get('#book-author').type('Lucas Matheus')
});

Then(`o sistema deve exigir a categoria`, () => {
            cy.get('#book-category').should(($input) => {
          expect($input[0].validationMessage)
            .to.not.be.empty;
             });
});