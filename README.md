# Sistema de Estoque

API REST para controle de estoque, cadastro de clientes e registro de vendas, desenvolvida com Node.js, TypeScript, Express e PostgreSQL.

## Destaques técnicos

- **Venda transacional:** o registro da venda e a baixa no estoque acontecem na mesma transação (`BEGIN` / `COMMIT` / `ROLLBACK`).
- **Controle de concorrência:** `SELECT ... FOR UPDATE` bloqueia o item durante a venda, evitando que duas vendas simultâneas consumam o mesmo saldo.
- **Arquitetura em camadas:** rotas, controllers e repositórios com responsabilidades separadas.
- **SQL parametrizado:** consultas escritas com o driver `pg`, sem ORM e protegidas contra SQL injection.
- **Testes de integração:** repositórios testados com Vitest em um banco PostgreSQL real.
- **Documentação interativa:** Swagger UI disponível em `/docs`.

## Tecnologias

Node.js · TypeScript · Express 5 · PostgreSQL 17 · Vitest · Swagger · Docker Compose

## Como rodar

### Pré-requisitos

- [Node.js](https://nodejs.org) 22.12 ou superior (versão LTS)
- [Docker](https://www.docker.com) com Docker Compose
- [Git](https://git-scm.com)

### 1. Clonar e instalar

```bash
git clone https://github.com/Floriano-Back/SistemaEstoque.git
cd SistemaEstoque
npm install
```

### 2. Configurar as variáveis de ambiente

Crie o arquivo `.env` a partir do exemplo:

```bash
cp .env.example .env
```

Preencha com os valores abaixo (apenas para desenvolvimento local):

```env
POSTGRES_USER=app_user
POSTGRES_PASSWORD=app_password
POSTGRES_DB=stock_db
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
DATABASE_URL=postgresql://app_user:app_password@localhost:5432/stock_db
SERVER_PORT=3000
```

### 3. Subir o banco de dados e criar as tabelas

```bash
docker compose -f docker/compose.yaml up -d --wait
docker compose -f docker/compose.yaml cp docs/script.sql postgres:/tmp/script.sql
docker compose -f docker/compose.yaml exec postgres psql -U app_user -d stock_db -f /tmp/script.sql
```

### 4. Iniciar a API

```bash
npm run dev
```

Acesse **http://localhost:3000/docs** para testar os endpoints direto pelo navegador.

Para rodar a versão compilada:

```bash
npm run build
npm start
```

## Endpoints

| Método | Rota | Descrição |
|---|---|---|
| GET | `/stock` | Lista os itens do estoque |
| GET | `/stock/:id` | Busca um item |
| POST | `/stock` | Cadastra um item |
| PATCH | `/stock/:id/quantity` | Atualiza a quantidade |
| DELETE | `/stock/:id` | Remove um item |
| GET | `/clients` | Lista os clientes |
| GET | `/clients/:id` | Busca um cliente |
| POST | `/clients` | Cadastra um cliente |
| PATCH | `/clients/:id` | Atualiza um cliente |
| DELETE | `/clients/:id` | Remove um cliente |
| GET | `/sales` | Lista as vendas, da mais recente para a mais antiga |
| POST | `/sales` | Registra uma venda e dá baixa no estoque |

### Exemplo: registrar uma venda

Com um cliente e um item já cadastrados, envie para `POST /sales`:

```json
{ "client_id": 1, "stock_id": 1, "quantity": 2 }
```

Resposta `201 Created`:

```json
{
  "id": 1,
  "client_id": 1,
  "stock_id": 1,
  "quantity": 2,
  "order_date": "2026-01-15T14:30:00.000Z"
}
```

Se não houver saldo suficiente, a API responde `409 Conflict` e nada é alterado.

## Testes

> **Atenção:** os testes apagam os dados das tabelas. Use sempre um banco separado.

1. Crie o banco de testes e as tabelas:

```bash
docker compose -f docker/compose.yaml exec postgres createdb -U app_user stock_test
docker compose -f docker/compose.yaml exec postgres psql -U app_user -d stock_test -f /tmp/script.sql
```

2. Crie o arquivo `.env.test` na raiz do projeto:

```env
DATABASE_URL=postgresql://app_user:app_password@localhost:5432/stock_test
```

3. Execute:

```bash
npx vitest run src
```

## Estrutura do projeto

```text
├── docker/          # Docker Compose do PostgreSQL
├── docs/            # Script SQL e diagrama do banco
└── src/
    ├── configs/       # Conexão com o banco e Swagger
    ├── controller/    # Validação e respostas HTTP
    ├── repositories/  # Consultas SQL e testes
    ├── router/        # Definição das rotas
    └── index.ts       # Entrada da aplicação
```

## Autor

[Floriano-Back](https://github.com/Floriano-Back)