import React from 'react'
import { Link } from 'react-router-dom'
function Contact() {
  return (
    <>
      <div className='flex h-screen items-center justify-center '>

        <div className='bg-slate-200 border p-6 rounded shadow-md w-[400px] hover:scale-105 duration-200  '>
          <h1 className='text-xl mb-4 text-center text-blue-600 font-bold'>Contact Us</h1>
          <div className='space-y-3'>
            <span className='text-black' >Name: </span>
            <input type="text" placeholder='Enter your name'
              className='w-full border px-2 py-1 rounded' />
            <br />
            <span className='text-black'>Email: </span>
            <input type="email"
              placeholder='Enter your email'
              className='w-full border px-2 py-1 rounded' />
            <br />
            <span className='text-black'>Message: </span>
            <textarea type="message" placeholder='message'
              className='w-full border px-2 py-1 rounded' />
            <br />
          </div>
          <div className='mt-6'>
            <Link to='/' className='bg-blue-500 text-white rounded-md px-2 py-1' >Submit</Link>
          </div>
        </div>
      </div>
    </>
  )
}

export default Contact
