# language: pt

Funcionalidade: Cadastro de livros

  @positivo
  Cenario: Cadastrar livro preenchendo apenas campos obrigatórios
    Dado que estou na pagina de Adminstrador de livros
    Quando preencho o título, autor e categoria
    E clico em salvar livro
    Então devo visualizar uma mensagem: "Livro adicionado com sucesso!"

    @negativo
  Cenario: Cadastrar livro sem título
    Dado que estou na pagina de Adminstrador de livros
    Quando deixo o título vazio
    E preencho autor e categoria
    E clico em salvar livro
    Então o sistema deve exigir o título

  @negativo
  Cenario: Cadastrar livro sem autor
    Dado que estou na pagina de Adminstrador de livros
    Quando deixo o autor vazio
    E preencho título e categoria
    E clico em salvar livro
    Então o sistema deve exigir o autor

  @negativo
  Cenario: Cadastrar livro sem categoria
    Dado que estou na pagina de Adminstrador de livros
    Quando deixo a categoria vazia
    E preencho título e autor
    E clico em salvar livro
    Então o sistema deve exigir a categoria