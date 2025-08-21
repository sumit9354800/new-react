import { useContext } from "react"
import { UserContext } from "../store/contextstore"

function List({ list, indexItem }) {

  const { deleteHandle } = useContext(UserContext)

  return (<>

    <li className="pb-3 sm:pb-4 border-b border-gray-200 dark:border-gray-700 my-5">
      <div className="flex items-center space-x-4 rtl:space-x-reverse">
        <div className="flex-1 min-w-0">
          <p className="text-lg font-medium text-gray-900 truncate">
            {list}
          </p>
        </div>
        <div className="inline-flex items-center text-base font-semibold text-gray-900">
          <button onClick={() => { deleteHandle(list ,indexItem) }} className="text-xl px-2 py-1 rounded-md bg-red-500 text-white">Delete</button>
        </div>
      </div>
    </li>

  </>)

}

export default List