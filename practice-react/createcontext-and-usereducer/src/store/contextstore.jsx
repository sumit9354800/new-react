import { createContext, useReducer } from "react";
3

export const UserContext = createContext({
  currentState: [],
  deleteHandle: () => { },
})

let listItem = [
  { list: "cake" },
  { list: "pizza" },
  { list: "salad" },
  { list: "burger" },
  { list: "sandwich" },
  { list: "pasta" },
  { list: "salad" },
]

const reducerHandle = (currState, action) => {

  let newCurrState = currState;

  if (action.type === "DELETE_ITEM") {
    newCurrState = currState.filter((list, index) => index !== action.payload.index && list !== action.payload.listItem)
    console.log(newCurrState)
  }

  return newCurrState
}


const ContextProvider = ({ children }) => {

  let [currentState, dispatchHandle] = useReducer(reducerHandle, listItem);

  const deleteHandle = (listItem,index) => {

    console.log(listItem, index)

    const deleteItem = {
      type: "DELETE_ITEM",
      payload: {
        index: index,
        listItem: listItem,
      }
    }
    dispatchHandle(deleteItem);
  }

  return (<>
    <UserContext.Provider value={{
      currentState: currentState,
      deleteHandle: deleteHandle,
    }}>
      {children}
    </UserContext.Provider>
  </>)

}

export default ContextProvider