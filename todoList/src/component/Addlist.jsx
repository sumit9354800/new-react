import { useContext, useRef } from "react";
import { CreateContext } from "../store/context-item";

function AddList() {

  const {onClickHandler} = useContext(CreateContext)

  const item = useRef();
  const date = useRef();

  const handelSubmit = (e) => {
    e.preventDefault();
    const newItem = item.current.value;
    const newDate = date.current.value;
    if (!newItem == '' && !newDate == '') {
      onClickHandler(newItem, newDate);
    }
    item.current.value = "";
    date.current.value = "";
  }

  return (<>

    <form className="max-w-full mx-auto flex w-full items-center gap-5 justify-center">
      <div className="">
        <input ref={item} type="text" className="bg-gray-50 border border-gray-500 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-[200px] p-2.5 dark:placeholder-gray-400 dark:text-black dark:focus:ring-blue-500 dark:focus:border-blue-500" required />
      </div>
      <div className="">
        <input ref={date} type="date" className="bg-gray-50 border border-gray-500 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-[200px] p-2.5 dark:placeholder-gray-400 dark:text-black dark:focus:ring-blue-500 dark:focus:border-blue-500" required />
      </div>
      <div className="">
        <button type="submit" onClick={handelSubmit} className="text-2xl bg-green-800 px-3 text-white rounded-lg py-1">Add Task</button>
      </div>
    </form>

  </>)

}

export default AddList;