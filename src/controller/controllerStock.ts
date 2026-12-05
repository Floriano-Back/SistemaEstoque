import type { Request, Response } from "express";
import { repositoryStock } from "../repositories/repositoryStock.js";

export const controllerStock = {
  async getAll(_req: Request, res: Response): Promise<void> {
    try {
      const items = await repositoryStock.findAll();
      res.status(200).json(items);
    } catch (error) {
      res.status(500).json({ error: "Erro ao buscar itens do estoque." });
    }
  },

  async getById(req: Request, res: Response): Promise<void> {
    try {
      const id = Number(req.params.id);
      if (isNaN(id)) {
        res.status(400).json({ error: "ID inválido." });
        return;
      }

      const item = await repositoryStock.findById(id);
      if (!item) {
        res.status(404).json({ error: "Item não encontrado." });
        return;
      }

      res.status(200).json(item);
    } catch (error) {
      res.status(500).json({ error: "Erro interno no servidor." });
    }
  },

  async create(req: Request, res: Response): Promise<void> {
    try {
      const { name, quantity } = req.body;
      if (!name || typeof quantity !== "number" || quantity < 0) {
        res.status(400).json({ error: "Nome e quantidade válida são obrigatórios." });
        return;
      }

      const existing = await repositoryStock.findByName(name);
      if (existing) {
        res.status(409).json({ error: "Já existe um item com esse nome." });
        return;
      }

      const newItem = await repositoryStock.create({ name, quantity });
      res.status(201).json(newItem);
    } catch (error) {
      res.status(500).json({ error: "Erro ao criar item." });
    }
  },

  async updateQuantity(req: Request, res: Response): Promise<void> {
    try {
      const id = Number(req.params.id);
      const { quantity } = req.body;

      if (isNaN(id) || typeof quantity !== "number" || quantity < 0) {
        res.status(400).json({ error: "ID ou quantidade inválidos." });
        return;
      }

      const updated = await repositoryStock.updateQuantity(id, quantity);
      if (!updated) {
        res.status(404).json({ error: "Item não encontrado." });
        return;
      }

      res.status(200).json(updated);
    } catch (error) {
      res.status(500).json({ error: "Erro ao atualizar quantidade." });
    }
  },

  async delete(req: Request, res: Response): Promise<void> {
    try {
      const id = Number(req.params.id);
      if (isNaN(id)) {
        res.status(400).json({ error: "ID inválido." });
        return;
      }

      const deleted = await repositoryStock.deleteById(id);
      if (!deleted) {
        res.status(404).json({ error: "Item não encontrado." });
        return;
      }

      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Erro ao deletar item." });
    }
  }
};