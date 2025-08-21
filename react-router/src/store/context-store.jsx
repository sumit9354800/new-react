import { createContext, useReducer, useEffect, useState } from "react";
export const CreateContext = createContext({
  currentState: [],
  formHandler: () => { },
  deletePost: () => { },
});

const reducerFunction = (state, action) => {
  let newCurrState = state;
  if (action.type === "ADD_POST") {
    newCurrState = [
      {
        userId: action.payload.post.userId,
        title: action.payload.post.title,
        body: action.payload.post.body,
        tags: action.payload.post.tags,
        reactions: {
          likes: action.payload.post.reactions.likes,
          dislikes: action.payload.post.reactions.dislikes
        }
      },
      ...state,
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

  const formHandler = (post) => {
    console.log(post);

    const addPost = {
      type: "ADD_POST",
      payload: {
        post,
      }

    }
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
      formHandler: formHandler,
      deletePost: deletePost,
    }}>
      {children}
    </CreateContext.Provider>
  </>)

}




export default ContextProvider;