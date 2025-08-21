import Input from "./input";

function ListItem({ item }) {

  return (<>
    <li className="py-3 sm:pb-4">
      <div className="flex items-center space-x-4 rtl:space-x-reverse">
        <div className="flex-1 min-w-0">
          <p className="text-xl font-medium text-gray-500 truncate dark:text-black">
            {item}
          </p>
        </div>
        <div className="inline-flex items-center text-base font-semibold text-gray-900 dark:text-black">
          <button className="bg-blue-500 text-white px-4 py-2 rounded" onClick={() => { console.log(`${item} buy this item`) }}>Buy</button>
        </div>
      </div>
    </li>
  </>)

}

function Item({ listData, inputHandler }) {
  return (<>

    <ul className="max-w-md divide-y divide-gray-200 dark:divide-gray-700 my-5 border border-gray-200 dark:border-gray-700 rounded-lg bg-white p-5 m-5">
      <Input inputHandler={inputHandler} />
      {listData.length === 0 ? <p className="text-center text-3xl text-gray-500 mt-5">No items added yet</p> : null}
      {listData.map((data, index) => (
        <ListItem key={index} item={data} />
      ))}
    </ul>

  </>
  );
}

export default Item;
