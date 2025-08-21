import  {Router}  from "express";
import {getUsers, Login, NewUser, getSingleUser, DeleteUser} from "../controllers/user.controllers.js";

const userRoute = Router();

userRoute.get("/get-users", getUsers);
userRoute.get("/get-users/:id", getSingleUser);
userRoute.post("/users", NewUser);
userRoute.post("/login", Login);
userRoute.delete("/users/:id", DeleteUser);

export default userRoute;