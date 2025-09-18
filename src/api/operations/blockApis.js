import toast from "react-hot-toast";
import { deviceEndpoints } from "..";
import { apiClient } from "../httpClient";

const {
    CREATE_BLOCK_API,
    UPDATE_BLOCK_API,
    DELETE_BLOCK_API,
    GET_BLOCKS_OF_ORGID,
    GET_BLOCK_BY_ID
} = deviceEndpoints


//   UPDATE_BLOCK_API: BASE_URL+"/device/block/updateBlock",
export const updateBlock = async (data)=>{
    const toastId = toast.loading("Loading...");
    let result = null;
    try {
        const res = await apiClient("POST",UPDATE_BLOCK_API,data);
        console.log("RESp: ",res);
        if(!res.data.success){
            toast.error(res.data.message);
            return;
        }
        result = res.data.blocks;
        toast.success(res.data.message);
    } catch (error) {
         console.log("Error in getall getDeviceParets for org ",error);
        toast.error(error.response.data.message);
    }

    toast.dismiss(toastId);
    return result;
}
//     CREATE_BLOCK_API: BASE_URL+"/device/block/deleteBlock",
export const createBlock = async (data,token)=>{
    const toastId = toast.loading("Loading...");
    let result = null;
    try {
        const res = await apiClient("POST",CREATE_BLOCK_API,data,
            {
            Authorization:`Bearer ${token}`,
        }
        );
        console.log("RESp: ",res);
        if(!res.data.success){
            toast.error(res.data.message);
            return;
        }
        result = res.data.block;
        toast.success(res.data.message);
    } catch (error) {
         console.log("Error in getall getDeviceParets for org ",error);
        toast.error(error.response.data.message);
    }

    toast.dismiss(toastId);
    return result;
}
//     DELETE_BLOCK_API: BASE_URL+"/device/block/deleteBlock",
export const deleteBlock = async (data)=>{
    const toastId = toast.loading("Loading...");
    let result = null;
    try {
        const res = await apiClient("POST",DELETE_BLOCK_API,data);
        console.log("RESp: ",res);
        if(!res.data.success){
            toast.error(res.data.message);
            return;
        }
        result = res.data.blocks;
        toast.success(res.data.message);
    } catch (error) {
         console.log("Error in getall getDeviceParets for org ",error);
        toast.error(error.response.data.message);
    }

    toast.dismiss(toastId);
    return result;
}
//     GET_BLOCK_BY_ID: BASE_URL+"/device/block/deleteBlock",
export const getBlockById = async (data)=>{
    const toastId = toast.loading("Loading...");
    let result = null;
    try {
        const res = await apiClient("POST",GET_BLOCK_BY_ID,data);
        console.log("RESp: ",res);
        if(!res.data.success){
            toast.error(res.data.message);
            return;
        }
        result = res.data.blocks;
        toast.success(res.data.message);
    } catch (error) {
         console.log("Error in getall getDeviceParets for org ",error);
        toast.error(error.response.data.message);
    }

    toast.dismiss(toastId);
    return result;
}
//     GET_BLOCKS_OF_ORGID
export const getBlocksOfOrgId = async (org_id)=>{
    const toastId = toast.loading("Loading...");
    let result = null;
    try {
        const res = await apiClient("POST",GET_BLOCKS_OF_ORGID,{org_id});
        console.log("RESp: ",res);
        if(!res.data.success){
            toast.error(res.data.message);
            return;
        }
        result = res.data.blocks;
        console.log("BLock: ",result)
        toast.success(res.data.message);
    } catch (error) {
         console.log("Error in getall getDeviceParets for org ",error);
        toast.error(error.response.data.message);
    }

    toast.dismiss(toastId);
    return result;
}
