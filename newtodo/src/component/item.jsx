function List({item,date ,deleteClick}){

  return (<>
  
    <ul className="flex justify-center gap-5 my-5">
      <li className="border-b border-gray-300 py-2 w-[200px]">{item}</li>
      <li className="border-b border-gray-300 py-2 w-[200px]">{date}</li>
      <li>
        <button onClick={()=>deleteClick()} className=" text-2xl bg-red-800 px-3 text-white rounded-lg py-1">Delete</button>
      </li>
    </ul>
  
  </>)

}

export default List;