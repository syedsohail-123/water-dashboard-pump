import toast from "react-hot-toast";
import { userEndpoints } from "..";
import { apiClient } from "../httpClient";

const {
    GET_ALL_ORG_OF_USER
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