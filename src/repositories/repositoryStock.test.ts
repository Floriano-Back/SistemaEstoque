import { describe, it, expect, beforeEach, afterAll } from "vitest";
import { repositoryStock } from './repositoryStock.js';
import { pool } from   '../configs/db.js';

describe("repositoryStock (Integração com o banco de dados)", () => {
  beforeEach(async () => {
    await pool.query("TRUNCATE TABLE stock RESTART IDENTITY CASCADE");
  });

  afterAll(async () => {
    await pool.end();
  });

  it("Deve criar e buscar um item por ID", async () => {
    const created = await repositoryStock.create({ name: "Teclado", quantity: 10 });
    expect(created.id).toBe(1);

    const found = await repositoryStock.findById(created.id);
    expect(found).toEqual(created);
  });

  it("Deve listar todos os itens ordenados por ID", async () => {
    await repositoryStock.create({ name: "Item 1", quantity: 5 });
    await repositoryStock.create({ name: "Item 2", quantity: 8 });

    const itens = await repositoryStock.findAll();
    expect(itens).toHaveLength(2);
    expect(itens[0]?.name).toBe("Item 1");
  });

  it("Deve buscar um item pelo nome", async () => {
    await repositoryStock.create({ name: "Monitor", quantity: 3 });

    const found = await repositoryStock.findByName("Monitor");
    expect(found?.quantity).toBe(3);
  });

  it("Deve atualizar a quantidade de um item", async () => {
    const created = await repositoryStock.create({ name: "Mouse", quantity: 4 });

    const updated = await repositoryStock.updateQuantity(created.id, 20);
    expect(updated?.quantity).toBe(20);
  });

  it("Deve deletar um item pelo ID", async () => {
    const created = await repositoryStock.create({ name: "Cabo HDMI", quantity: 12 });

    const deleted = await repositoryStock.deleteById(created.id);
    expect(deleted).toBe(true);

    const found = await repositoryStock.findById(created.id);
    expect(found).toBeNull();
  });
});