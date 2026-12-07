import express from "express";
import {
  createUser,
  getUserDetails,
  loginUser,
  logoutUser,
} from "../controllers/user.controllers.js";
import { isAuthenticated } from "../middlewares/isAuthenticated.js";

const userRouter = express.Router();

userRouter.post("/signin", createUser);
userRouter.post("/login", loginUser);
userRouter.post("/logout", logoutUser);
userRouter.get("/me",isAuthenticated,getUserDetails);

export default userRouter;
