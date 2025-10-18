import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import { createBrowserRouter, RouterProvider } from 'react-router'
// components
import App from './App.jsx'
import AboutUs from './components/about.jsx'
import ErrorPage from './components/errorPage.jsx'
import Courses from './components/courses.jsx'


const router = createBrowserRouter([
  {
    path: '/',
    element: <App />
  },
  {
    path: 'components/about.jsx',
    element: <AboutUs />
  },
  {
    path: '*',
    element: <ErrorPage />
  },
  {
    path: 'components/courses.jsx',
    element: <Courses />
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
// site by tsotne bajelidze