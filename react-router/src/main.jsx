import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './routes/App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import FormComponent, { createPostAction } from './component/form.jsx'
import Card, { postLoader } from './component/card.jsx'

const router = createBrowserRouter([
  {
    path: '/', element: <App />,
    children: [
      { path: '/', element: <Card />, loader: postLoader },
      { path: '/create-post', element: <FormComponent /> , action: createPostAction },
    ],
  },

])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
