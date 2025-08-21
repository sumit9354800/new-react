import { MdDeleteForever } from "react-icons/md";
import { AiFillLike } from "react-icons/ai";
import { AiFillDislike } from "react-icons/ai";
import { useContext } from "react";
import { CreateContext } from "../store/context-store";

function AllCard({ allItem, deleteIndex }) {
  const hastags = allItem.tags
  const { deletePost } = useContext(CreateContext);

  // console.log(hastage);

  return (<>
    <div className="p-5 w-5/12 relative max-sm:w-full max-md:w-6/12 max-lg:w-6/12 ">
      <button onClick={() => deletePost(deleteIndex)} className="absolute p-1 inline-flex items-center text-3xl justify-center w-[30px] h-[30px] font-bold text-white bg-red-500 border-2 border-white rounded-full -top-0 -end-0"><MdDeleteForever /></button>
      <div className="p-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
        <a href="#">
          <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white max-md:text-xl">{allItem.title}</h5>
        </a>
        <p className="mb-3 font-normal text-gray-700 dark:text-gray-400 max-sm:text-sm">{allItem.body}</p>
        <div className="flex flex-wrap gap-2">
          {hastags.map((items, index) => (
            <a href="#" key={index} className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
              {`#${items}`}
            </a>
          ))}
        </div>
        <p className="bg-sky-100 flex items-center gap-5 my-5 py-2 border-2 border-sky-500 p(allItem.reactionsx-1 text-xl rounded-md">
          <span className="flex gap-2"><AiFillLike /> {allItem.reactions.likes}</span>
          <span className="flex gap-2"><AiFillDislike /> {allItem.reactions.dislikes}</span>
        </p>
      </div>
    </div>

  </>)

}

export default AllCard;