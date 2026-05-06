# Atividade DailyCheck
## Front End
* ### Tela Home
    Tela Feita com HTML5, CSS e JavaScript. Nela é possível observar as tarefas agendadas e cadastrar novas tarefas
    |![Tela 01](./assets/Home.png)|![Tela 02](./assets/modal.png)|
    |:-:|:-:|
    |Tela de Home|Tela modal de cadastrar tarefas|
* ### Tela Temperatura
    Uma página que deixa registrado suas pesquisas por previsões do tempo
    ![Tela Temperatura](./assets/temperatura.png)
---
## Back End
* ### Banco de Dados
    A API foi criada em prisma, e utiliza do ``.env`` cujo o código utilizado dentro é 
    ```.env
    PORT=3000
    DATABASE_URL="mysql://root@localhost:3306/tarefasAtv"
    ```

## Como executar
* Clonar repositório
* Baixar as dependencias(**npm i**)
* Criar o ``.env`` e colar o código mostrado na sessão Back End
* Rodar o MySQL(se não tiver MariaDB)
* Executar o comando ``npm run dev``
* Abrir o Arquivo do front e testar