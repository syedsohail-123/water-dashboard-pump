import { Router } from "express";
import { createOrg, deleteOrg, getAllUsersForOrg, getSingleOrg, updateOrg } from "../controllers/Org.js";
import { verifyAuth } from "../middlewares/auth.js";

const router = Router();

// create org
router.post("/", verifyAuth,createOrg)
router.get("/:org_id",getSingleOrg)
router.put("/",updateOrg)
router.delete("/:org_id",deleteOrg)
// add verify auth and root or admin permit 
router.get('/:org_id/users', verifyAuth,getAllUsersForOrg);



export default router;