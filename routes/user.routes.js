import  {Router}  from "express";
import {getUsers, Login, NewUser, getSingleUser} from "../controllers/user.controllers.js";

const userRoute = Router();

userRoute.get("/get-users", getUsers);
userRoute.get("/get-users/:id", getSingleUser);
userRoute.post("/users", NewUser);
userRoute.post("/login", Login);

export default userRoute;