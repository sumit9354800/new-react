import { MdHomeFilled } from "react-icons/md";
import { SiApostrophe } from "react-icons/si";

function SideBar({ setNav,navItem,current }) {

  return (<>

    <div className="w-[250px] max-sm:w-[100%] h-screen bg-gray-900 px-2">
      <div>
        <ul className="flex flex-col gap-3 my-2">
          <li  onClick={() => setNav("card")} className={`hover:bg-gray-500 px-2 py-1 rounded-md ${current === "card" && "bg-gray-500"}`}>
            <button className="text-lg font-bold text-white mx-3 flex gap-2 items-center cursor-pointer"><MdHomeFilled className="text-2xl" /> Home</button>
          </li>
          <li onClick={()=> setNav("form")} className={`hover:bg-gray-500 px-2 py-1 rounded-md cursor-pointer  ${current === "form" && "bg-gray-500"}`}>
            <button className="text-lg font-bold text-white mx-3 flex gap-2 items-center cursor-pointer"><SiApostrophe className="text-2xl" /> Add Post</button>
          </li>
        </ul>
      </div>
    </div>

  </>)

}

export default SideBar