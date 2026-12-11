# Atividade Prática – Modularização de Rotas com express.Router()

Projeto desenvolvido conforme a atividade de Programação para Internet II.

## Estrutura

```text
AtividadeRoutes/
├── package.json
├── index.js
├── .gitignore
└── routes/
    ├── usuariosRoutes.js
    ├── produtosRoutes.js
    └── pedidosRoutes.js
```

## Como executar

1. Instale o Node.js, caso ainda não esteja instalado.
2. Abra a pasta `AtividadeRoutes` no VS Code.
3. Abra o terminal dentro da pasta.
4. Execute:

```bash
npm install
npm start
```

5. Acesse `http://localhost:8080` no navegador.

## Endpoints para testar

| Método | URL | Resposta esperada |
|---|---|---|
| GET | http://localhost:8080/ | Servidor de e-commerce online! |
| GET | http://localhost:8080/usuarios | Lista de todos os usuários cadatrados |
| GET | http://localhost:8080/usuarios/perfil | Página de perfil do usuário logado |
| GET | http://localhost:8080/usuarios/login | Formulário de login de usuários |
| GET | http://localhost:8080/usuarios/123 | Detalhes do usuário com ID: 123 |
| GET | http://localhost:8080/produtos | Catálogo de produtos disponíveis |
| GET | http://localhost:8080/produtos/promocoes | Lista de produtos em promoção |
| GET | http://localhost:8080/produtos/categoria/informatica | Filtrando produtos pela categoria: informatica |
| GET | http://localhost:8080/pedidos | Lista geral de pedidos realizados |
| GET | http://localhost:8080/pedidos/meus-pedidos | Histórico de pedidos do cliente |
| GET | http://localhost:8080/pedidos/status/PED-99 | Consultando status do pedido número: PED-99 |

Qualquer endereço não mapeado retorna a mensagem `Recurso não encontrado no servidor!` com status HTTP 404.

## Publicar no GitHub

Crie um repositório no GitHub e, no terminal da pasta do projeto, execute:

```bash
git init
git add .
git commit -m "Atividade de modularizacao de rotas"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/NOME-DO-REPOSITORIO.git
git push -u origin main
```

Substitua a URL de exemplo pela URL do seu repositório. A pasta `node_modules` é ignorada pelo `.gitignore`.
