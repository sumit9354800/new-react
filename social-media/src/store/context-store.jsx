import { createContext, useReducer } from "react";
export const CreateContext = createContext({
  currentState: [],
  formHandler: () => { },
  fetchPostHandle: () => { },
  deletePost: () => { },
});

const reducerFunction = (state, action) => {
  let newCurrState = state;
  if (action.type === "ADD_POST") {
    newCurrState = [
      ...state,
      {
        userId: action.payload.userId,
        title: action.payload.title,
        body: action.payload.body,
        tags: action.payload.tags,
        reactions: {
          likes: action.payload.reactions.likes,
          dislikes: action.payload.reactions.dislikes
        }
      }
    ]
  } else if (action.type === "FETCH_POST") {
    newCurrState = action.payload.posts;
  }
  else if (action.type === "DELETE_POST") {
    newCurrState = state.filter((item, index) => index !== action.payload.index)
  }


  return newCurrState;
}

function ContextProvider({ children }) {


  const [currentState, dispatch] = useReducer(reducerFunction, []);

  const formHandler = (userId, title, body, tags, likes, dislikes) => {

    const addPost = {
      type: "ADD_POST",
      payload: {
        userId: userId,
        title: title,
        body: body,
        tags: tags,
        reactions: { likes, dislikes },
      }

    }
    console.log(userId, title, body, tags, likes, dislikes);
    dispatch(addPost);

  }



  const fetchPostHandle = (posts) => {

    const addPost = {
      type: "FETCH_POST",
      payload: {
        posts
      }

    }
    dispatch(addPost);
  }

  const deletePost = (index) => {
    console.log(index);
    const delPost = {
      type: "DELETE_POST",
      payload: {
        index: index
      }
    }
    dispatch(delPost);

  }

  return (<>
    <CreateContext.Provider value={{
      currentState: currentState,
      fetchPostHandle: fetchPostHandle,
      formHandler: formHandler,
      deletePost: deletePost,
    }}>
      {children}
    </CreateContext.Provider>
  </>)

}




export default ContextProvider;