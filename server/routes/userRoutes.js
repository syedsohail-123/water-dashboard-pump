import { Router } from "express";
import { verifyAuth } from "../middlewares/auth.js";
import { getAllOrgsOfUser } from "../controllers/User.js";

const router = Router();

router.get("/getOrgsUser",verifyAuth,getAllOrgsOfUser)



export default router;