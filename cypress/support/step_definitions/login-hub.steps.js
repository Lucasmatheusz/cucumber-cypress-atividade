import { Given, When, Then, } from '@badeball/cypress-cucumber-preprocessor';

Given(`que estou na página de login`, () => {
    cy.visit('http://localhost:3000/login.html') 
    cy.wait(3000)
});

When(`informo um email válido`, () => {
    cy.get('#email').type('admin@biblioteca.com')
});

When(`informo uma senha válida`, () => {
    cy.get('#password').type('admin123')
});

When(`clico no botão Entrar`, () => {
    cy.get('#login-btn').click()
    cy.wait(1000)
});

Then(`devo acessar minha conta`, () => {
    cy.url().should('include', 'admin-dashboard.html');
    cy.wait(3000)
});

When(`informo um email inválido`, () => {
    cy.get('#email').type('luks@gmail.com')
});

When(`informo uma senha incorreta`, () => {
     cy.get('#password').type('123senha')
});

Then(`deve aparecer uma mensagem {string}.`, (mensagem) => {
     cy.get('#alert-container').should('contain', mensagem)
     cy.wait(1000)
});