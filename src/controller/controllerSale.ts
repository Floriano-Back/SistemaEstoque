import type { Request, Response } from "express";
import { repositorySale } from "../repositories/repositorySale.js";

export const controllerSale = {
  async getAll(_req: Request, res: Response): Promise<void> {
    try {
      const sales = await repositorySale.findAll();
      res.status(200).json(sales);
    } catch (error) {
      res.status(500).json({ error: "Erro ao listar vendas." });
    }
  },

  async create(req: Request, res: Response): Promise<void> {
    try {
      const { client_id, stock_id, quantity } = req.body;

      const isValidInput =
        typeof client_id === "number" &&
        Number.isInteger(client_id) &&
        client_id > 0 &&
        typeof stock_id === "number" &&
        Number.isInteger(stock_id) &&
        stock_id > 0 &&
        typeof quantity === "number" &&
        Number.isInteger(quantity) &&
        quantity > 0;

      if (!isValidInput) {
        res.status(400).json({
          error: "Dados da venda inválidos. Informe IDs e quantidade inteiros positivos.",
        });
        return;
      }

      const sale = await repositorySale.create({ client_id, stock_id, quantity });
      res.status(201).json(sale);
    } catch (error: unknown) {
      if (error instanceof Error) {

        if (error.message === "Quantidade insuficiente em estoque.") {
          res.status(409).json({ error: error.message });
          return;
        }

        if (
          error.message === "Produto não encontrado no estoque." ||
          error.message === "Cliente não encontrado."
        ) {
          res.status(404).json({ error: error.message });
          return;
        }
      }

      res.status(500).json({ error: "Erro interno ao processar venda." });
    }
  },
};