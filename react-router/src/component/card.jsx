import { useContext, } from "react";
import { CreateContext } from "../store/context-store";
import Welcome from "./welcome";
import AllCard from "./allcard";
import { useLoaderData } from "react-router";

function Card() {

  const currentState = useLoaderData()


  return (<>
    {currentState.length === 0 && <Welcome />}
    <div className="flex justify-center h-[100%] flex-wrap w-full">
      {currentState.map((items, index) => (
        <AllCard key={index} deleteIndex={index} allItem={items} />
      ))}
    </div>

  </>)

}

export const postLoader = () => {
  return fetch('https://dummyjson.com/posts')
    .then(res => res.json())
    .then(data => {
      return data.posts
      // console.log("fetcing return")
    });
}

export default Card;