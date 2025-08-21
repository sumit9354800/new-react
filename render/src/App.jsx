
import { FaReact , FaJs, FaNode } from "react-icons/fa";
import { RiTailwindCssFill } from "react-icons/ri";
import { useState } from "react";



function App() {

  let description = [
    { title: "React js", description: "A JavaScript library for building user interfaces" },
    { title: "Node js", description: "JavaScript runtime built on Chrome's V8 JavaScript engine" },
    { title: "Tailwind", description: "A utility-first CSS framework for creating custom designs" },
    { title: "JavaScript", description: "A programming language that conforms to the ECMAScript specification" }
  ]


  let [current, setCurrent] = useState(description[0]);


  return (
    <>
      <div className="flex gap-5">
        <button className="bg-blue-500 text-5xl text-white px-4 py-2 rounded" onClick={() => setCurrent(description[0])}><FaReact  /></button>
        <button className="bg-blue-500 text-5xl text-white px-4 py-2 rounded" onClick={() => setCurrent(description[1])}><FaNode /></button>
        <button className="bg-blue-500 text-5xl text-white px-4 py-2 rounded" onClick={() => setCurrent(description[2])}><RiTailwindCssFill /></button>
        <button className="bg-blue-500 text-5xl text-white px-4 py-2 rounded" onClick={() => setCurrent(description[3])}><FaJs /></button>
      </div>

      <div className="mt-10 p-5 bg-gray-100 rounded shadow-md">
        <h1 className="text-2xl font-bold mt-5">{current.title}</h1>
        <p className="mt-2 text-gray-700">{current.description}</p>
      </div>
    </>
  )
}

export default App
