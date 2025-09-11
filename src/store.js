import { configureStore } from "@reduxjs/toolkit";

import authReducer from "./slice/authSlice"
// import orgReducer from "./slice/orgSlice"
import userReduer from "./slice/userSlice"
export const store = configureStore({
   reducer:{
     auth:authReducer,
     user:userReduer,
    //  org:orgReducer
   }
})
