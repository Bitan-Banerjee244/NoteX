import express from "express";
import {
  createTask,
  deleteTask,
  getAllTasks,
  getTask,
  updateTask,
} from "../controllers/todo.controllers.js";
import { isAuthenticated } from "../middlewares/isAuthenticated.js";

const taskRouter = express.Router();

taskRouter.post("/createtask", isAuthenticated, createTask);
taskRouter.get("/gettask/:id", isAuthenticated, getTask);
taskRouter.put("/updatetask/:id", isAuthenticated, updateTask);
taskRouter.delete("/deletetask/:id", isAuthenticated, deleteTask);
taskRouter.get("/alltask", isAuthenticated, getAllTasks);

export default taskRouter;
