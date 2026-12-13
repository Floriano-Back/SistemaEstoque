import express from "express";
import swaggerUi from "swagger-ui-express";
import { swaggerDocument } from "./configs/swagger.js";
import { routerStock } from "./router/routerStock.js";
import { routerClient } from "./router/routerClient.js";
import { routerSale } from "./router/routerSale.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();
app.use(express.json());

// Rota da documentação Swagger
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use("/stock", routerStock);
app.use("/clients", routerClient);
app.use("/sales", routerSale);

app.use(errorHandler);

const PORT = process.env.SERVER_PORT;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
  console.log(`Documentação disponível em http://localhost:${PORT}/docs`);
});