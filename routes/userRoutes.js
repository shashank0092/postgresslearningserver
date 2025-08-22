import { Router } from "express";
import { addUser, getAllUsers } from "../controllers/userControllers.js";

const UserRouter = Router();

UserRouter.get("/getUser", getAllUsers);
UserRouter.post("/createUser", addUser);

export default UserRouter;
