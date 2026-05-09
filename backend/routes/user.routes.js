import express from "express";
import { getcurrentUser, updateProfile ,getOtherUsers} from "../controllers/user.controllers.js";
import isAuth from "../middlewares/isAuth.js";
import { upload } from "../middlewares/multer.js";

const userRouter = express.Router();

userRouter.get("/current", isAuth, getcurrentUser);
userRouter.get("/others", isAuth, getOtherUsers);
userRouter.put("/profile", isAuth,upload.single("image")  ,updateProfile);
export default userRouter;