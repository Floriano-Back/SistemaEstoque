import { Router } from "express";
import { controllerClient } from "../controller/controllerClient.js";

const routerClient = Router();

routerClient.get("/", controllerClient.getAll);
routerClient.get("/:id", controllerClient.getId);
routerClient.post("/", controllerClient.create);
routerClient.patch("/:id", controllerClient.update);
routerClient.delete("/:id", controllerClient.delete);

export { routerClient };