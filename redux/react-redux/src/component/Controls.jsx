import { useRef } from "react"
import { useDispatch } from "react-redux"

function Controls() {
  const inputRef = useRef();

  const dispatch = useDispatch()

  const handleIncrement = () => {
    dispatch({ type: 'INCRIMENT' })
  }

  const handleDecrement = () => {
    dispatch({ type: 'DECREMENT' })
  }

  const handleAdd = () => {
    dispatch({ type: 'ADD', payload: { number: Number(inputRef.current.value) } })
    inputRef.current.value = ''
  }
  const handleSubstrack = () => {
    dispatch({ type: 'SUBSTRACK', payload: { number: Number(inputRef.current.value) } })
    inputRef.current.value = ''
  }
  const handlePrivacyToggle= () => {
    dispatch({ type: 'PRIVACY_TOGGLE', })
  }
  return (<>

    <div className="flex gap-2">
      <button onClick={handleIncrement} className="bg-green-700 py-2 px-3 rounded-md text-white cursor-pointer">INCRIMENT</button>
      <button onClick={handleDecrement} className="bg-red-700 py-2 px-3 rounded-md text-white cursor-pointer">DICRIMENT</button>
      <button onClick={handlePrivacyToggle} className="bg-yellow-900 py-2 px-3 rounded-md text-white cursor-pointer">PRIVACY</button>
    </div>
    <div className="flex gap-2">
      <input type="text" ref={inputRef} className="px-2 w-[115px] border border-white" name="" placeholder="Enter Number" id="" />
      <div className="flex gap-2">
        <button onClick={handleAdd} className="bg-blue-700 py-2 px-3 rounded-md text-white cursor-pointer">Add</button>
        <button onClick={handleSubstrack} className="bg-yellow-700 py-2 px-3 rounded-md text-white cursor-pointer">Substrack</button>
      </div>
    </div>

  </>)

}

export default Controls