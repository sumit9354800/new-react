import InputItem from "./input"

function ListItem() {
  return (<>
    <li className="flex justify-between items-center my-5">
      <p className="text-2xl font-bold text-gray-700 text-center">Item</p>
      <button className="text-2xl font-bold text-center px-5 py-2 bg-blue-900 text-white rounded-xl">Buy</button>
    </li>
  </>)
}

function List() {
  return (
    <>
      <div className="w-[400px] border-2 border-black px-3 m-5 rounded-2xl">
        <InputItem />
        <ul>
          <ListItem />
        </ul>
      </div>
    </>
  )
}

export default List