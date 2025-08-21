import ContainerList from "./component/containerList"
import Welcome from "./component/welcome";
import  ReducerHandle  from "./store/context-item";

function App() {

  return (
    <>
      <ReducerHandle>
        <h1 className="text-4xl font-bold text-center my-5">Todo List</h1>
        <ContainerList />
        <Welcome />
      </ReducerHandle>
    </>
  )
}

export default App
