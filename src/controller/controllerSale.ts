import type { Request, Response } from "express";
import { repositorySale } from "../repositories/repositorySale.js";
import { AppError } from "../errors/AppError.js";

export const controllerSale = {
  async getAll(_req: Request, res: Response): Promise<void> {
    const sales = await repositorySale.findAll();
    res.status(200).json(sales);
  },

  async create(req: Request, res: Response): Promise<void> {
    const { client_id, stock_id, quantity } = req.body ?? {};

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
      throw new AppError(
        "Dados da venda inválidos. Informe IDs e quantidade inteiros positivos.",
        400
      );
    }

    const sale = await repositorySale.create({ client_id, stock_id, quantity });
    res.status(201).json(sale);
  },
};