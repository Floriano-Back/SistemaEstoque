import { Router } from "express";
import { controllerSale } from "../controller/controllerSale.js";

const routerSale = Router();

routerSale.get("/", controllerSale.getAll);
routerSale.post("/", controllerSale.create);

export { routerSale };