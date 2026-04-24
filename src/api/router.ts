import express from "express";
const router = express.Router();

import * as formController from "./form/controller";


//WELCOME FORM
router.post("/welcome-form/send-name", formController.sendWelcomeFormController);


export { router };
