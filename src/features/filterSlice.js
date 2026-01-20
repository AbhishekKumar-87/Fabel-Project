import { createSlice } from "@reduxjs/toolkit"


const initialState = {
    input:'',
    view:false,
    loginView:false,
    userlog:null
}

export const filterSlice = createSlice({
    name:'filter',
    initialState,
    reducers:{
        addInput:(state,action) => {
            state.input = action.payload
        },
        addview:(state,action) => {
            state.view = action.payload
        },
        loginV:(state,action) =>{
            state.loginView = action.payload
        } ,
        addUserlog:(state,action) =>{
            state.userlog = action.payload
            console.log(action.payload)
        } 

    }
})

export const {addInput,addview,loginV,addUserlog} = filterSlice.actions
export default filterSlice.reducer