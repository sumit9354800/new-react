import { useContext } from "react";
import { CreateContext } from "../store/context-item";

function List({ items, date, deleteIndex }) {

  const { deleteItem } = useContext(CreateContext)

  return (<>

    <ul className="flex justify-center gap-5 my-5">
      <li className="border-b border-gray-300 py-2 w-[200px]">{items}</li>
      <li className="border-b border-gray-300 py-2 w-[200px]">{date}</li>
      <li>
        <button onClick={() => deleteItem(deleteIndex)} className=" text-2xl bg-red-800 px-3 text-white rounded-lg py-1">Delete</button>
      </li>
    </ul>

  </>)

}

export default List;