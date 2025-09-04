import { useSelector } from 'react-redux'
import './App.css'
import Controls from './component/Controls'
import DisplayCounter from './component/Display-Counter'
import Header from './component/Header'
import Privacy from './component/privacy'

function App() {
  const privacy = useSelector(state => state.privacy)

  // console.log(privacy)

  return (
    <>
      <div className='flex justify-center text-white'>
        <div className='w-4/12 shadow-[1px_1px_5px_#485970] p-5 my-5 flex bg-[#060d22] flex-col gap-3 items-center rounded-md'>
          <Header />
          {privacy ? <Privacy /> : <DisplayCounter />}
          <Controls />
        </div>
      </div>
    </>
  )
}

export default App
