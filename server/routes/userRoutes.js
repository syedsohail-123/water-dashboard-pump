import { Router } from "express";
import { verifyAuth } from "../middlewares/auth.js";
import { acceptInvite, getAllOrgsOfUser, inviteUser, removeUser, updateAccess } from "../controllers/User.js";

const router = Router();

router.get("/getOrgsUser",verifyAuth,getAllOrgsOfUser)

// add middler var for root & admin only
router.post("/inviteUser",inviteUser)
router.delete("/removeUser",removeUser)
router.put("/updateAccess",updateAccess)
router.put("/acceptInvite",verifyAuth,acceptInvite)

export default router;