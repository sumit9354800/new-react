import { useSelector } from "react-redux";

function DisplayCounter(){

  const counter = useSelector(state => state.counter)

  return (<>
  <p className="text-xl text-[#c7c7c7]">Counter current Value: {counter}</p>
  </>)

}

export default DisplayCounter;