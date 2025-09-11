const BASE_URL = process.env.REACT_APP_BASE_URL;

export const authEndpoints = {
    SEND_OTP_API: BASE_URL+"/sendOtp",
    VERIFY_OTP_API: BASE_URL+"/verifyOtp",
    LOGIN_API: BASE_URL+"/login",
    SIGN_UP_API: BASE_URL+"/signUp",
    GOOGLE_OUTH_API: BASE_URL+"/googleOuth"
}