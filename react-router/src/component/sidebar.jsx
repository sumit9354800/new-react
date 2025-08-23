import { MdHomeFilled } from "react-icons/md";
import { SiApostrophe } from "react-icons/si";
import { Link } from "react-router";

function SideBar() {

  return (<>

    <div className="w-[250px] max-sm:w-[100%] min-h-[100vh] h-auto bg-[#141C26] px-2">
      <div>
        <ul className="flex flex-col gap-3 my-2">
          <li className={`hover:bg-gray-500 px-2 py-1 rounded-md`}>
            <Link to="/" className="text-lg font-bold text-white mx-3 flex gap-2 items-center cursor-pointer"><MdHomeFilled className="text-2xl" /> Home</Link>
          </li>
          <li className={`hover:bg-gray-500 px-2 py-1 rounded-md cursor-pointer`}>
            <Link to="/create-post" className="text-lg font-bold text-white mx-3 flex gap-2 items-center cursor-pointer"><SiApostrophe className="text-2xl" /> Add Post</Link>
          </li>
        </ul>
      </div>
    </div>

  </>)

}

export default SideBar