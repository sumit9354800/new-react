import SideBar from "../component/sidebar"
import ContextProvider from "../store/context-store"
import { Outlet } from "react-router"

function App() {


  return (
    <>
      <ContextProvider>
        <div className="flex">
          <SideBar />
          <div className="w-full my-5">
            <Outlet />
          </div>
        </div>
      </ContextProvider>
    </>
  )
}

export default App
