import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    isloggedIn : false,
    user:null,
    loading:true
}


export const Authslice = createSlice({
    name:'auth',
    initialState,
    reducers:{
        userLogin:(state,action) => {
            state.isloggedIn = true
            state.user = action.payload
            state.loading = false
        
        },
        userLogout:(state) => {
            state.isloggedIn = false
            state.user = null
            state.loading = false
        },
        setLoading:(state,action) => {
            state.loading = action.payload
        }
    }
})

export const {userLogin,userLogout,setLoading} = Authslice.actions
export default Authslice.reducer