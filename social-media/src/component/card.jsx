import { useContext, useEffect, useState } from "react";
import { CreateContext } from "../store/context-store";
import Welcome from "./welcome";
import AllCard from "./allcard";
import LoadingSpiner from "./loadingspiner";



function Card() {

  const { currentState, fetchPostHandle } = useContext(CreateContext)
  const [fetching, setFetching] = useState(true)
  useEffect(() => {
    setFetching(true)
    const controller = new AbortController();
    const signal = controller.signal
    // console.log("fetching start")
    fetch('https://dummyjson.com/posts', { signal })
      .then(res => res.json())
      .then(data => {
        fetchPostHandle(data.posts)
        setFetching(false)
        // console.log("fetcing return")
      });

    return () => {
      console.log("Cleaning up UseEffect.")
      controller.abort();
    }
  }, [])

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

export default Card;