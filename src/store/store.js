import { configureStore } from '@reduxjs/toolkit'
import filterReducer from '../features/filterSlice'
import addProductReducer from '../features/addCartSlice'
import authReducer from '../features/Authslice'

export const store = configureStore({
    reducer:{
        filter:filterReducer,
        item:addProductReducer,
        authhh:authReducer
    }
})
