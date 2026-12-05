import { pool } from "../configs/db.js";

export interface Sale {
  id: number;
  client_id: number;
  stock_id: number;
  quantity: number;
  order_date: Date;
}

export interface CreateSaleInput {
  client_id: number;
  stock_id: number;
  quantity: number;
}

export const repositorySale = {
  async findAll(): Promise<Sale[]> {
    const result = await pool.query<Sale>("SELECT * FROM sales ORDER BY order_date DESC");
    return result.rows;
  },

  async create(input: CreateSaleInput): Promise<Sale> {
    const client = await pool.connect();

    try {
      await client.query("BEGIN");

      const stockRes = await client.query<{ quantity: number }>(
        "SELECT quantity FROM stock WHERE id = $1 FOR UPDATE", [input.stock_id]);

      const product = stockRes.rows[0];
      if (!product) {
        throw new Error("Produto não encontrado no estoque.");
      }

      if (product.quantity < input.quantity) {
        throw new Error("Quantidade insuficiente em estoque.");
      }

      await client.query(
        "UPDATE stock SET quantity = quantity - $1 WHERE id = $2", [input.quantity, input.stock_id]);

      const saleRes = await client.query<Sale>(
        `INSERT INTO sales (client_id, stock_id, quantity)
         VALUES ($1, $2, $3)
         RETURNING id, client_id, stock_id, quantity, order_date`, [input.client_id, input.stock_id, input.quantity] );

      await client.query("COMMIT");

      const createdSale = saleRes.rows[0];
      if (!createdSale) {
        throw new Error("Falha ao registrar venda.");
      }
      return createdSale;

    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  }
};