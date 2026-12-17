# language: pt

Funcionalidade: Login

  Como usuário do Hub de Leitura
  Quero realizar login
  Para acessar minha conta

  @positivo
  Cenario: Login com credenciais válidas
    Dado que estou na página de login
    Quando informo um email válido
    E informo uma senha válida
    E clico no botão Entrar
    Então devo acessar minha conta

  @negativo
  Cenario: Login com credenciais inválidas
    Dado que estou na página de login
    Quando informo um email inválido
    E informo uma senha incorreta
    E clico no botão Entrar
    Então deve aparecer uma mensagem "Email ou senha incorretos".