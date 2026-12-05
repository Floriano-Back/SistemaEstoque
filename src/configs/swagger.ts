export const swaggerDocument = {
  openapi: "3.0.0",
  info: {
    title: "API Sistema de Estoque",
    version: "1.0.0",
    description: "Documentação da API de gerenciamento de estoque, clientes e vendas.",
  },
  servers: [
    {
      url: "http://localhost:3000",
      description: "Servidor Local",
    },
  ],
  tags: [
    { name: "Stock", description: "Gerenciamento de itens do estoque" },
    { name: "Clients", description: "Gerenciamento de clientes" },
    { name: "Sales", description: "Registro e listagem de vendas" },
  ],
  paths: {
    "/stock": {
      get: {
        tags: ["Stock"],
        summary: "Lista todos os itens do estoque",
        responses: {
          200: {
            description: "Lista de itens retornada com sucesso",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: { $ref: "#/components/schemas/StockItem" },
                },
              },
            },
          },
        },
      },
      post: {
        tags: ["Stock"],
        summary: "Cadastra um novo item no estoque",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/CreateStockInput" },
            },
          },
        },
        responses: {
          201: {
            description: "Item criado com sucesso",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/StockItem" },
              },
            },
          },
          400: { description: "Dados inválidos" },
          409: { description: "Já existe um item com esse nome" },
        },
      },
    },
    "/stock/{id}": {
      get: {
        tags: ["Stock"],
        summary: "Busca um item do estoque pelo ID",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "integer" },
          },
        ],
        responses: {
          200: {
            description: "Item encontrado",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/StockItem" },
              },
            },
          },
          400: { description: "ID inválido" },
          404: { description: "Item não encontrado" },
        },
      },
      delete: {
        tags: ["Stock"],
        summary: "Remove um item do estoque",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "integer" },
          },
        ],
        responses: {
          204: { description: "Item removido com sucesso" },
          400: { description: "ID inválido" },
          404: { description: "Item não encontrado" },
        },
      },
    },
    "/stock/{id}/quantity": {
      patch: {
        tags: ["Stock"],
        summary: "Atualiza a quantidade de um item",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "integer" },
          },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["quantity"],
                properties: {
                  quantity: { type: "integer", example: 25 },
                },
              },
            },
          },
        },
        responses: {
          200: {
            description: "Quantidade atualizada",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/StockItem" },
              },
            },
          },
          400: { description: "ID ou quantidade inválidos" },
          404: { description: "Item não encontrado" },
        },
      },
    },
    "/clients": {
      get: {
        tags: ["Clients"],
        summary: "Lista todos os clientes",
        responses: {
          200: {
            description: "Lista de clientes retornada com sucesso",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: { $ref: "#/components/schemas/Client" },
                },
              },
            },
          },
        },
      },
      post: {
        tags: ["Clients"],
        summary: "Cadastra um novo cliente",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/CreateClientInput" },
            },
          },
        },
        responses: {
          201: {
            description: "Cliente cadastrado com sucesso",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Client" },
              },
            },
          },
          400: { description: "Nome e e-mail são obrigatórios" },
          409: { description: "E-mail já cadastrado" },
        },
      },
    },
    "/clients/{id}": {
      get: {
        tags: ["Clients"],
        summary: "Busca um cliente pelo ID",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "integer" },
            description: "ID numérico do cliente",
          },
        ],
        responses: {
          200: {
            description: "Cliente encontrado",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Client" },
              },
            },
          },
          400: { description: "ID inválido" },
          404: { description: "Cliente não encontrado" },
        },
      },
      patch: {
        tags: ["Clients"],
        summary: "Atualiza os dados de um cliente",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "integer" },
            description: "ID numérico do cliente",
          },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/CreateClientInput" },
            },
          },
        },
        responses: {
          200: {
            description: "Cliente atualizado com sucesso",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Client" },
              },
            },
          },
          400: { description: "Nome, e-mail ou ID inválidos" },
          404: { description: "Cliente não encontrado" },
        },
      },
      delete: {
        tags: ["Clients"],
        summary: "Remove um cliente pelo ID",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "integer" },
            description: "ID numérico do cliente",
          },
        ],
        responses: {
          204: { description: "Cliente removido com sucesso" },
          400: { description: "ID inválido" },
          404: { description: "Cliente não encontrado" },
        },
      },
    },
    "/sales": {
      get: {
        tags: ["Sales"],
        summary: "Lista todas as vendas ordenadas pela mais recente",
        responses: {
          200: {
            description: "Lista de vendas",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: { $ref: "#/components/schemas/Sale" },
                },
              },
            },
          },
        },
      },
      post: {
        tags: ["Sales"],
        summary: "Registra uma venda e desconta o saldo do estoque",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/CreateSaleInput" },
            },
          },
        },
        responses: {
          201: {
            description: "Venda realizada com sucesso",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Sale" },
              },
            },
          },
          400: { description: "Dados da venda inválidos" },
          404: { description: "Cliente ou produto não encontrado" },
          409: { description: "Quantidade insuficiente em estoque" },
        },
      },
    },
  },
  components: {
    schemas: {
      StockItem: {
        type: "object",
        properties: {
          id: { type: "integer", example: 1 },
          name: { type: "string", example: "Teclado Mecânico" },
          quantity: { type: "integer", example: 15 },
        },
      },
      CreateStockInput: {
        type: "object",
        required: ["name", "quantity"],
        properties: {
          name: { type: "string", example: "Mouse Gamer" },
          quantity: { type: "integer", example: 20 },
        },
      },
      Client: {
        type: "object",
        properties: {
          id: { type: "integer", example: 1 },
          name: { type: "string", example: "João Silva" },
          email: { type: "string", example: "joao@email.com" },
        },
      },
      CreateClientInput: {
        type: "object",
        required: ["name", "email"],
        properties: {
          name: { type: "string", example: "Maria Oliveira" },
          email: { type: "string", example: "maria@email.com" },
        },
      },
      Sale: {
        type: "object",
        properties: {
          id: { type: "integer", example: 1 },
          client_id: { type: "integer", example: 1 },
          stock_id: { type: "integer", example: 2 },
          quantity: { type: "integer", example: 1 },
          order_date: { type: "string", format: "date-time" },
        },
      },
      CreateSaleInput: {
        type: "object",
        required: ["client_id", "stock_id", "quantity"],
        properties: {
          client_id: { type: "integer", example: 1 },
          stock_id: { type: "integer", example: 2 },
          quantity: { type: "integer", example: 1 },
        },
      },
    },
  },
};