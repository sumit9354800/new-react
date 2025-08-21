import { useContext } from "react"
import { UserContext } from "../store/contextstore"
import List from "./list"

function OrderList() {

  const { currentState } = useContext(UserContext);


  return (<>

    <ul className="max-w-md divide-y divide-gray-200 dark:divide-gray-700">
      {currentState.map((item, index) => (
        <List list={item.list} indexItem={index} key={index} />
      ))}
    </ul>

  </>)

}

export default OrderList