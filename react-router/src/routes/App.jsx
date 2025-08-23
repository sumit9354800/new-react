import Navbar from "../component/navbar"
import SideBar from "../component/sidebar"
import ContextProvider from "../store/context-store"
import { Outlet } from "react-router"
import "../App.css"

function App() {

  return (
    <>
      <ContextProvider>
        <Navbar />
        <div className="flex">
          <SideBar />
          <div className="w-full flex justify-center my-5">
            <Outlet />
          </div>
        </div>
      </ContextProvider>
    </>
  )
}

export default App
