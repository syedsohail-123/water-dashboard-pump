import toast from "react-hot-toast"
import { setLoading, setSignUpData, setToken } from "../../slice/authSlice";
import { apiClient } from "../httpClient";
import { authEndpoints } from "..";

const {
    SEND_OTP_API,
    VERIFY_OTP_API,
    LOGIN_API,
    SIGN_UP_API,
    GOOGLE_OUTH_API
} = authEndpoints
// sendOtp
export function sendOtp(email,navigate){
    console.log("SENDOTP ",email)
    return async (dispatch)=>{
        const toastId = toast.loading("Loading...");
        dispatch(setLoading(true));
        try {
            const res = await apiClient("POST",SEND_OTP_API,{
                email
            })
            console.log("SEND OTP RESP: ",res)
            if(!res.data.success){
                toast.error("Error while sending otp")
                return;
            }
            toast.success("Otp send")
            navigate("/verify-email")
        } catch (error) {
            console.error("Error in sendOtp-f ",error);
            toast.error(error.response.data.message)
        }
        dispatch(setLoading(false));
        toast.dismiss(toastId)
    };
}
// verifyOtp
export function verifyOtp(email,otp,navigate){
    return async (dispatch)=>{
        const toastId = toast.loading("Loading...");
        dispatch(setLoading(true));
        try {
            const res = await apiClient("POST",VERIFY_OTP_API,{
                email,otp
            })
            console.log("verifyOtp RESP: ",res)
            if(!res.data.success){
                toast.error("Error while verifyOtp otp")
                return;
            }
            toast.success("Otp verified")
            navigate("/complete-profile")
        } catch (error) {
            console.error("Error in verifyOtp-f ",error);
            toast.error(error.response.data.message)
        }
        dispatch(setLoading(false));
        toast.dismiss(toastId)
    };
}
// login
export function login(email,password,navigate){
    return async (dispatch)=>{
        const toastId = toast.loading("Loading...");
        dispatch(setLoading(true));
        try {
            const res = await apiClient("POST",LOGIN_API,{
                email,password
            })
            console.log("login RESP: ",res)
            if(!res.data.success){
                toast.error("Error while login")
                return;
            }
            localStorage.setItem("flostatToken", JSON.stringify(res.data.token));
            dispatch(setToken(res.data.token))
            toast.success("login successful")
            navigate("/")
        } catch (error) {
            console.error("Error in login-f ",error);
            toast.error(error.response.data.message)
        }
        dispatch(setLoading(false));
        toast.dismiss(toastId)
    };
}
// signUp
export function signUp(firstName,lastName,email,password,conformPassword,navigate){
    return async (dispatch)=>{
        const toastId = toast.loading("Loading...");
        dispatch(setLoading(true));
        try {
            const res = await apiClient("POST",SIGN_UP_API,{
                firstName,lastName,email,password,conformPassword
            })
            console.log("signUp RESP: ",res)
            if(!res.data.success){
                toast.error("Error while signUp")
                return;
            }
            toast.success("Completed profile")
            navigate("/")
        } catch (error) {
            console.error("Error in signUp-f ",error);
            console.warn("w t: ",error?.response?.data?.message)
            toast.error(error.response.data.message)
        }
        dispatch(setLoading(false));
        toast.dismiss(toastId)
    };
}
// googleOuth
export function googleOuth(email,user,navigate){
    return async (dispatch)=>{
        const toastId = toast.loading("Loading...");
        dispatch(setLoading(true));
        try {
            const res = await apiClient("POST",GOOGLE_OUTH_API,{
                email
            })
            console.log("googleOuth RESP: ",res)
            if(!res.data.success){
                toast.error("Error while googleOuth")
                return;
            }
            dispatch(setSignUpData({email}))
            dispatch(setToken(JSON.stringify(res.data.token)))
            if(res.data.state==="login"){
                console.log("TOKEN SET")
                localStorage.setItem("flostatToken", JSON.stringify(res.data.token));

                navigate("/")
            }else{
                navigate(`/complete-profile`)
            }
            // toast.success(res.data.message)
            
        } catch (error) {
            console.error("Error in googleOuth-f ",error);
            toast.error(error.response.data.message)
        }
        dispatch(setLoading(false));
        toast.dismiss(toastId)
    };
}