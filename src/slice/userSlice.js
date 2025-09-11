import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    userOrgs: null,

}

const userSlice = createSlice({
    name:"user",
    initialState,
    reducers:{
        setUserOrgs:(state,action)=>{
            state.userOrgs = action.payload;
        },
    }
})

export const { setUserOrgs} = userSlice.actions;
export default userSlice.reducer;