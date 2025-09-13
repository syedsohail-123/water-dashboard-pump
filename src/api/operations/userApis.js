import toast from "react-hot-toast";
import { userEndpoints } from "..";
import { apiClient } from "../httpClient";

const {
    GET_ALL_ORG_OF_USER,
    INVITE_USER_API,
    ACCEPT_INVITE_API,
    UPDATE_ACCESS_API,
    REMORE_USER_API,
} = userEndpoints;
//  GET_ALL_ORG_OF_USER
export const getAllOrgsOfUser = async (token)=>{
    let result = null;

    const toastId = toast.loading("Loading...");
    console.log("ALL org token:",token)
    try {
        const res = await apiClient("GET",GET_ALL_ORG_OF_USER,null,{
            Authorization:`Bearer ${token}`,
        })
        console.log("REs: GET_ALL_ORG_OF_USER users ",res);
        if(!res.data.success){
            toast.error(res.data.message);
            return;
        }
        result = res.data.orgs;
        toast.success(res.data.message);
    } catch (error) {
        console.log("Error in GET_ALL_ORG_OF_USER users for org ",error);
        toast.error(error.response.data.message);
    }
    toast.dismiss(toastId);
    return result;
}
// INVITE_USER_API
export const inviteUser = async (email,org_id,role,token)=>{
    let result = null;

    const toastId = toast.loading("Loading...");
    console.log("ALL org token:",token)
    try {
        const res = await apiClient("POST",INVITE_USER_API,{
            email,org_id,role
        },{
            Authorization:`Bearer ${token}`,
        })
        console.log("REs: INVITE_USER_API users ",res);
        if(!res.data.success){
            toast.error(res.data.message);
            return;
        }
        result = res.data.users;
        toast.success(res.data.message);
    } catch (error) {
        console.log("Error in INVITE_USER_API users for org ",error);
        toast.error(error.response.data.message);
    }
    toast.dismiss(toastId);
    return result;
}
// ACCEPT_INVITE_API
export const acceptInvite = async (org_id,token)=>{
    let result = null;

    const toastId = toast.loading("Loading...");
    console.log("ALL org token:",token)
    try {
        const res = await apiClient("PUT",ACCEPT_INVITE_API,
            {
                org_id
            },{
            Authorization:`Bearer ${token}`,
        })
        console.log("REs: ACCEPT_INVITE_API users ",res);
        if(!res.data.success){
            toast.error(res.data.message);
            return;
        }
        result = res.data.orgs;
        toast.success(res.data.message);
    } catch (error) {
        console.log("Error in ACCEPT_INVITE_API users for org ",error);
        toast.error(error.response.data.message);
    }
    toast.dismiss(toastId);
    return result;
}
// UPDATE_ACCESS_API,
export const updateAccess = async (email,org_id,role,token)=>{
    let result = null;

    const toastId = toast.loading("Loading...");
    console.log("ALL org token:",token)
    try {
        const res = await apiClient("PUT",UPDATE_ACCESS_API,{
            email,org_id,role
        },{
            Authorization:`Bearer ${token}`,
        })
        console.log("REs: UPDATE_ACCESS_API users ",res);
        if(!res.data.success){
            toast.error(res.data.message);
            return;
        }
        result = res.data.users;
        toast.success(res.data.message);
    } catch (error) {
        console.log("Error in UPDATE_ACCESS_API users for org ",error);
        toast.error(error.response.data.message);
    }
    toast.dismiss(toastId);
    return result;
}
//REMORE_USER_API,
export const removeUser = async (email,org_id,role,token)=>{
    let result = null;

    const toastId = toast.loading("Loading...");
    console.log("ALL org token:",token)
    try {
        const res = await apiClient("DELETE",REMORE_USER_API,{
            email,org_id,role
        },{
            Authorization:`Bearer ${token}`,
        })
        console.log("REs: REMORE_USER_API users ",res);
        if(!res.data.success){
            toast.error(res.data.message);
            return;
        }
        result = res.data.users;
        toast.success(res.data.message);
    } catch (error) {
        console.log("Error in REMORE_USER_API users for org ",error);
        toast.error(error.response.data.message);
    }
    toast.dismiss(toastId);
    return result;
}