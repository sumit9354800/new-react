import { Form, redirect } from "react-router";

function FormComponent() {

  // const navigate = useNavigate();

  // const { formHandler } = useContext(CreateContext)
  // const userIdRef = useRef()
  // const titleRef = useRef()
  // const bodyRef = useRef()
  // const hastagRef = useRef()
  // const likeRef = useRef()
  // const dislikeRef = useRef()

  // const onClickHandler = (e) => {
  //   e.preventDefault()
  //   const userId = userIdRef.current.value
  //   const title = titleRef.current.value
  //   const body = bodyRef.current.value  
  //   const tags = hastagRef.current.value.split(" ");
  //   const likes = likeRef.current.value
  //   const dislikes = dislikeRef.current.value
  //   fetch('https://dummyjson.com/posts/add', {
  //     method: 'POST',
  //     headers: { 'Content-Type': 'application/json' },
  //     body: JSON.stringify({
  //       userId: userId,
  //       title: title,
  //       body: body,
  //       tags: tags,
  //       reactions: { likes, dislikes },
  //     })
  //   })
  //     .then(res => res.json())
  //     .then(post => {
  //       formHandler(post)
  //       navigate("/")
  //     });

  //   userIdRef.current.value = ""
  //   titleRef.current.value = ""
  //   bodyRef.current.value = ""
  //   hastagRef.current.value = ""
  //   likeRef.current.value = ""
  //   dislikeRef.current.value = ""
  // }

  return (<>

    <div className="flex justify-center w-full h-[100%]">
      <Form method="POST" className="w-full max-w-sm p-4 bg-white border border-gray-200 rounded-lg shadow-sm sm:p-6 md:p-8 dark:bg-gray-800 dark:border-gray-700">
        <div className="space-y-6">
          <h5 className="text-xl font-medium text-gray-900 dark:text-white">Add To Your Post</h5>
          <div>
            <label htmlFor="userId" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your User Id</label>
            <input type="text" name="userId" id="title" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white" placeholder="" required />
          </div>
          <div>
            <label htmlFor="title" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your title</label>
            <input type="text" name="title" id="title" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white" placeholder="" required />
          </div>
          <div>
            <textarea name="discription" id="" cols="30" rows="3" className="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Your Discription" required></textarea>
          </div>
          <div>
            <label htmlFor="hastag" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your Hastag</label>
            <input type="text" name="tags" id="hastag" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white" required />
          </div>
          <div>
            <label htmlFor="likes" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your Like</label>
            <input type="number" name="likes" id="likes" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white" required />
          </div>
          <div>
            <label htmlFor="dislikes" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your disLike</label>
            <input type="number" name="dislikes" id="dislikes" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white" required />
          </div>
          {/* <div>
            <label htmlFor="reaction" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your Reaction</label>
            <input type="text" name="reaction" id="reaction" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white" required />
          </div> */}
          <button type="submit" className="w-full text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Submit Post </button>
        </div>
      </Form>
    </div>

  </>)

}

export async function createPostAction(data) {

  const formData = await data.request.formData();
  const postData = Object.fromEntries(formData);
  postData.tags = postData.tags.split(" ");
  console.log(postData)

  fetch('https://dummyjson.com/posts/add', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(postData)
  })
    .then(res => res.json())
    .then(post => {
      console.log(post)
    });

  return redirect('/create-post')

}

export default FormComponent;