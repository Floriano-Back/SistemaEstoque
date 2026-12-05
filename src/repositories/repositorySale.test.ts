import { describe, it, expect, beforeEach, afterAll } from "vitest";
import { pool } from "../configs/db.js";
import { repositorySale } from "./repositorySale.js";

describe("repositorySale (Integração)", () => {
  let clientId: number;
  let stockId: number;

  beforeEach(async () => {
    await pool.query("TRUNCATE TABLE sales, client, stock RESTART IDENTITY CASCADE");

    const clientRes = await pool.query<{ id: number }>(
      "INSERT INTO client (name, email) VALUES ($1, $2) RETURNING id",
      ["Cliente Teste", "cliente@teste.com"]
    );
    clientId = clientRes.rows[0]!.id;

    const stockRes = await pool.query<{ id: number }>(
      "INSERT INTO stock (name, quantity) VALUES ($1, $2) RETURNING id",
      ["Teclado Mecânico", 10]
    );
    stockId = stockRes.rows[0]!.id;
  });

  afterAll(async () => {
    await pool.end();
  });

  describe("create", () => {
    it("deve registrar a venda e descontar a quantidade do estoque", async () => {
      const sale = await repositorySale.create({
        client_id: clientId,
        stock_id: stockId,
        quantity: 3
      });

      expect(sale).toMatchObject({
        id: 1,
        client_id: clientId,
        stock_id: stockId,
        quantity: 3
      });
      expect(sale.order_date).toBeInstanceOf(Date);

      const stockCheck = await pool.query<{ quantity: number }>(
        "SELECT quantity FROM stock WHERE id = $1",
        [stockId]
      );
      expect(stockCheck.rows[0]?.quantity).toBe(7);
    });

    it("deve lançar erro e fazer ROLLBACK se a quantidade em estoque for insuficiente", async () => {
      await expect(
        repositorySale.create({
          client_id: clientId,
          stock_id: stockId,
          quantity: 15,
        })
      ).rejects.toThrow("Quantidade insuficiente em estoque.");

      const stockCheck = await pool.query<{ quantity: number }>(
        "SELECT quantity FROM stock WHERE id = $1",
        [stockId]
      );
      expect(stockCheck.rows[0]?.quantity).toBe(10);

      const salesCheck = await pool.query("SELECT * FROM sales");
      expect(salesCheck.rowCount).toBe(0);
    });

    it("deve lançar erro e fazer ROLLBACK se o produto não existir no estoque", async () => {
      await expect(
        repositorySale.create({
          client_id: clientId,
          stock_id: 9999,
          quantity: 1,
        })
      ).rejects.toThrow("Produto não encontrado no estoque.");

      const salesCheck = await pool.query("SELECT * FROM sales");
      expect(salesCheck.rowCount).toBe(0);
    });
  });

  describe("findAll", () => {
    it("deve retornar todas as vendas ordenadas da mais recente para a mais antiga", async () => {
      await repositorySale.create({
        client_id: clientId,
        stock_id: stockId,
        quantity: 2,
      });

      await new Promise((resolve) => setTimeout(resolve, 10));

      await repositorySale.create({
        client_id: clientId,
        stock_id: stockId,
        quantity: 4,
      });

      const sales = await repositorySale.findAll();

      expect(sales).toHaveLength(2);

      expect(sales[0]?.quantity).toBe(4);
      expect(sales[1]?.quantity).toBe(2);
    });
  });
});