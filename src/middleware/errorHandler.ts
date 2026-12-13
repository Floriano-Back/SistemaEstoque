import type { NextFunction, Request, Response } from "express";
import { AppError } from "../errors/AppError.js";

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  // 1. Erros conhecidos da aplicação (AppError)
  if (err instanceof AppError) {
    res.status(err.statusCode).json({ error: err.message });
    return;
  }

  if (err instanceof SyntaxError && "body" in err) {
    res.status(400).json({ error: "JSON inválido." });
    return;
  }

  // 2. Erros específicos do PostgreSQL (ex: violação de chave única ou foreign key)
  if (typeof err === "object" && err !== null && "code" in err) {
    const pgError = err as { code: string };

    if (pgError.code === "23505") {
      res.status(409).json({ error: "Registro duplicado (violação de unicidade)." });
      return;
    }

    if (pgError.code === "23503") {
      res.status(400).json({ error: "Referência inválida: registro relacionado não existe." });
      return;
    }

    if (pgError.code === "23503") {
      res.status(409).json({ error: "Operação bloqueada: existem registros relacionados." });
      return;
    }
  }

  // 3. Erros inesperados (não vaza detalhes internos para o cliente)
  console.error("Erro interno não tratado:", err);
  res.status(500).json({ error: "Erro interno no servidor." });
}