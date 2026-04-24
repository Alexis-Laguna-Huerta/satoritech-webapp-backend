require("dotenv").config();

import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import { createServer } from "http";

import { router } from "./api/router";
import { BaseError } from "./shared/classes/base-error";
import {
  ErrorHandler,
  buildErrorMessage,
} from "./shared/classes/error-handler";
import { logger } from "./shared/classes/logger";

// Initialize server
const app = express();
const port = process.env.PORT || 8080;
const errorHandler = new ErrorHandler(logger);

// Middleware
app.use(cors());
app.use(bodyParser.json({ limit: "70mb" }));
app.use(bodyParser.urlencoded({ limit: "70mb", extended: true }));
app.use("/api", router);
app.use(errorMiddleware);

// Create HTTP server for Socket.IO
const httpServer = createServer(app);

// Start server
httpServer.listen(port, () => {
  console.log(`Listening on http://localhost:${port}`);
});


// Middleware for errors
async function errorMiddleware(
  err: unknown,
  req: express.Request,
  res: express.Response,
  next: express.NextFunction
) {
  if (err instanceof BaseError) {
    res.status(err.httpCode).send(buildErrorMessage(err));
    return;
  }
  res.status(500).send(buildErrorMessage(err));
}
