import Heading from "./component/heading"
import Container from "./component/container"
import IntputList from "./component/input"
import List from "./component/item"
import { useState } from "react"


function App() {

  const itemObj = [
    { item: "pizza", date: "10/2/2025" },
    { item: "burger", date: "10/2/2025" },
  ]

  let [currentItem, setItem] = useState(itemObj)

  let setHandleItem = (item, date) => {
    let newItem = [...currentItem, { item: item, date: date }]
    setItem(newItem)
    // console.log(item, date)
  }

  let deleteClick = () => {

    // currentItem.filter((item, index) => {
    //   let newItemsAll = currentItem.splice(index, 1)
    //   setItem(newItemsAll)
    //   return newItemsAll
    // })

  }

  // setHandleItem("pizza", "10/2/2025")

  return (<>
    <Heading />
    <Container>
      <IntputList setHandleItem={setHandleItem} />
      {currentItem.map((items, index) => (
        <List key={index} deleteClick={deleteClick} item={items.item} date={items.date} />
      ))}
    </Container>

  </>)

}

export default App