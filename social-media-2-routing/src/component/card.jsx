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

export default Card;