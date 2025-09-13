import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    orgUsers: null,
    org_id:null

}

const orgSlice = createSlice({
    name:"org",
    initialState,
    reducers:{
        setOrgUsers:(state,action)=>{
            state.orgUsers = action.payload;
        },
        setOrgId:(state,action)=>{
            state.org_id = action.payload;
        }
    }
})

export const { setOrgId,setOrgUsers} = orgSlice.actions;
export default orgSlice.reducer;