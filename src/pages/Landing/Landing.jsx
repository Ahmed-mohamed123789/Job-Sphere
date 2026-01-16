import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { motion } from "framer-motion"
import React, { useEffect } from 'react'
import landing from "../../assets/landing.png"
import { Link } from 'react-router-dom'

export default function Landing() {


    
        const usePageTitle = (title) => {
            useEffect(() => {
                document.title = title;
            }, [title]);
        };
        usePageTitle(" Job Sphere ")
    return (
        <div className=' smooth dark:bg-[#00223D] py-4.5'>
            <div className="landingPage mt-5 lg:mt-20 w-full md:w-[95%] mx-auto">
                <div className="container mx-auto pb-12 px-10">
                    <div className="grid grid-cols-12 ">
                        <motion.div
                            initial={{ opacity: 0, y: 60 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            className="left col-span-12 lg:col-span-6">
                            <h2 className='text-[#013F89] dark:text-[#1761B9] smooth  font-medium text-center lg:text-start text-3xl md:text-6xl mb-5'>
                                Get Hired Faster
                            </h2>
                            <h2 className='text-[#013F89] dark:text-[#1761B9] smooth font-medium text-center lg:text-start text-3xl md:text-6xl mb-5'>
                                With AI Feedback
                            </h2>
                            <p className='text-xl md:text-2xl text-center lg:text-start smooth dark:text-white lg:max-w-sm mb-10'> Apply for jobs and get instant AI analysis on your CV to improve your acceptance chances  </p>
                            <div className="btns hidden  lg:flex items-center justify-center lg:justify-start gap-7  mb-10">
                                <Link to={""} className='px-4 py-3 md:px-7 md:py-3 text-sm md:text-base bg-[#013F89] hover:bg-[#002b61] dark:bg-[#1761B9] dark:hover:dark:bg-[#164d90] smooth rounded-2xl text-white '>
                                    Analyze My CV
                                </Link>

                                <Link to={"/login"} className='px-4 py-3 md:px-7 md:py-3 text-sm md:text-base bg-[#013F89] hover:bg-[#002b61]  dark:bg-[#1761B9] dark:hover:dark:bg-[#164d90] smooth rounded-2xl text-white '>
                                    Browse Jobs
                                </Link>
                            </div>
                            <p className='text-xl md:text-2xl text-center lg:text-start smooth dark:text-white hidden lg:block'> Want to know more about our platform?
                                <Link to={"/about-us"} className='text-[#013F89] dark:text-[#1761B9] smooth'> Click Here </Link>
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 100 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 1 }}
                            className="right col-span-12 lg:col-span-6 flex flex-col items-center justify-center">
                            <div className="img mt-10 flex items-center justify-center lg:justify-start mb-10">
                                <img src={landing} alt="landingImg" loading='lazy' className='lg:w-140 px-5 ' />
                            </div>
                            <div className="btns flex items-center justify-center lg:justify-start gap-7 lg:hidden mb-10">
                                <Link to={""} className='px-4 py-3 md:px-7 md:py-3 text-sm md:text-base bg-[#013F89] hover:bg-[#002b61] dark:bg-[#1761B9] dark:hover:dark:bg-[#164d90] smooth rounded-2xl text-white '>
                                    Analyze My CV
                                </Link>

                                <Link to={"/login"}  onClick={() => scrollToTop()} className='px-4 py-3 md:px-7 md:py-3 text-sm md:text-base bg-[#013F89] hover:bg-[#002b61]  dark:bg-[#1761B9] dark:hover:dark:bg-[#164d90] smooth rounded-2xl text-white '>
                                    Browse Jobs
                                </Link>
                            </div>
                            <p className='text-xl md:text-2xl text-center lg:text-start smooth dark:text-white lg:hidden'> Want to know more about our platform?
                                <Link to={"/about-us"} className='text-[#013F89] dark:text-[#1761B9] smooth'> Click Here </Link>
                            </p>
                            
                        </motion.div>

                    </div>
                </div>
            </div>

        </div>
    )
}
