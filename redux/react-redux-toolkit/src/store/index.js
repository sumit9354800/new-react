import { configureStore } from "@reduxjs/toolkit";
import privacySlice from "./privacy";
import slice from "./counter";


const counterStore = configureStore({
  reducer: {
    counter: slice.reducer,
    privacy: privacySlice.reducer,
  }
});

export default counterStore;


// const INITIAL_STATE = {
//   counter: 0,
//   privacy: false
// }

// const reducer = (state = INITIAL_STATE, action) => {
//   console.log(action);

//   if (action.type === "INCRIMENT") {
//     return { ...state, counter: state.counter + 1 /*, privacy: state.privacy*/ }
//   } else if (action.type === "DECREMENT") {
//     return { ...state, counter: state.counter - 1/*, privacy: state.privacy*/ }
//   } else if (action.type === "ADD") {
//     return { counter: state.counter + action.payload.number/*, privacy: state.privacy*/ }
//   } else if (action.type === "SUBSTRACK") {
//     return { ...state, counter: state.counter - action.payload.number/*, privacy: state.privacy*/ }
//   } else if (action.type === "PRIVACY_TOGGLE") {
//     return { ...state, privacy: !state.privacy/*, counter: state.counter*/ }
//   }

//   return state
// }