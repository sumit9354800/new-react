import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "product",
  initialState: [],
  reducers: {
    addInitialItems:(store, action)=> {
      return action.payload
    }
  }
})

export const itemsActions = cartSlice.actions;

export default  cartSlice