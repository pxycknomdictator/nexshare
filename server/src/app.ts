import cors from "cors";
import helmet from "helmet";
import express from "express";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { rateLimit } from "express-rate-limit";
import { CORS_OPTIONS, GLOBAL_LIMITER } from "@/constant";

const app = express();
const fileRoute = dirname(fileURLToPath(import.meta.url));
const staticAssets = join(fileRoute, "..", "public");

app.use(cors(CORS_OPTIONS));
app.use(helmet());
app.use(rateLimit(GLOBAL_LIMITER));
app.use(express.static(staticAssets));
app.use(express.json({ limit: "20mb" }));
app.use(express.urlencoded({ limit: "20mb", extended: true }));

export { app };
