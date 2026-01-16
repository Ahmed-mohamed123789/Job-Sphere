import React, { useEffect, useState } from "react";
import "flowbite/dist/flowbite.min.js";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark, faMoon, faBars } from "@fortawesome/free-solid-svg-icons";
import { IoSunny } from "react-icons/io5";
import { Link, NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { Link as ScrollLink } from "react-scroll";

export default function AboutNavbar({ darkMode, toggleDarkMode }) {
    const [openNav, setOpenNav] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            <nav
                className={`navSection bg-white smooth dark:bg-[#00223D] border-b border-[#00223D] dark:border-white px-5
            ${isScrolled ? "fixed top-0 left-0 right-0 z-20  " : "relative top-0 "}
        `}
            >
                <div
                    className="max-w-screen-2xl mx-auto flex items-center justify-between py-0"
                >
                    <div className="logo p-0">
                        <Link to={"/"} className='text-2xl md:text-4xl text-[#013F89] dark:text-[#1761B9] smooth'>Job Sphere</Link>
                    </div>

                    <div className="flex items-center justify-center md:gap-24 gap-6 sm:gap-16 py-2 sm:py-1 md:order-2">
                        <div className="icons relative flex items-center gap-2">
                            {/* single dark toggle  */}
                            <button
                                onClick={toggleDarkMode}
                                aria-pressed={darkMode}
                                aria-label="Toggle dark mode"
                                className="toggle animate-slide-up rounded-xl smooth cursor-pointer focus:outline-none "
                            >
                                {darkMode ? (
                                    <div className="text-2xl text-yellow-400 text-center px-1.5 py-1.5 md:px-2.5 md:py-2.5 lg:px-3 lg:py-3">
                                        <IoSunny />
                                    </div>
                                ) : (
                                    <FontAwesomeIcon
                                        icon={faMoon}
                                        size="lg"
                                        className="text-blue-400 px-1.5 py-1.5 md:px-2.5 md:py-2.5 lg:px-3 lg:py-3 mt-1"
                                    />
                                )}
                            </button>

                            {/* Open main menu */}
                            <button
                                type="button"
                                onClick={() => setOpenNav((p) => !p)}
                                aria-expanded={openNav}
                                aria-controls="main-navigation"
                                className="inline-flex cursor-pointer lg:hidden items-center px-1 pt-1 justify-center text-2xl rounded-lg text-[#013F89] hover:text-[#002b61]  dark:text-[#1761B9] dark:hover:text-[#164d90] smooth focus:outline-none focus:ring-2"
                            >
                                <span className="sr-only">Open main menu</span>
                                <FontAwesomeIcon icon={faBars} className="text-3xl sm:text-3xl smooth" />
                            </button>
                        </div>

                        {openNav && (
                            <div
                                onClick={() => setOpenNav(false)}
                                className="lg:hidden fixed top-0 right-0 w-full h-full bg-black/50 backdrop-blur-sm z-50 smooth"
                            />
                        )}

                    </div>
                    <div
                        id="main-navigation"
                        className={`fixed lg:p-0 top-0 right-0 w-80 h-screen flex flex-col z-50 transform smooth bg-[#0A2A5B] dark:bg-[#00223D] smooth lg:bg-transparent
                                    sm:w-100
                                    lg:static lg:translate-x-0 lg:opacity-100 lg:pointer-events-auto lg:flex lg:items-center lg:w-auto lg:h-auto
                                    ${openNav ? "translate-x-0 opacity-100 pointer-events-auto" : "translate-x-full opacity-0 pointer-events-none"}`}>

                        <div className="lg:hidden text-3xl absolute arExitBtn top-4 -left-12">
                            <FontAwesomeIcon
                                icon={faXmark}
                                className="cursor-pointer text-white"
                                onClick={() => setOpenNav(false)}
                            />
                        </div>

                        <motion.ul
                            initial={{ x: 150, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ duration: 0.3 }}
                            className=" py-5 flex flex-col lg:flex-row items-start lg:items-center justify-center "
                        >
                            <li>
                                <li>
                                    <a
                                        href="#hero"
                                        onClick={() => setOpenNav(false)}
                                        className="block w-full text-start lg:text-center text-white px-6 py-3 bg-transparent smooth lg:text-[#013F89] dark:lg:text-[#1761B9]"
                                    >
                                        About Us
                                    </a>
                                </li>

                            </li>
                            {/* Features */}
                            <li>
                                <a
                                    href="#Features"
                                    onClick={() => setOpenNav(false)}
                                    className="block w-full text-start lg:text-center px-6 py-3 smooth text-white lg:text-[#013F89] dark:lg:text-[#1761B9] cursor-pointer">
                                    Features
                                </a>
                            </li>
                            
                            {/* Service */}
                            <li>
                                <a
                                    href="#Services"
                                    onClick={() => setOpenNav(false)}
                                    className="block w-full text-start lg:text-center px-6 py-3 smooth text-white lg:text-[#013F89] dark:lg:text-[#1761B9] cursor-pointer">
                                    Service
                                </a>
                            </li>

                            {/* Our Team */}
                            <li>
                                <a
                                    href="#Team"
                                    onClick={() => setOpenNav(false)}
                                    className="block w-full text-start lg:text-center px-6 py-3 smooth text-white lg:text-[#013F89] dark:lg:text-[#1761B9] cursor-pointer">
                                    Our Team
                                </a>
                            </li>

                        </motion.ul>


                        <div className="btns flex items-center justify-center gap-2 lg:gap-5 lg:hidden mt-10">

                            <Link to={"/login"} className='border smooth  lg:border-[#013F89] lg:text-[#013F89] border-white px-4 py-3 md:px-7 md:py-3  rounded-2xl text-white smooth smooth dark:text-white  '>
                                Login
                            </Link>

                            <Link to={"/register"} className='px-4 py-3 md:px-7 md:py-3  bg-[#013F89]   dark:bg-[#1761B9]  smooth rounded-2xl text-white '>
                                Register
                            </Link>

                        </div>
                    </div>
                </div>
            </nav>





        </>
    );
}
