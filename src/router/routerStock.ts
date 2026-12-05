import { Router } from "express";
import { controllerStock } from "../controller/controllerStock.js";

const routerStock = Router();

routerStock.get("/", controllerStock.getAll);
routerStock.get("/:id", controllerStock.getById);
routerStock.post("/", controllerStock.create);
routerStock.patch("/:id/quantity", controllerStock.updateQuantity);
routerStock.delete("/:id", controllerStock.delete);

export { routerStock };