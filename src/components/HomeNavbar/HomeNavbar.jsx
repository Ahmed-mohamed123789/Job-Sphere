import React, { useEffect, useState } from "react";
import "flowbite/dist/flowbite.min.js";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark, faMoon, faBars } from "@fortawesome/free-solid-svg-icons";
import { IoSunny } from "react-icons/io5";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import img from "../../assets/pictures__team/WhatsApp Image 2025-08-04 at 17.23.21_1d389411.jpg";

import { AiFillHome, AiOutlineInfoCircle } from "react-icons/ai";
import { FaBriefcase, FaFolderOpen, FaRegCommentDots } from "react-icons/fa";
import { PiNoteBold } from "react-icons/pi";

export default function HomeNavbar({ darkMode, toggleDarkMode }) {
    const [openNav, setOpenNav] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    function handleLogout() {
        localStorage.removeItem("userToken");
        navigate("/login");
    }

    return (
        <>
<nav
  className={`navSection fixed w-full top-0 left-0 z-20 transition-all duration-300 bg-white dark:bg-[#00223D]
    ${isScrolled ? "bg-white dark:bg-[#00223D] shadow-md py-2" : "bg-transparent py-4"}
  `}
>

                <div className="max-w-screen-2xl mx-auto flex items-center justify-between py-0 dark:text-white">

                    {/* Logo */}
                    <div className="logo p-0">
                        <Link to={"home"} className="text-2xl md:text-4xl text-[#013F89] dark:text-white smooth">
                            Job Sphere
                        </Link>
                    </div>

                    {/* Right section */}
                    <div className="flex items-center justify-center md:gap-24 gap-6 sm:gap-16 py-2 sm:py-1 md:order-2">

                        <div className="icons relative flex items-center gap-2">

                            {/* Dark mode toggle */}
                            <button
                                onClick={toggleDarkMode}
                                aria-pressed={darkMode}
                                aria-label="Toggle dark mode"
                                className="toggle animate-slide-up rounded-xl smooth cursor-pointer"
                            >
                                {darkMode ? (
                                    <div className="text-2xl text-yellow-400 px-1.5 py-1.5 md:px-2.5 md:py-2.5 lg:px-3 lg:py-3">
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

                            {/* ---------- DESKTOP ONLY: Logout + User ---------- */}
                            <div className="hidden lg:flex items-center gap-4 ml-4">
                                <button
                                    onClick={handleLogout}
                                    className="border border-red-600 text-red-600 px-4 py-2 rounded-xl hover:bg-red-600 hover:text-white smooth"
                                >
                                    Logout
                                </button>

                                <Link className="flex items-center gap-2">
                                    <h4 className="dark:text-white">Ahmed Mohamed</h4>
                                    <img className="w-[40px] h-[40px] rounded-full" src={img} alt="" />
                                </Link>
                            </div>
                            {/* -------------------------------------------------- */}

                            {/* Mobile menu icon */}
                            <button
                                type="button"
                                onClick={() => setOpenNav((p) => !p)}
                                aria-expanded={openNav}
                                aria-controls="main-navigation"
                                className="inline-flex cursor-pointer lg:hidden items-center px-1 pt-1 justify-center text-2xl rounded-lg text-[#013F89] dark:text-[#1761B9] hover:text-[#002b61] smooth"
                            >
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

                    {/* Mobile Slide Menu */}
<div
    id="main-navigation"
    className={`fixed top-0 right-0  w-80 h-screen flex flex-col items-end z-50 transform smooth 
    lg:p-0 lg:bg-transparent lg:static lg:translate-x-0 lg:opacity-100 lg:pointer-events-auto lg:flex lg:items-center lg:w-auto lg:h-auto
    ${openNav ? "translate-x-0 opacity-100" : "translate-x-full opacity-0 pointer-events-none"}`}
>
                        {/* Exit icon for mobile */}
                        <div className="lg:hidden text-3xl absolute top-4 -left-12">
                            <FontAwesomeIcon
                                icon={faXmark}
                                className="cursor-pointer text-white"
                                onClick={() => setOpenNav(false)}
                            />
                        </div>

                        {/* Menu items */}
                        <motion.ul
                            initial={{ x: 150, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ duration: 0.3 }}
                            className="py-4 flex flex-col lg:flex-row items-end mr-3 md:mr-0 lg:items-center justify-center gap-5 dark:text-white text-[#013F89]"
                        >
                            <li>
                                <NavLink
                                    to="home"
                                    onClick={() => setOpenNav(false)}
                                    className="w-full flex items-center p-2 rounded-xl smooth"
                                >
                                    <AiFillHome className="mr-1" />
                                    Home
                                </NavLink>
                            </li>

                            <li>
                                <NavLink
                                    to="jops"
                                    onClick={() => setOpenNav(false)}
                                    className=" w-full p-2 flex items-center  rounded-xl smooth"
                                >
                                    <FaBriefcase className="mr-2" />
                                    Jobs
                                </NavLink>
                            </li>

                            <li>
                                <NavLink
                                    to="Application"
                                    onClick={() => setOpenNav(false)}
                                    className=" w-full flex flex-row-reverse lg:flex-row  items-center p-2 rounded-xl smooth"
                                >
                                    <FaFolderOpen className="ml-2 md:ml-0 mr-2" />
                                    My Application
                                </NavLink>
                            </li>

                            <li>
                                <NavLink
                                    to="message"
                                    onClick={() => setOpenNav(false)}
                                    className=" w-full p-2 flex items-center rounded-xl smooth"
                                >
                                    <FaRegCommentDots className="mr-2" />
                                    Message
                                </NavLink>
                            </li>

                            <li>
                                <NavLink
                                    to="Analyze"
                                    onClick={() => setOpenNav(false)}
                                    className="flex items-center w-full p-2 rounded-xl smooth"
                                >
                                    <PiNoteBold className="mr-2" />
                                    Analyze My CV
                                </NavLink>
                            </li>

                            <li>
                                <NavLink
                                    to="About-us"
                                    onClick={() => setOpenNav(false)}
                                    className="flex items-center w-full p-2 rounded-xl smooth"
                                >
                                    <AiOutlineInfoCircle className="mr-2" />
                                    About Us
                                </NavLink>
                            </li>

                            {/* -------- MOBILE ONLY: Logout + User -------- */}
                            <div className="lg:hidden flex flex-col w-full px-6 mt-4 gap-3 text-[#013F89] dark:text-white">
                                <button
                                    onClick={handleLogout}
                                    type="button"
                                    className="border border-red-600 text-red-600 px-4 py-3 rounded-xl text-center hover:bg-red-600 hover:text-white smooth"
                                >
                                    Logout
                                </button>

                                <Link className="flex items-center gap-3 mt-2">
                                    <h4 className="dark:text-white">Ahmed Mohamed</h4>
                                    <img className="w-[40px] h-[40px] rounded-full" src={img} alt="" />
                                </Link>
                            </div>
                            {/* ------------------------------------------- */}

                        </motion.ul>

                    </div>

                </div>
            </nav>
        </>
    );
}
