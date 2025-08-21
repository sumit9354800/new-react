import { useContext } from "react";
import { CreateContext } from "../store/context-item";

function Welcome (){

 const {currentItems} = useContext(CreateContext)

  return (<>
     {currentItems.length === 0 &&  <h1 className="text-3xl text-gray-600 text-center my-5">Welcome To List item</h1>}
  </>)

}

export default Welcome;