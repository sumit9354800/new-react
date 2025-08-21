import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

function App() {

  const language = [
    "HTML ek markup language hai jo kisi bhi web page ka basic structure banane ke kaam aati hai. Yeh headings, paragraphs, images, links, tables, forms, etc. define karne ke liye use hoti hai. Web browser HTML ko padhta hai aur uske according web page ko render karta hai. HTML bina kisi styling ya logic ke ek raw skeleton deta hai kisi bhi website ka.",
    "CSS ka use HTML elements ko design aur style dene ke liye hota hai. Iske zariye hum color, font, layout, spacing, responsiveness (mobile, tablet view) set karte hain. CSS se hi websites visually attractive banti hain. CSS ke multiple versions hain jaise CSS3, jisme animations, transitions aur flexbox jaise features diye gaye hain.",
    "JavaScript ek high-level scripting language hai jo web pages ko interactive banati hai. Iska use forms validate karne, sliders, dropdowns, popups, games, timers, API se data fetch karne jaise kaamon ke liye hota hai. JavaScript browser ke andar run hoti hai aur DOM (Document Object Model) ko manipulate kar sakti hai. Ye modern frontend development ka core part hai.",
    "React ek JavaScript library hai jo Facebook ne banayi hai aur iska use user interfaces banane ke liye hota hai, especially single-page applications (SPAs) ke liye. React component-based architecture follow karta hai jisme har part of UI (jaise header, card, button) ek separate component hota hai. Yeh fast rendering ke liye Virtual DOM ka use karta hai. React ke sath hooks, props, state jaise concepts important hote hain.",
    "Node.js JavaScript ka runtime environment hai jisse JavaScript ko server-side bhi run kiya ja sakta hai. Iska use backend development ke liye hota hai jahan aap database, authentication, file handling, APIs create kar sakte hain. Node.js asynchronous architecture par kaam karta hai jisse high performance aur scalability milti hai. Express.js jaise frameworks Node ke sath commonly use hote hain.",
  ]

  const [count, setCount] = useState(language[0])

  const HTML = ()=>{
    setCount(language[0])
  }

  const CSS = ()=>{
    setCount(language[1])
  }

  const JS = ()=>{
    setCount(language[2])
  }

  const REACT = ()=>{
    setCount(language[3])
  }

  const NODE = ()=>{
    setCount(language[4])
  }

  return (
    <>

      <div className='w-[60%]'>
        <div className='flex bg-blue-400'>
          <button onClick={HTML} className='bg-blue-400 text-3xl font-bold text-white py-2 px-5 hover:bg-blue-600'>HTML</button>
          <button onClick={CSS} className='bg-blue-400 text-3xl font-bold text-white py-2 px-5 hover:bg-blue-600'>CSS</button>
          <button onClick={JS} className='bg-blue-400 text-3xl font-bold text-white py-2 px-5 hover:bg-blue-600'>JavaScript</button>
          <button onClick={REACT} className='bg-blue-400 text-3xl font-bold text-white py-2 px-5 hover:bg-blue-600'>React js</button>
          <button onClick={NODE} className='bg-blue-400 text-3xl font-bold text-white py-2 px-5 hover:bg-blue-600'>Node js</button>
        </div>
        <div className='bg-white text-xl py-3'>
          <p>
           {count}
          </p>
        </div>
      </div>

    </>
  )
}

export default App
