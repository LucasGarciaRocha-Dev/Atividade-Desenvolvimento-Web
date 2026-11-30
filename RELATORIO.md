# RELATÓRIO

**Disciplina:** Desenvolvimento de Aplicações Para a Internet<br>
**Professor:** Marcos Cesar Barbosa dos Santos  
**Data:** 30/11/2026

## Integrantes

-   Lucas Melo Garcia Rocha — 16038646
    
-   Moises Batista Da Silva — 16038820
    
-   João Vitor Fonseca Ferreira — 16038819
    
-   Leticia Dias Gomes — 16038149
    
-   William Xavier Nery de Santana — 16038499
    
-   Karine Souza Pereira — 16039434
    
-   Luís Fabiano de Jesus Oliveira — 16039419
    
-   Thales Juan Dias — 16039354
    
-   Hauny Rocha Taveiros — 16040527


## 2. Atividade Prática 1 — Persistência de Dados com Prisma ORM

### 2.1 Desenvolvimento

O projeto utiliza Prisma ORM com banco de dados SQLite. Foram criados os modelos User e Task, ligados por uma relação 1:N, ou seja, um usuário pode ter várias tarefas. Também foi configurada a exclusão em cascata, permitindo que as tarefas sejam apagadas automaticamente quando o usuário for excluído.

### 2.2 Execução

O arquivo foi executado pelo terminal utilizando o comando `node crud.js`.

Durante o teste, foi criado um usuário com duas tarefas. Em seguida, foi feita a consulta, a atualização do status de uma tarefa e a exclusão do usuário. Depois da exclusão, foi realizada outra consulta para verificar se as tarefas também haviam sido apagadas. O resultado `Tarefas restantes: []` confirmou que a exclusão em cascata funcionou corretamente.

![crud.js](https://github.com/LucasGarciaRocha-Dev/Atividade-Desenvolvimento-Web/blob/main/prints/Resultado%20Crud.js,%20parte%201.png)

![crud.js 2](https://github.com/LucasGarciaRocha-Dev/Atividade-Desenvolvimento-Web/blob/main/prints/Resultado%20Crud.js,%20parte%202.png)

## 3. Atividade Prática 2 — Criptografia e Armazenamento Seguro

### 3.1 Desenvolvimento

Na segunda atividade, foi utilizada a biblioteca Bcrypt para proteger as senhas dos usuários. No arquivo `auth.js`, foram feitas as funções de cadastro e login. No cadastro, a senha é transformada em hash antes de ser salva no banco, e o campo `password` não é retornado nas consultas. Já no login, o sistema verifica o e-mail e a senha informada usando `bcrypt.compare()`. Caso os dados estejam incorretos, é exibida a mensagem `Credenciais inválidas`.

### 3.2 Execução

O arquivo `audit.js` foi utilizado para testar o cadastro e o login. Também foi verificado se o hash estava salvo corretamente no banco, com o prefixo `$2b$` e 60 caracteres. Foram testados o login com a senha correta, com a senha incorreta e com um e-mail que não existe.

Os testes foram executados pelo comando `node audit.js` e apresentaram os resultados esperados.

![audit.js](https://github.com/LucasGarciaRocha-Dev/Atividade-Desenvolvimento-Web/blob/main/prints/Resultado%20Audit.js.png)
