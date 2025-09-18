import toast from "react-hot-toast";
import { deviceEndpoints } from "..";
import { apiClient } from "../httpClient";

const {
    DEVICE_CREATE,
    DEVICE_UPDATE,
    DEVICE_DELETE,
    DEVICE_REGISTER,
    GET_ORG_ALL_DEVICE,
    GET_DEVICE_PARENTS_API
} = deviceEndpoints

    // DEVICE_CREATE,
export const deviceCreate = async (org_id,device_type,token)=>{
    let result = null;

    const toastId = toast.loading("Loading...");
    console.log("ORG IN : ",org_id)
    try {
        const res = await apiClient("POST",DEVICE_CREATE,{
            org_id,device_type
        },{
            Authorization:`Bearer ${token}`,
        })
        console.log("REs: DEVICE_CREATE users ",res);
        if(!res.data.success){
            toast.error(res.data.message);
            return;
        }
        result = res.data.devices;
        toast.success(res.data.message);
    } catch (error) {
        console.log("Error in DEVICE_CREATE users for org ",error);
        toast.error(error.response.data.message);
    }
    toast.dismiss(toastId);
    return result;
}
//  DEVICE_UPDATE,
export const deviceUpdate = async (data,token)=>{
    let result = null;

    const toastId = toast.loading("Loading...");
    try {
        const res = await apiClient("PUT",DEVICE_UPDATE,data,{
            Authorization:`Bearer ${token}`,
        })
        console.log("REs: DEVICE_UPDATE users ",res);
        if(!res.data.success){
            toast.error(res.data.message);
            return;
        }
        result = res.data.devices;
        toast.success(res.data.message);
    } catch (error) {
        console.log("Error in DEVICE_UPDATE users for org ",error);
        toast.error(error.response.data.message);
    }
    toast.dismiss(toastId);
    return result;
}
//     DEVICE_DELETE,
export const deviceDelete = async (data,token)=>{
    let result = null;

    const toastId = toast.loading("Loading...");
  
    try {
        const res = await apiClient("DELETE",DEVICE_DELETE,data,{
            Authorization:`Bearer ${token}`,
        })
        console.log("REs: DEVICE_DELETE users ",res);
        if(!res.data.success){
            toast.error(res.data.message);
            return;
        }
        result = res.data.devices;
        toast.success(res.data.message);
    } catch (error) {
        console.log("Error in DEVICE_DELETE users for org ",error);
        toast.error(error.response.data.message);
    }
    toast.dismiss(toastId);
    return result;
}
    // DEVICE_REGISTER,
export const deviceRegister = async (data,token)=>{
    let result = null;

    const toastId = toast.loading("Loading...");
    try {
        const res = await apiClient("POST",DEVICE_REGISTER,data,{
            Authorization:`Bearer ${token}`,
        })
        console.log("REs: DEVICE_REGISTER users ",res);
        if(!res.data.success){
            toast.error(res.data.message);
            return;
        }
        result = res.data.devices;
        toast.success(res.data.message);
    } catch (error) {
        console.log("Error in DEVICE_REGISTER users for org ",error);
        toast.error(error.response.data.message);
    }
    toast.dismiss(toastId);
    return result;
}

    // GET_ORG_ALL_DEVICE
export const getOrgAllDevice = async (org_id,token)=>{
    let result = null;

    const toastId = toast.loading("Loading...");
    try {
        const res = await apiClient("POST",GET_ORG_ALL_DEVICE,{
            org_id
        },{
            Authorization:`Bearer ${token}`,
        })
        console.log("REs: getAll users ",res);
        if(!res.data.success){
            toast.error(res.data.message);
            return;
        }
        result = res.data.devices;
        toast.success(res.data.message);
    } catch (error) {
        console.log("Error in getall users for org ",error);
        toast.error(error.response.data.message);
    }
    toast.dismiss(toastId);
    return result;
}

// GET_DEVICE_PARENTS_API

export const getDeviceParents = async (data,token)=>{
    const toastId = toast.loading("Loading...");
    let result = null;
    try {
        const res = await apiClient("POST",GET_DEVICE_PARENTS_API,data,{
            Authorization:`Bearer ${token}`,
        });
        console.log("RESp: ",res);
        if(!res.data.success){
            toast.error(res.data.message);
            return;
        }
        result = res.data.devices;
        toast.success(res.data.message);
    } catch (error) {
         console.log("Error in getall getDeviceParets for org ",error);
        toast.error(error.response.data.message);
    }

    toast.dismiss(toastId);
    return result;
}