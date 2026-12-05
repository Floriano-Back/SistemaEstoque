import type { chai } from "vitest";
import { pool } from "../configs/db.js";
import { ForksPoolWorker } from "vitest/node";

export interface Client{
    id: number;
    name: string;
    email: string;
}

export interface createClient{
    name: string;
    email: string;
}

export const repositoryClient = {

    async create(input: createClient): Promise<Client> {
        const result = await pool.query<Client>(
            `INSERT INTO client (name, email) VALUES ($1, $2) RETURNING id, name, email`, [input.name, input.email]);

        const created = result.rows[0];
        if (!created) {
            throw new Error("Falha ao criar cliente.");}

    return created;
    },

    async findAll(): Promise<Client[]>{
        const result = await pool.query<Client>(
            "SELECT * FROM client ORDER BY id ASC");
        return result.rows;
    },

    async findbyId (id: number): Promise<Client | null> {
        const result = await pool.query<Client>(
            "SELECT * FROM client WHERE id = $1", [id]);
           
            return result.rows[0] ?? null;
    },

    async findbyName (name: string): Promise<Client | null> {
        const result = await pool.query<Client>(
            "SELECT * FROM client WHERE name = $1", [name]);
            
            return result.rows[0] ?? null;
    },

    async findbyEmail (email: string): Promise<Client | null> {
        const result = await pool.query<Client>(
            "SELECT * FROM client WHERE email = $1", [email]);
            
            return result.rows[0] ?? null;
    },

    async update (id: number, name: string, email: string): Promise<Client | null>{
        const result = await pool.query<Client>(
            "UPDATE client SET name = $1, email = $2 WHERE id = $3 RETURNING id, name, email", [name, email, id]);
            
            return result.rows[0] ?? null;    
    },

    async deletebyId (id: number): Promise<boolean>{
        const result = await pool.query<Client>(
           "DELETE FROM client WHERE id = $1", [id]);

        return (result.rowCount ?? 0) > 0;
    }
};