import { Router } from "express";
import { deviceCreate, deviceRegister, getDevicesByOrgId, getPendingDevices } from "../controllers/Device.js";
import { verifyAuth } from "../middlewares/auth.js";

const router = Router();

router.post("/create",verifyAuth, deviceCreate)
router.post("/register",verifyAuth, deviceRegister)
router.post("/getOrgDevices",verifyAuth,getDevicesByOrgId)
router.get("/getPendingDevices",getPendingDevices)
export default router;