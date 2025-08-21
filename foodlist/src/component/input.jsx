function Input({ inputHandler }) {


  return (<>
    <input type="text" onKeyDown={inputHandler} placeholder="Enter food item" className="border text-2xl p-2 w-[100%]" />
  </>)

}

export default Input;