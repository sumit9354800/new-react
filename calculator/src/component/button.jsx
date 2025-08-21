const Button = ({ clickHandler }) => {
  
    let calculatorBtn = ["C", "1", "2", "3", "+", "4", "5", "6", "-", "7", "8", "9", "*", "0", ".", "=", "/"];

  return (<>
    <div className="flex justify-center w-full flex-wrap gap-5 my-5">
      {calculatorBtn.map((btn, index) => (
        <button onClick={()=>{clickHandler(btn)}} key={index} className="min-w-[20%] min-h[20%] bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded">{btn}</button>
      ))}
    </div>
  </>)

}

export default Button