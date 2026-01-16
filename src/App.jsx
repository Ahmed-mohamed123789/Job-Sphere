
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Layout from './components/Layout/Layout'
import Landing from './pages/Landing/Landing'
import Login from './pages/Login/Login'
import Register from './pages/Register/Register'
import UserContextProvider from './Context/UserContext'
import Jobs from './pages/Jobs/Jobs'
import Layout2 from './components/Layout2/Layout2'
import AboutUs from './pages/AboutUs/AboutUs'
import ForgetPassword from './pages/ForgetPassword/ForgetPassword'
import VerifyCode from './pages/VerifyCode/VerifyCode'
import UpdatePassword from './pages/UpdatePassword/UpdatePassword'
import HomeNavbar from './components/HomeNavbar/HomeNavbar'
import Layout3 from './components/LayOut3/LayOut3'
import Home from './pages/Home/Home'
import Application from './pages/Application/Application'
import Analyze from './pages/Analyze/Analyze'
import Message from './pages/message/message'
// import Layout3 from './components/LayOut3/LayOut3'

function App() {

const router = createBrowserRouter([

  {
    element: <Layout />,
    children: [
      { index: true, element: <Landing /> },
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
      { path: "forgetPassword", element: <ForgetPassword /> },
      { path: "verify-code", element: <VerifyCode /> },
      { path: "update-password", element: <UpdatePassword /> },
    ]
  },

  // About section
  {
    element: <Layout2 />,
    children: [
      { path: "about-us", element: <AboutUs /> },
    ]
  },

  {
    element: <Layout3 />,
    children: [
      { index:true, element: <Landing /> }, 
      { path: "home", element: <Home /> }, 
      {path:"about-us",element:<AboutUs />},
      {path:"jops",element:<Jobs />},
      {path:"Application",element:<Application />},
      {path:"message",element:<Message />},
      {path:"Analyze",element:<Analyze />},
    ]
  }

])




  return (
    <>

      <div>
        <UserContextProvider>
          <RouterProvider router={router} />
        </UserContextProvider>
      </div>

    </>
  )
}

export default App
