import toast from "react-hot-toast";
import { apiClient } from "../httpClient";
import { orgEndpoints } from "..";

const {
    CREATE_ORG,
    UPDATE_ORG,
    GET_ALL_USERS_FOR_ORG,
    GET_SINGLE_ORG,
    DELETE_ORG,
} = orgEndpoints;
// get all users for org
export const getAllUsersForOrg = async (org_id,token)=>{
    let result = null;

    const toastId = toast.loading("Loading...");
    console.log("ORG IN : ",org_id)
    const url = GET_ALL_USERS_FOR_ORG.replace(":org_id",org_id);
    console.log("Url: ",url);
    try {
        const res = await apiClient("GET",url,null,{
            Authorization:`Bearer ${token}`,
        })
        console.log("REs: getAll users ",res);
        if(!res.data.success){
            toast.error(res.data.message);
            return;
        }
        result = res.data.users;
        toast.success(res.data.message);
    } catch (error) {
        console.log("Error in getall users for org ",error);
        toast.error(error.response.data.message);
    }
    toast.dismiss(toastId);
    return result;
}

// CREATE_ORG,
export const createOrg = async (formData,token)=>{
    let result = null;

    const toastId = toast.loading("Loading...");
  
    console.log("Url: ",CREATE_ORG);
    try {
        const res = await apiClient("POST",CREATE_ORG,formData,{
            Authorization:`Bearer ${token}`,
        })
        console.log("REs: CREATE_ORG users ",res);
        if(!res.data.success){
            toast.error(res.data.message);
            return;
        }
        result = res.data.orgs;
        toast.success(res.data.message);
    } catch (error) {
        console.log("Error in CREATE_ORG ",error);
        toast.error(error.response.data.message);
    }
    toast.dismiss(toastId);
    return result;
}
// UPDATE_ORG,
export const updateOrg = async (org_id,token)=>{
    let result = null;

    const toastId = toast.loading("Loading...");
    UPDATE_ORG.replace(":org_id",org_id);
    console.log("Url: ",UPDATE_ORG);
    try {
        const res = await apiClient("PUT",UPDATE_ORG,null,{
            Authorization:`Bearer ${token}`,
        })
        console.log("REs: UPDATE_ORG users ",res);
        if(!res.data.success){
            toast.error(res.data.message);
            return;
        }
        result = res.data.orgs;
        toast.success(res.data.message);
    } catch (error) {
        console.log("Error in UPDATE_ORG ",error);
        toast.error(error.response.data.message);
    }
    toast.dismiss(toastId);
    return result;
}
// GET_SINGLE_ORG,
export const getSingleOrg = async (org_id,token)=>{
    let result = null;

    const toastId = toast.loading("Loading...");
    GET_SINGLE_ORG.replace(":org_id",org_id);
    console.log("Url: ",GET_SINGLE_ORG);
    try {
        const res = await apiClient("GET",GET_SINGLE_ORG,null,{
            Authorization:`Bearer ${token}`,
        })
        console.log("REs: GET_SINGLE_ORG users ",res);
        if(!res.data.success){
            toast.error(res.data.message);
            return;
        }
        result = res.data.orgs;
        toast.success(res.data.message);
    } catch (error) {
        console.log("Error in GET_SINGLE_ORG ",error);
        toast.error(error.response.data.message);
    }
    toast.dismiss(toastId);
    return result;
}

// DELETE_ORG
export const deleteOrg = async (org_id,token)=>{
    let result = null;

    const toastId = toast.loading("Loading...");
    DELETE_ORG.replace(":org_id",org_id);
    console.log("Url: ",DELETE_ORG);
    try {
        const res = await apiClient("DELETE",DELETE_ORG,null,{
            Authorization:`Bearer ${token}`,
        })
        console.log("REs: DELETE_ORG users ",res);
        if(!res.data.success){
            toast.error(res.data.message);
            return;
        }
        result = res.data.orgs;
        toast.success(res.data.message);
    } catch (error) {
        console.log("Error in DELETE_ORG ",error);
        toast.error(error.response.data.message);
    }
    toast.dismiss(toastId);
    return result;
}