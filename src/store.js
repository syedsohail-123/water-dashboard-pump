import { configureStore } from "@reduxjs/toolkit";

import authReducer from "./slice/authSlice"
import orgReducer from "./slice/orgSlice"
import userReduer from "./slice/userSlice"
import deviceReducer from "./slice/deviceSlice"
export const store = configureStore({
   reducer:{
     auth:authReducer,
     user:userReduer,
     org:orgReducer,
     device:deviceReducer
   }
})
