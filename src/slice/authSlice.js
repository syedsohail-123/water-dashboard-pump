import { createSlice } from "@reduxjs/toolkit"


const initialState  = {
    token:null,
    user:null,
}

const authSlice = createSlice({
    name:"auth",
    initialState,
    reducers:{
        loginSuccess:( state,action)=>{
            state.token = action.payload.token;
            state.user = action.payload.user;
        },
        setToken:(state,action)=>{
            state.token = action.payload;
        },
        logOut:(state)=>{
             state.token = null;
             state.user = null;
        }
    }
})
export const { loginSuccess,setToken,logOut } = authSlice.actions;

export default authSlice.reducer