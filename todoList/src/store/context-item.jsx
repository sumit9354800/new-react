import { createContext } from "react";
import { useReducer } from "react";


export const CreateContext = createContext({
  currentItems: [],
  onClickHandler: () => { },
  deleteItem: () => { },
})

const reducerHeadle = (currState, action) => {
  // console.log(action,currState)
  let currentValue = currState;

  if (action.type === "ADD_ITEM") {
    currentValue = [...currentValue, {
      items: action.payload.items,
      date: action.payload.date,
    }]
  } else if (action.type === "DELETE_ITEM") {
    currentValue = currentValue.filter((_, index) => index !== action.payload.items)
  }
  return currentValue;

}
const ReducerHandle = ({ children }) => {

  const [currentItems, dispatchTodoItem] = useReducer(reducerHeadle, []);

  let onClickHandler = (item, date) => {

    const addItem = {
      type: "ADD_ITEM",
      payload: {
        items: item, 
        date: date
      }
    }
    dispatchTodoItem(addItem);
  }
  let deleteItem = (itemsData) => {

    const deleteItem = {
      type: "DELETE_ITEM",
      payload: {
        items: itemsData
      }
    }
    dispatchTodoItem(deleteItem)
    console.log(`delete item ${itemsData}`)
  }
  console.log(currentItems)



  return (<>
    <CreateContext.Provider value={{
      currentItems,
      onClickHandler,
      deleteItem,
    }}>{children}</CreateContext.Provider>
  </>)

}

export default ReducerHandle;