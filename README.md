# Blog Platform - Next.js & Drizzle

Este projeto é uma aplicação de blog full-stack moderna construída com Next.js, Drizzle ORM e TypeScript. Ele apresenta uma arquitetura robusta com um painel de administração seguro para gerenciamento de conteúdo e uma interface pública para visualização dos posts.

## Principais Funcionalidades

- **Interface Pública**: Exibição de posts publicados com design limpo e responsivo.
- **Painel de Administração**:
  - Login seguro com autenticação baseada em JWT.
  - Gerenciamento completo de posts (CRUD - Criar, Ler, Atualizar, Excluir).
  - Editor de Markdown (`@uiw/react-md-editor`) para criação e edição de conteúdo.
  - Upload de imagens para posts.
- **Segurança**:
  - Proteção de rotas de administração via middleware.
  - Cookies de sessão `HttpOnly` e `Secure`.
  - Validação de dados de entrada com Zod.
  - Proteção contra CSRF/XSS com sanitização de HTML e Honeypot.

## Arquitetura

A aplicação utiliza uma arquitetura híbrida interessante:

- **Next.js com App Router**: A base do projeto, utilizando as funcionalidades mais recentes do React e Next.js, como Server Components e Server Actions.
- **Padrão de Repositório**: Para o gerenciamento de posts, o projeto utiliza o Padrão de Repositório (`Repository Pattern`) para desacoplar a lógica de negócios do acesso a dados. A implementação `DrizzlePostRepository` abstrai as operações do banco de dados.
- **Banco de Dados Integrado (Posts)**: O CRUD de posts é gerenciado diretamente pela aplicação Next.js, que se conecta a um banco de dados SQLite através do Drizzle ORM.
- **Serviço de Autenticação Externo (Usuários)**: Para autenticação e gerenciamento de usuários, a aplicação atua como um cliente para uma API externa. As Server Actions enviam requisições para essa API para validar credenciais e criar usuários, e então gerenciam a sessão no lado do Next.js com um JWT armazenado em um cookie seguro.

Essa abordagem combina a simplicidade de um monólito para o conteúdo principal (posts) com a flexibilidade de microserviços para funcionalidades como autenticação.

## Tecnologias Utilizadas

- **Framework**: [Next.js](https://nextjs.org/) 15 (com Turbopack)
- **Linguagem**: [TypeScript](https://www.typescriptlang.org/)
- **ORM**: [Drizzle ORM](https://orm.drizzle.team/)
- **Banco de Dados**: [SQLite](https://www.sqlite.org/index.html) (via `better-sqlite3`)
- **UI**: [React](https://react.dev/) 19
- **Estilização**: [Tailwind CSS](https://tailwindcss.com/)
- **Autenticação**: [JWT (JSON Web Tokens)](https://jwt.io/) com a biblioteca `jose`
- **Validação de Esquemas**: [Zod](https://zod.dev/)
- **Editor de Markdown**: `@uiw/react-md-editor`
- **Renderização de Markdown**: `react-markdown` com `remark-gfm` e `rehype-sanitize`
- **Notificações**: `react-toastify`

## Como Iniciar o Projeto

### Pré-requisitos

- [Node.js](https://nodejs.org/en) (versão 20 ou superior)
- [npm](https://www.npmjs.com/)

### Instalação

1.  Clone o repositório:

    ```bash
    git clone <URL_DO_SEU_REPOSITORIO>
    cd blog
    ```

2.  Instale as dependências:

    ```bash
    npm install
    ```

3.  Configure as variáveis de ambiente. Crie um arquivo `.env.local` na raiz do projeto, copiando o exemplo de `.env.example` ou adicionando as seguintes variáveis:

    ```env
    # URL da API externa para autenticação
    API_BASE_URL=http://localhost:3001

    # Segredo para assinar o JWT da sessão
    JWT_SECRET_KEY=seu-segredo-super-secreto

    # Nome do cookie de sessão
    LOGIN_COOKIE_NAME=loginSession

    # Usuário e senha para login (se a API externa não estiver disponível)
    # Estes são usados para validação no lado do servidor em alguns casos
    LOGIN_USER=admin
    LOGIN_PASSWORD=admin

    # Configurações de expiração da sessão
    LOGIN_EXPIRATION_SECONDS=86400 # 24 horas
    LOGIN_EXPIRATION_STRING="24h"

    # Flag para permitir ou não o login
    ALLOW_LOGIN=1
    ```

### Banco de Dados

O projeto utiliza Drizzle ORM para gerenciar o esquema do banco de dados.

1.  **Gerar as migrações**:
    Este comando cria os arquivos SQL de migração com base nas alterações nos esquemas em `src/db/drizzle/schemas.ts`.

    ```bash
    npm run db:generate
    ```

2.  **Aplicar as migrações**:
    Este comando aplica as migrações pendentes ao banco de dados SQLite.

    ```bash
    npm run db:migrate
    ```

3.  **(Opcional) Popular o banco de dados**:
    Para popular o banco de dados com dados de exemplo, execute o script de seed:
    ```bash
    npm run db:seed
    ```

### Rodando a Aplicação

Após a instalação e configuração do banco de dados, inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no seu navegador para ver a aplicação.

- **Página de Login**: [http://localhost:3000/login](http://localhost:3000/login)
- **Painel de Administração**: [http://localhost:3000/admin/post](http://localhost:3000/admin/post)

## Scripts Disponíveis

- `npm run dev`: Inicia o servidor de desenvolvimento com Turbopack.
- `npm run build`: Compila a aplicação para produção.
- `npm run start`: Inicia um servidor de produção.
- `npm run lint`: Executa o linter (ESLint).
- `npm run type-check`: Verifica os tipos com TypeScript.
- `npm run db:generate`: Gera migrações do Drizzle.
- `npm run db:migrate`: Aplica migrações do Drizzle.
- `npm run db:studio`: Abre o Drizzle Studio para visualizar o banco de dados.
- `npm run db:seed`: Popula o banco de dados com dados de teste.

```

```
