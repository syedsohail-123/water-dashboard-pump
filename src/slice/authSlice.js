import { createSlice } from "@reduxjs/toolkit"


const initialState  = {
    token:localStorage.getItem("flostatToken")?JSON.parse(localStorage.getItem("flostatToken")):null,
    user:null,
    signUpData: null,
    loading: false,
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
        setLoading:(state,action)=>{
            state.loading = action.payload;
        },
        setSignUpData: (state,action)=>{
            state.signUpData = action.payload;
        },
        logOut:(state)=>{
             state.token = null;
             state.user = null;
             state.signUpData = null;
        }
    }
})
export const { setLoading,setSignUpData,loginSuccess,setToken,logOut } = authSlice.actions;

export default authSlice.reducer