import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    items:[]
}

export const addcartSlice = createSlice({
    name:'item',
    initialState,
    reducers:{
        addProduct:(state,action)=> {
             state.items.push(action.payload)          
        },
         increment :(state,action) =>{
         state.items = state.items.map((item) => item.id == action.payload ? {...item,qty:item.qty+1}:item)
      },
      deleteProduct:(state,action) => {
        state.items = state.items.filter((item) => item.id !== action.payload)
      },
         decrement :(state,action) =>{
        state.items = state.items.map((item) => item.id == action.payload ? {...item,qty:item.qty-1}:item)
        
      },
         loadData :(state,action) =>{
        state.items = action.payload 
       }
    }
})

export const {addProduct,deleteProduct,increment,decrement,loadData} = addcartSlice.actions
export default addcartSlice.reducer