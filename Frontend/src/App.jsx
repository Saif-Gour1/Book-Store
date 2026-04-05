import React from 'react'
import Home from './Home/Home'
import { Navigate, Route, Routes } from 'react-router-dom'
import Courses from './courses/Courses'
import Contacts from './contact/Contacts'
import Abouts from './about/Abouts'
import Signup from './Components/Signup'
import { Toaster } from 'react-hot-toast'
import { useAuth } from './context/AuthProvider'
function App() {

  const [authUser, setAuthuser] = useAuth()
  console.log(authUser);
  return (
    <div>
      {/* <Home />
      <Course /> */}

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/course' element={authUser ? <Courses /> : <Navigate to='/signup' />} />
        <Route path='/contact' element={<Contacts />} />
        <Route path='/about' element={<Abouts />} />
        <Route path='/signup' element={<Signup />} />
      </Routes>
      <Toaster />
    </div>
  )
}
export default App
