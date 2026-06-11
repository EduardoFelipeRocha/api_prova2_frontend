# P2 Fabricio - Frontend

Aplicacao React com Tailwind CSS integrada ao backend `api_p2-main`.

## Funcionalidades

- Login e cadastro usando JWT.
- Token enviado em `Authorization: Bearer`.
- Rotas protegidas no frontend.
- CRUD de usuarios conforme permissoes do backend.
- CRUD de carros, motos e marcas de roupa.
- Mensagens de sucesso e erro.
- Layout responsivo para desktop e mobile.

## Backend Integrado

O `docker-compose.yml` deste frontend usa o backend na pasta irma:

```txt
../api_p2-main
```

Rotas consumidas:

- `POST /auth/login`
- `POST /auth/register`
- `/users`
- `/cars`
- `/motorcycles`
- `/clothing-brands`

O navegador chama `/api/...`; o Nginx do frontend remove esse prefixo e encaminha para `http://api:3000`.

## Portas

- Frontend: http://localhost:8080
- Backend: http://localhost:3000
- Swagger do backend: http://localhost:3000/api-docs

## Como executar com Docker

Com as pastas `p2_fabricio` e `api_p2-main` lado a lado na Area de Trabalho:

```bash
docker compose up --build
```

Depois acesse:

```txt
http://localhost:8080
```

## Primeiro acesso

Cadastre o primeiro usuario na tela de cadastro. Pelo backend `api_p2-main`, o primeiro usuario cadastrado vira `admin`, podendo gerenciar usuarios e cadastrar/editar/remover recursos.

## Estrutura

- `src/components`: componentes reutilizaveis.
- `src/context`: autenticacao e persistencia do JWT.
- `src/pages`: login, painel, usuarios e recursos.
- `src/services`: cliente HTTP da API.
- `src/config/resources.js`: campos e colunas dos recursos do backend.
