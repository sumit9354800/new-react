function InputItem ({onKeyDown}){
  return (<>
  
  <input onKeyDown={onKeyDown} className="text-3xl font-bold text-center w-full py-1  mt-5 mb-5 border-2 border-black" type="text" placeholder="Search Food" />
  
  </>)
}

export default InputItem