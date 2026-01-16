import { faMoon } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { IoSunny } from "react-icons/io5";
import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar({darkMode , toggleDarkMode}) {
    return (
        <div>
            <div className="navSection pt-10 smooth dark:bg-[#00223D] border-b-0 px-5 w-full">
                <div className="container mx-auto w-full md:w-[90%]">
                    <div className="flex items-center justify-between">
                        <div className="logo p-0">
                            <Link to={"/"} className='text-xl md:text-4xl text-[#013F89] dark:text-[#1761B9] smooth'>Job Sphere</Link>
                        </div>
                        <div className="btns flex items-center justify-center gap-2 lg:gap-5">

                            <Link to={"/login"} className='border smooth text-sm md:text-base hover:bg-[#013F89] hover:text-white dark:hover:bg-[#1761B9] dark:hover:border-[#1761B9] dark:border-white px-4 py-3 md:px-7 md:py-3  rounded-2xl text-[#013F89]  smooth smooth dark:text-white  '>
                                Login
                            </Link>

                            <Link to={"/register"} className='px-4 py-3 md:px-7 md:py-3  text-sm md:text-base bg-[#013F89] hover:bg-[#002b61]  dark:bg-[#1761B9] dark:hover:bg-[#164d90] smooth rounded-2xl text-white '>
                                Register
                            </Link>
                            <div onClick={() => { toggleDarkMode() }} className='toggle animate-slide-up rounded-xl smooth cursor-pointer'>
                                {darkMode ? (
                                    <div className='text-2xl text-yellow-400 text-center px-1.5 py-1.5 md:px-2.5 md:py-2.5  lg:px-3 lg:py-3' >
                                        <IoSunny />
                                    </div>
                                ) : (
                                    <FontAwesomeIcon icon={faMoon} size="lg" className='text-blue-400 px-1.5 py-1.5 md:px-2.5 md:py-2.5  lg:px-3 lg:py-3 mt-1 ' />
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
