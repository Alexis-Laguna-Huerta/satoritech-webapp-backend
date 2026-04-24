import express from "express";
const router = express.Router();

import * as clientController from "./clients/controller";


//CLIENTS
router.post("/clients/create", clientController.createClientController);
router.get("/clients/get-all", clientController.getClientsController);
router.delete("/clients/delete/:id", clientController.deleteClientController);
router.get("/clients/get/:id", clientController.getByIdClientController);
router.put("/clients/update", clientController.updateClientController);


export { router };
