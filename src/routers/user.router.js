import express from "express";
import UserController from "../controllers/user.controller.js";
import { authorizationMiddleware } from "../middlewares/admin.middleware.js";

const userRouter = express.Router();
const userController = new UserController();

userRouter.get("/", (req, res) => {
  res.json("test user");
});
userRouter.post("/", userController.store);
userRouter.post("/resetElo", authorizationMiddleware, userController.resetElo);
userRouter.get("/getAllName", userController.getAllName);

export default userRouter;
