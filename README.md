# Banca Lado B – Catálogo de Filmes (Projeto Final Angular II)

Aplicação de catálogo de filmes com carrinho de compras, desenvolvida como **projeto final da disciplina Angular II (Ada)**.

> **API utilizada (professor Luís Fernando Teixeira Bicalho)**  
> **Repositório:** [https://github.com/Kirink212/api-examples](https://github.com/Kirink212/api-examples)  
> **Pasta usada:** `movies-api`  
> **URL padrão em desenvolvimento:** `http://localhost:3000`

O projeto demonstra na prática:
- Componentes standalone
- Rotas, guards e lazy loading
- Serviços, HttpClient e integração com API REST
- Autenticação com token
- Upload de imagens
- Internacionalização (PT/EN)
- Deferrable views (`@defer`)
- Boas práticas de UX e organização de código

---

## ✨ Funcionalidades

- **Catálogo de filmes**
  - Lista de filmes em cards com imagem, título, preço e descrição.
  - Descrição curta no card + modal com **descrição completa** ("Ver descrição").
  - Visual inspirado em capa de DVD.

- **Ações por filme (3 botões no card)**
  - **Adicionar ao carrinho** (usuário logado).
  - **Editar** (apenas admin).
  - **Remover** (apenas admin, com confirmação).

- **Carrinho de compras**
  - Adição dinâmica de filmes, somando quantidades.
  - Cálculo automático do total.
  - Remoção de itens e esvaziar carrinho.
  - Carrinho **separado por usuário** (`cart_email`).
  - Contador de itens ao lado do link **Carrinho** no header.
  - Tela de **Finalizar compra** simulando um gateway de pagamento.

- **Área administrativa (Admin)**
  - Cadastro de novos filmes com upload de imagem e preview.
  - Edição de filme com formulário igual ao de cadastro, carregando valores atuais.
  - Remoção de filme com modal de confirmação.
  - Acesso **restrito a usuários admin**.

- **Autenticação e usuários**
  - Página de **login**.
  - Página de **cadastro** de usuário.
  - Cada usuário tem: nome, email, senha e papel (admin ou comum).
  - Guards para proteger rotas (auth + admin).

- **Internacionalização (i18n)**
  - Suporte a **Português (PT)** e **Inglês (EN)**.
  - Botões de troca de idioma no header.
  - Textos principais traduzidos: header, catálogo, carrinho, login, cadastro, admin, etc.

- **Performance e UX**
  - **Lazy loading** para rotas de Carrinho, Admin e Checkout.
  - Uso de `@defer` no catálogo, com placeholder e estado de loading.
  - Feedback visual no card ao adicionar filme ao carrinho.
  - Layout responsivo usando **Bootstrap**.

---

## 🧱 Tecnologias utilizadas

- **Angular 16+** (componentes standalone)
- **TypeScript**
- **Bootstrap 5**
- **@ngx-translate/core** para i18n
- **HttpClient** para consumo de API
- **API REST em Node/Express** (repositório `api-examples` do professor)
- **LocalStorage** para:
  - token de autenticação
  - papel do usuário
  - carrinho por usuário

---

## 🗂 Estrutura geral do projeto (frontend)

Este repositório contém o código do módulo. A aplicação Angular fica na pasta `banca-lado-b`:

```text
Modulo5-Projeto-Final/
  banca-lado-b/
    src/
      app/
        app.ts                # Componente raiz
        app.routes.ts         # Rotas com lazy loading
        app.config.ts         # Providers, HttpClient, interceptors

        components/
          header/             # Header + troca de idioma + contador do carrinho
          card/               # Card de filme (3 botões, modal de descrição)
          cart/               # Carrinho de compras
          admin/              # Tela administrativa (CRUD de filmes)
          login/              # Tela de login
          register/           # Tela de cadastro
          item-create/        # Cadastro de filme (upload)
          item-edit/          # Edição de filme
          confirm-modal/      # Modal de confirmação de remoção
          checkout/           # Tela de "Finalizar compra" (gateway simulado)

        pages/
          catalog/            # Página de catálogo com @defer

        services/
          item.service.ts     # Integração com /movies
          auth.service.ts     # Login, registro, token, papel do usuário
          upload.service.ts   # Upload de imagem
          i18n.service.ts     # Textos PT/EN e controle de idioma

        interceptors/
          auth.interceptor.ts # Anexa token às requisições

        guards/
          auth.guard.ts       # Protege rotas para usuário logado
          admin.guard.ts      # Restringe rotas para admin

        models/
          item.model.ts       # Modelo de filme
```

---

## 🔗 API utilizada (repositório do professor)

A aplicação consome a API de exemplo do professor Luís Fernando Teixeira Bicalho:

- **Repositório:** [https://github.com/Kirink212/api-examples](https://github.com/Kirink212/api-examples)
- **Pasta:** `movies-api`
- **URL padrão em desenvolvimento:** `http://localhost:3000`

### Passos básicos para subir a API

```bash
git clone https://github.com/Kirink212/api-examples.git
cd api-examples/movies-api
npm install
npm start
# API disponível em http://localhost:3000
```

**Principais endpoints utilizados:**
- `GET /movies` – listar filmes
- `POST /movies` – criar filme
- `PUT /movies/:id` – editar filme
- `DELETE /movies/:id` – remover filme
- `POST /upload` – upload de imagem
- `POST /users` – cadastro de usuário
- `POST /login` – autenticação e token

---

## 🚀 Como executar o frontend

### 1. Pré-requisitos

- Node.js
- Angular CLI (opcional, mas recomendado)
- API `movies-api` rodando em [http://localhost:3000](http://localhost:3000) (ver seção acima)

### 2. Clonar este repositório

```bash
git clone https://github.com/SunflowerJer/Modulo5-Projeto-Final.git
cd Modulo5-Projeto-Final/banca-lado-b
```

### 3. Instalar dependências

```bash
npm install
```

### 4. Rodar a aplicação Angular

```bash
npm start
# ou
ng serve
```

Acesse: [http://localhost:4200](http://localhost:4200)

---

### 👤 Usuários de exemplo

- **Admin**
  - email: `admin@admin.com`
  - senha: definida na API `movies-api` do professor (ver repositório `api-examples`)
- **Usuário comum**
  - pode ser criado pela própria tela de cadastro

---

## ✅ Requisitos do Projeto Final

- Catálogo com cards (imagem, título, preço, descrição)
- Três botões por item: adicionar ao carrinho, edição e remoção (só admin)
- Cada item com título, descrição, data de criação, preço, estoque, imagem
- Página de login
- Página de cadastro de usuário
- Header com navegação + login/logout dinâmicos
- Usuário com papel admin / comum e restrição de acesso
- Cadastro/edição de item com upload de imagem + preview
- Remoção com popup de confirmação
- Carrinho dinâmico e por usuário
- Internacionalização PT/EN via botão no header
- Lazy loading e deferrable views
- EXTRA: página de “Finalizar compra” simulando um gateway de pagamento

---

## 📌 Observações

O foco é demonstrar o uso de Angular moderno em um contexto real de catálogo de filmes com carrinho.  
A API utilizada é a disponibilizada pelo professor Luís Fernando Teixeira Bicalho no repositório `api-examples`; implementar uma API própria é considerado extra no enunciado do projeto.

---

## 🎓 Autor

Projeto por **Jeronimo Lucas** [@SunflowerJer](https://github.com/SunflowerJer)  
Curso **ADA Cognizant DiversAbility — Angular II**  
Professor: **Luís Fernando Teixeira Bicalho**