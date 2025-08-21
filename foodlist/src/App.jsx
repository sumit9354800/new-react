import { useState } from "react";
import Heading from "./component/Heading";
import Item from "./component/item";

function App() {

  // let listData = [
  //   {
  //     item: "Pizza",
  //     price: 10,
  //   },
  //   {
  //     item: "Burger",
  //     price: 8,
  //   },
  //   {
  //     item: "Pasta",
  //     price: 12,
  //   },
  //   {
  //     item: "Salad",
  //     price: 5,
  //   },
  //   {
  //     item: "Sushi",
  //     price: 15,
  //   },
  //   {
  //     item: "Steak",
  //     price: 20,
  //   },
  //   {
  //     item: "Tacos",
  //     price: 9,
  //   },
  //   {
  //     item: "Ice Cream",
  //     price: 6,
  //   },
  // ]

  const [foodItem, setFoodItem] = useState([]);

  const handleAddItem = (e) => {
    if (e.key === "Enter") {
      let newItem = e.target.value;
      e.target.value = ""; // Clear input field
      let addItem = [...foodItem, newItem];
      newItem = "";
      setFoodItem(addItem);
    }
  }

  return (
    <>
      <Heading />
      <Item listData={foodItem} inputHandler={handleAddItem} />
    </>
  );
}

export default App;
