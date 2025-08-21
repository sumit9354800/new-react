import { useState } from 'react'
import Container from './component/container'
import Button from './component/button'
import Input from './component/input'

function App() {

  const [count, setCount] = useState('');
  const clickHandler = (btnAdd) => {
    
    if (btnAdd === 'C') {
      setCount('')
    } else if (btnAdd === '=') {
      let result = eval(count);
      setCount(result);
    } else {
      let addNewBtn = count + btnAdd;
      setCount(addNewBtn);
    }

  }

  return (
    <>
      <Container>
        <Input calculatorValue={count} />
        <Button clickHandler={clickHandler} />
      </Container>
    </>
  )
}

export default App
