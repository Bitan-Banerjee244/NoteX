import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import morgan from "morgan";
import "dotenv/config";
import userRouter from "./routes/user.route.js";
import dns from "node:dns";
import cookieParser from "cookie-parser";
import taskRouter from "./routes/todo.route.js";

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const app = express();
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  }),
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(morgan("dev"));
app.use(cookieParser());

// Routes
app.use("/api/v1", userRouter);
app.use("/api/v1", taskRouter);

app.get("/health", (req, res) => {
  return res.json({ status: "ok", success: true });
});

export default app;
