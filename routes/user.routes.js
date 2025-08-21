import  {Router}  from "express";
import {
    getUsers,
    Login,
    NewUser,
    getSingleUser,
    DeleteUser,
    UpdateUser
} from "../controllers/user.controllers.js";

const userRoute = Router();

userRoute.get("/get-users", getUsers);
userRoute.get("/get-users/:id", getSingleUser);
userRoute.post("/users", NewUser);
userRoute.post("/login", Login);
userRoute.delete("/users/:id", DeleteUser);
userRoute.put("/users/:id", UpdateUser);

export default userRoute;