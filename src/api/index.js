const BASE_URL = process.env.REACT_APP_BASE_URL;

export const authEndpoints = {
    SEND_OTP_API: BASE_URL+"/auth/sendOtp",
    VERIFY_OTP_API: BASE_URL+"/auth/verifyOtp",
    LOGIN_API: BASE_URL+"/auth/login",
    SIGN_UP_API: BASE_URL+"/auth/signUp",
    GOOGLE_OUTH_API: BASE_URL+"/auth/googleOuth"
}

export const orgEndpoints = {
    CREATE_ORG:BASE_URL+"/org",
    UPDATE_ORG: BASE_URL+"/org/:org_id",
    DELETE_ORG: BASE_URL+"/org/:org_id",
    GET_SINGLE_ORG: BASE_URL+"/org/:org_id",
    GET_ALL_USERS_FOR_ORG: BASE_URL+"/org/:org_id/users",
}

export const userEndpoints = {
    GET_ALL_ORG_OF_USER: BASE_URL+"/user/getOrgsUser",
    INVITE_USER_API: BASE_URL+"/user/inviteUser",
    ACCEPT_INVITE_API: BASE_URL+"/user/acceptInvite",
    UPDATE_ACCESS_API: BASE_URL+"/user/updateAccess",
    REMORE_USER_API: BASE_URL+"/user/removeUser"
}


export const deviceEndpoints = {
    DEVICE_CREATE: BASE_URL+"/device/create",
    DEVICE_UPDATE: BASE_URL+"/device/updateDevice",
    DEVICE_DELETE: BASE_URL+"/device/deleteDevice",
    DEVICE_REGISTER: BASE_URL+"/device/register",
    GET_ORG_ALL_DEVICE: BASE_URL+"/device/getOrgDevices",
    GET_DEVICE_PARENTS_API: BASE_URL+"/device/getDeviceParents",
    UPDATE_BLOCK_API: BASE_URL+"/device/block/updateBlock",
    CREATE_BLOCK_API: BASE_URL+"/device/block/createBlock",
    DELETE_BLOCK_API: BASE_URL+"/device/block/deleteBlock",
    GET_BLOCK_BY_ID: BASE_URL+"/device/block/getBlockById",
    GET_BLOCKS_OF_ORGID: BASE_URL+"/device/block/getBlocksOfOrgId"
}
