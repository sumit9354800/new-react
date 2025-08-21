import { useContext, } from "react";
import { CreateContext } from "../store/context-store";
import Welcome from "./welcome";
import AllCard from "./allcard";
import LoadingSpiner from "./loadingspiner";

function Card() {

  const { currentState, fetching } = useContext(CreateContext)


  return (<>
    {!fetching && currentState.length === 0 && <Welcome />}
    {fetching == true && <LoadingSpiner />}
    <div className="flex flex-wrap w-full">
      {!fetching && currentState.map((items, index) => (
        <AllCard key={index} deleteIndex={index} allItem={items} />
      ))}
    </div>

  </>)

}

export const postLoader = () => {
  fetch('https://dummyjson.com/posts')
    .then(res => res.json())
    .then(data => {
      fetchPostHandle(data.posts)
      setFetching(false)
      // console.log("fetcing return")
    });
}

export default Card;