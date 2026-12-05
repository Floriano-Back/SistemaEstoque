import { pool } from '../configs/db.js';

export interface StockItem{
  id: number;
  name: string;
  quantity: number;
}

export interface CreateStockInput{
  name: string;
  quantity: number;
}

export const repositoryStock = {

  async findAll(): Promise<StockItem[]> {
    const result = await pool.query<StockItem>(
      "SELECT * FROM stock ORDER BY id ASC");
    return result.rows;
  },

  async findById(id: number): Promise<StockItem | null> {
    const result = await pool.query<StockItem>(
      "SELECT * FROM stock WHERE id = $1", [id]);
    return result.rows[0] ?? null;
  },

    async findByName(name: string): Promise<StockItem | null> {
    const result = await pool.query<StockItem>(
      "SELECT * FROM stock WHERE name = $1", [name]);
    return result.rows[0] ?? null;
  },

  async create(input: CreateStockInput): Promise<StockItem> {
    const result = await pool.query<StockItem>(
      `INSERT INTO stock (name, quantity) VALUES ($1, $2) RETURNING id, name, quantity`, [input.name, input.quantity]);

    const created = result.rows[0];
    if (!created) {
      throw new Error("Falha ao inserir item no estoque.");}

    return created;
  },

  async updateQuantity(id: number, quantity: number): Promise<StockItem | null> {
    const result = await pool.query<StockItem>(
      `UPDATE stock SET quantity = $1 WHERE id = $2 RETURNING id, name, quantity`, [quantity, id]);

    return result.rows[0] ?? null;
  },

  async deleteById(id: number): Promise<boolean> {
    const result = await pool.query(
      "DELETE FROM stock WHERE id = $1", [id]);

    return (result.rowCount ?? 0) > 0;
  }
};