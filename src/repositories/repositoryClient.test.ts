import { describe, it, expect, beforeEach, afterAll } from "vitest";
import { repositoryClient} from './repositoryClient.js';
import { pool } from '../configs/db.js';
import { createDebugger } from "vitest/node";

describe("repositoryClient (Integração com o banco de dados)", () => {
    beforeEach(async ()=> {
        await pool.query("TRUNCATE TABLE client RESTART IDENTITY CASCADE");
    });

    afterAll(async () => {
        await pool.end();
    });

    it("Deve criar um cliente e listar todos os clintes ordenados por ID", async () => {
       const created = await repositoryClient.create({name: "Floriano", email: "floriano@email.com"})
        expect(created.id).toBe(1);

        const found = await repositoryClient.findbyId(created.id);
        expect(found).toEqual(created);
    });

   it("Deve buscar clintes por ID", async () =>{
        await repositoryClient.create({ name: "Otavio", email: "otavio@email.com" });
        await repositoryClient.create({ name: "Bruno", email: "bruno@email.com" });

        const client = await repositoryClient.findAll();
        expect(client).toHaveLength(2);
        expect(client[0]?.name).toBe("Otavio");
    });
    
    it("Deve deletar os clintes", async () => {
        const created = await repositoryClient.create({ name: "Wilson", email: "wilson@email.com"});

        const deleted = await repositoryClient.deletebyId(created.id);
        expect(deleted).toBe(true);

        const found = await repositoryClient.findbyId(created.id);
        expect(found).toBeNull();
    });
});