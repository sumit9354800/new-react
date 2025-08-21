import OrderList from "./component/orderlint"
import ContextProvider from "./store/contextstore"

function App() {

  return (
    <>

      <ContextProvider>
        <h1 className="text-3xl font-bold underline text-center my-10">Order List</h1>
        <OrderList />
      </ContextProvider>

    </>
  )
}

export default App
