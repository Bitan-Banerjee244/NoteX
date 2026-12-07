import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import morgan from "morgan";
import "dotenv/config";
import userRouter from "./routes/user.route.js";
import dns from "node:dns";
import cookieParser from "cookie-parser"

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(morgan("dev"));
app.use(cookieParser())

// Routes
app.use("/api/v1", userRouter);

app.get("/health", (req, res) => {
  return res.json({ status: "ok", success: true });
});

export default app;
