import type { Request, Response } from "express";
import { repositoryClient } from "../repositories/repositoryClient.js";
import { AppError } from "../errors/AppError.js";

export const controllerClient = {
  async getAll(_req: Request, res: Response): Promise<void> {
    const clients = await repositoryClient.findAll();
    res.status(200).json(clients);
  },

  async getId(req: Request, res: Response): Promise<void> {
    const id = Number(req.params.id);
    if (isNaN(id)) {
      throw new AppError("ID inválido.", 400);
    }

    const item = await repositoryClient.findbyId(id);
    if (!item) {
      throw new AppError("Cliente não encontrado.", 404);
    }

    res.status(200).json(item);
  },

  async create(req: Request, res: Response): Promise<void> {
    const { name, email } = req.body ?? {};
    if (!name || !email) {
      throw new AppError("Nome e e-mail são obrigatórios.", 400);
    }

    const emailExists = await repositoryClient.findbyEmail(email);
    if (emailExists) {
      throw new AppError("E-mail já cadastrado.", 409);
    }

    const client = await repositoryClient.create({ name, email });
    res.status(201).json(client);
  },

  async update(req: Request, res: Response): Promise<void> {
    const id = Number(req.params.id);
    const { name, email } = req.body ?? {};

    if (isNaN(id) || typeof name !== "string" || !name.trim() || typeof email !== "string" || !email.trim()) {
      throw new AppError("Nome ou e-mail inválidos.", 400);
    }

    const updated = await repositoryClient.update(id, name.trim(), email.trim());
    if (!updated) {
      throw new AppError("Cliente não encontrado.", 404);
    }

    res.status(200).json(updated);
  },

  async delete(req: Request, res: Response): Promise<void> {
    const id = Number(req.params.id);
    if (isNaN(id)) {
      throw new AppError("ID inválido.", 400);
    }

    const deleted = await repositoryClient.deletebyId(id);
    if (!deleted) {
      throw new AppError("Cliente não encontrado.", 404);
    }

    res.status(204).send();
  },
};