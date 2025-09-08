import express from "express";
import urlRouter from "./routes/url.route.js";
import { redirectShortUrl } from "./controllers/url.controller.js";
import { requestLogger } from "./middleware/logger.js";
import { errorHandler } from "./middleware/erroHandler.js";
import helmet from "helmet";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(helmet());
app.use(cors());

app.use(requestLogger);

app.use("/shorturls", urlRouter);
app.get("/:shortcode", redirectShortUrl);
app.get("/health", (req, res) => res.status(200).json({ ok: true }));

app.use(errorHandler);

export default app;
