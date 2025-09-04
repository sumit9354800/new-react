import { createSlice } from "@reduxjs/toolkit";

const slice = createSlice({
  name: 'counter',
  initialState: { counter: 0 },
  reducers: {
    increment: (state, action) => {
      console.log(state, action)
      state.counter++
    },
    dicrement: (state, action) => {
      state.counter--
    },
    add: (state, action) => {
      state.counter += Number(action.payload)

    },
    subtract: (state, action) => {
      state.counter -= Number(action.payload)
    },
  }
})


export const counterActions = slice.actions;
export default slice;