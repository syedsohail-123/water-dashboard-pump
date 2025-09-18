import { Router } from "express";
import { deviceCreate, deviceDelete, deviceRegister, deviceUpdate, getDeviceParents, getDevicesByOrgId, getPendingDevices } from "../controllers/Device.js";
import { verifyAuth } from "../middlewares/auth.js";
import { createBlock, deleteBlock, getBlockById, getBlocksOfOrgId, updateBlock } from "../controllers/Block.js";

const router = Router();

router.post("/create",verifyAuth, deviceCreate)
router.post("/register",verifyAuth, deviceRegister)
router.post("/getOrgDevices",verifyAuth,getDevicesByOrgId)
router.post("/getPendingDevices",getPendingDevices)
router.post("/getDeviceParents",getDeviceParents)
router.put("/updateDevice",verifyAuth,deviceUpdate)
router.delete("/deleteDevice",verifyAuth,deviceDelete)
// block routes
router.put("/block/updateBlock",updateBlock)
router.delete("/block/deleteBlock",deleteBlock)
router.post("/block/createBlock",createBlock)
router.post("/block/getBlockById",getBlockById)
router.post("/block/getBlocksOfOrgId",getBlocksOfOrgId)
export default router;