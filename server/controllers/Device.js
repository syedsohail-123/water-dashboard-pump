import { v4 as uuidv4 } from "uuid";
import { DeviceRepository, DeviceTokenRepository } from "../models/Models.js";
import { deviceStatus } from "../utils/constants.js";

export const getDevicesByOrgId = async (req, res) => {
  try {
    console.log("Device getDevicesByOrgId");
    const { org_id} = req.body;
    if(!org_id){
      return res.status(400).json({
      success: false,
      message: "Org is missing!",
    });
    }

    const devices = await DeviceRepository.getByField("org_id",org_id);
    console.log("Devices: ",devices)
    return res.status(200).json({
      success: true,
      message: "Device by "+org_id,
      devices
    });
  } catch (error) {
    console.error("Error in device-create-b: ", error);
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const getPendingDevices = async (req, res) => {
  try {
    console.log("Device getPendingDevice");
    const { org_id} = req.body;

    if(!org_id){
      return res.status(400).json({
      success: false,
      message: "Org is missing!",
    });
    }

    const pendingDevices = await DeviceTokenRepository.getByField("used",false);
    console.log("Pending devie: " ,pendingDevices)
    return res.status(200).json({
      success: true,
      message: "Successfull pending devices get",
      devices:pendingDevices
    });
  } catch (error) {
    console.error("Error in device-getPendingDevice-b: ", error);
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
export const deviceCreate = async (req, res) => {
  try {
    console.log("Device create");
    const { device_type, org_id } = req.body;
    const { email } = req.user;

    if (!device_type || !org_id) {
      return res.status(404).json({
        success: false,
        message: "Some params missing!",
      });
    }
    const device_id = uuidv4();
    const token_id = uuidv4();

    // save to devicetable
    const newDevice = await DeviceRepository.create({
      org_id,
      device_id,
      device_type,
      status: deviceStatus.PENDING,
      created_by: email,
      created_at: new Date().toISOString(),
    });
    console.log("Device : ", newDevice);

    //2. save to device token table
    const newTokenEntry = await DeviceTokenRepository.create({
      token_id,
      device_id,
      org_id,
      used: false,
      created_at: new Date().toISOString(),
    });
    console.log("New Token: ", newTokenEntry);
    // 3. get all device of org_id
    const devices = await DeviceRepository.getByField("org_id",org_id)
    return res.status(201).json({
      success: true,
      message: "Devices created",
      devices,
      token:newTokenEntry
    });
  } catch (error) {
    console.error("Error in device-create-b: ", error);
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const deviceRegister = async (req, res) => {
  try {
    console.log("Device register");
    const { token_id ,device_name,block_no, parent_id} = req.body;
    const {email} = req.user;

    if (!token_id) {
      return res.status(404).json({
        success: false,
        message: "device token not found",
      });
    }

    // 1. Fetch token
    const tokenResult =  await DeviceTokenRepository.getById({ token_id });

    if (!tokenResult) {
      return res.status(404).json({
        success: false,
        message: "Invalid token",
      });
    }
    console.log("dd1")

    // check if used
    if (tokenResult.used) {
      return res.status(404).json({
        success: false,
        message: "Token already used",
      });
    }
    console.log("dd2")
    const device_id = tokenResult.device_id;
    const org_id = tokenResult.org_id;
    // update device
    const updateDevice = await DeviceRepository.update({org_id,device_id},{
        status:deviceStatus.ACTIVE,
        activated_at: new Date().toISOString(),
        activated_by:email,
        device_name,
        parent_id

    })
    console.log("dd3")
    // update token
    const token = await DeviceTokenRepository.update(
      { token_id },
      { used: true, used_at: new Date().toISOString() }
    );
     console.log("DEvice update: ",updateDevice);
     console.log("token updated: ",token);

     // get all devices by org_id
     const devices = await DeviceRepository.getByField("org_id",org_id)
    return res.status(200).json({
      success: true,
      message: "Device registered",
      devices
    });
  } catch (error) {
    console.error("Error in device-register-b: ", error);
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
