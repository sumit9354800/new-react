import Card from "./component/card"
import SideBar from "./component/sidebar"
import Form from "./component/form"
import { useState } from "react"
import ContextProvider from "./store/context-store"

function App() {

  const [current, setNav] = useState("card");

  return (
    <>
      <ContextProvider>
        <div className="flex">
          <SideBar setNav={setNav} current={current} />
          <div className="w-full my-5">
            {current === "card" ? <Card /> : <Form />}
          </div>
        </div>
      </ContextProvider>
    </>
  )
}

export default App
