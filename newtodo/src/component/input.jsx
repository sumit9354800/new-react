import { useState } from "react"
function IntputList({ setHandleItem }) {

  let [itemValue, setItemValue] = useState();
  let [dateValue, setDateValue] = useState();

  const itemHandleValue = (e) => {
    setItemValue(e.target.value);
  }

  const dateHandleValue = (e) => {
    setDateValue(e.target.value)
  }

  let onclickEvent = () => {
    console.log(itemValue, dateValue)
    setHandleItem(itemValue, dateValue)
  }

  return (<>

    <div className="max-w-full mx-auto flex w-full items-center gap-5 justify-center">
      <div className="">
        <input type="text" onChange={itemHandleValue} className="bg-gray-50 border border-gray-500 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-[200px] p-2.5 dark:placeholder-gray-400 dark:text-black dark:focus:ring-blue-500 dark:focus:border-blue-500" required />
      </div>
      <div className="">
        <input type="date" onChange={dateHandleValue} className="bg-gray-50 border border-gray-500 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-[200px] p-2.5 dark:placeholder-gray-400 dark:text-black dark:focus:ring-blue-500 dark:focus:border-blue-500" required />
      </div>
      <div className="">
        <button onClick={onclickEvent} type="submit" className="text-2xl bg-green-800 px-3 text-white rounded-lg py-1">Add Task</button>
      </div>
    </div>

  </>)

}

export default IntputList