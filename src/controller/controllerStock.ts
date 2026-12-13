import type { Request, Response } from "express";
import { repositoryStock } from "../repositories/repositoryStock.js";
import { AppError } from "../errors/AppError.js";

export const controllerStock = {
  async getAll(_req: Request, res: Response): Promise<void> {
    const items = await repositoryStock.findAll();
    res.status(200).json(items);
  },

  async getById(req: Request, res: Response): Promise<void> {
    const id = Number(req.params.id);
    if (isNaN(id)) {
      throw new AppError("ID inválido.", 400);
    }

    const item = await repositoryStock.findById(id);
    if (!item) {
      throw new AppError("Item não encontrado.", 404);
    }

    res.status(200).json(item);
  },

  async create(req: Request, res: Response): Promise<void> {
    const { name, quantity } = req.body ?? {};
    if (!name || !Number.isInteger(quantity) || quantity < 0) {
      throw new AppError("Nome e quantidade válida são obrigatórios.", 400);
    }

    const existing = await repositoryStock.findByName(name);
    if (existing) {
      throw new AppError("Já existe um item com esse nome.", 409);
    }

    const newItem = await repositoryStock.create({ name, quantity });
    res.status(201).json(newItem);
  },

  async updateQuantity(req: Request, res: Response): Promise<void> {
    const id = Number(req.params.id);
    const { quantity } = req.body ?? {};

    if (isNaN(id) || !Number.isInteger(quantity) || quantity < 0) {
      throw new AppError("ID ou quantidade inválidos.", 400);
    }

    const updated = await repositoryStock.updateQuantity(id, quantity);
    if (!updated) {
      throw new AppError("Item não encontrado.", 404);
    }

    res.status(200).json(updated);
  },

  async delete(req: Request, res: Response): Promise<void> {
    const id = Number(req.params.id);
    if (isNaN(id)) {
      throw new AppError("ID inválido.", 400);
    }

    const deleted = await repositoryStock.deleteById(id);
    if (!deleted) {
      throw new AppError("Item não encontrado.", 404);
    }

    res.status(204).send();
  },
};