import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Login from './Login';
import Logout from './Logout';
import { useAuth } from '../context/AuthProvider';
function Navbar() {

    const [authUser, setAuthUser] = useAuth()



    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("theme", theme);
    }, [theme]);

    const [sticky, setSticky] = useState(false)
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 0) {
                setSticky(true)
            }
            else {
                setSticky(false)
            }
        }
        window.addEventListener('scroll', handleScroll)
        return () => {
            window.removeEventListener('scroll', handleScroll)
        }
    }, [])
    const navItems = (
        // className=" text-black dark:text-white active:text-white"
        <>
            <li><Link className=" text-black dark:text-white active:text-white" to='/'>Home</Link></li>
            <li><Link className=" text-black dark:text-white active:text-white" to='/course'>Course</Link></li>
            <li><Link className=" text-black dark:text-white active:text-white" to='/contact'>Contact</Link></li>
            <li><Link className=" text-black dark:text-white active:text-white" to='/about'>About</Link></li>
        </>
    );
    return (
        <div className={`fixed top-0 left-0 w-full z-50 max-w-screen-2xl container mx-auto md:px-20 px-4
             ${sticky ? 'sticky-navbar shadow-md bg-base-200 duration-300 transition-all ease-in-out' : ""}`}>
            <div className="navbar bg-base-100 shadow-sm">
                <div className="navbar-start">
                    <div className="dropdown">

                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">

                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex={0}
                            className="menu menu-sm  dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            {navItems}
                        </ul>
                    </div>

                    <a className="btn btn-ghost text-xl">BookStore</a>
                </div>
                <div className="navbar-end space-x-3">
                    <div className="navbar-center hidden lg:flex">
                        <ul className="menu menu-horizontal px-1">
                            {navItems}
                        </ul>
                    </div>
                    <div className="hidden md:block">
                        <input
                            type="text"
                            placeholder="Search..."
                            className=" w-full max-w-2xl mx-2 px-2 outline-none dark:bg-gray-400 dark:text-white"

                        />
                    </div>
                    <div>
                        <input
                            type="checkbox"
                            className="toggle"
                            checked={theme === "dark"}
                            onChange={() =>
                                setTheme(prev => prev === "dark" ? "light" : "dark")
                            }
                        />
                    </div>

                    {
                        authUser ? <Logout /> :
                            <div>
                                <a className="bg-black text-white px-3 py-2.5 rounded-md mx-2 hover:bg-gray-800 transition duration-200 focus:text-white active:text-white"
                                    onClick={() => document.getElementById('my_modal_3').showModal()}>
                                    Login
                                </a>

                                <Login />
                            </div>
                    }




                </div>
            </div>
        </div>
    )
}

export default Navbar





