import type { Request, Response } from "express";
import { repositoryClient } from "../repositories/repositoryClient.js";

export const controllerClient = {
  async getAll(_req: Request, res: Response): Promise<void> {
    try {
      const clients = await repositoryClient.findAll();
      res.status(200).json(clients);
    } catch (error) {
      res.status(500).json({ error: "Erro ao listar clientes." });
    }
  },

  async getId(req: Request, res: Response): Promise<void> {
    try {
      const id = Number(req.params.id);
      if (isNaN(id)) {
        res.status(400).json({ error: "ID inválido." });
        return;
      }

      const item = await repositoryClient.findbyId(id);
      if (!item) {
        res.status(404).json({ error: "Cliente não encontrado." });
        return;
      }

      res.status(200).json(item);
    } catch (error) {
      res.status(500).json({ error: "Erro interno no servidor." });
    }
  },

  async create(req: Request, res: Response): Promise<void> {
    try {
      const { name, email } = req.body;
      if (!name || !email) {
        res.status(400).json({ error: "Nome e e-mail são obrigatórios." });
        return;
      }

      const emailExists = await repositoryClient.findbyEmail(email);
      if (emailExists) {
        res.status(409).json({ error: "E-mail já cadastrado." });
        return;
      }

      const client = await repositoryClient.create({ name, email });
      res.status(201).json(client);
    } catch (error) {
      res.status(500).json({ error: "Erro ao cadastrar cliente." });
    }
  },

  async update(req: Request, res: Response): Promise<void> {
    try {
      const id = Number(req.params.id);
      const { name, email } = req.body;

      if (isNaN(id) || typeof name !== "string" || !name.trim() || typeof email !== "string" || !email.trim()) {
        res.status(400).json({ error: "Nome ou e-mail inválidos." });
        return;
      }

      const updated = await repositoryClient.update(id, name.trim(), email.trim());
      if (!updated) {
        res.status(404).json({ error: "Cliente não encontrado." });
        return;
      }

      res.status(200).json(updated);
    } catch (error) {
      res.status(500).json({ error: "Erro ao atualizar cliente." });
    }
  },

  async delete (req: Request, res: Response): Promise<void> {
    try{
      const id = Number(req.params.id);
      if (isNaN(id)) {
        res.status(400).json({ error: "ID inválido." });
        return;
      }

      const deleted = await repositoryClient.deletebyId(id);
      if (!deleted) {
        res.status(404).json({ error: "Cliente não encontrado." });
        return;
      }

      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Erro ao deletar o cliente." });
    }
  }
}
