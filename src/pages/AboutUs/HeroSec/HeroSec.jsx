import React from 'react'
import image from "../../../assets/aboutImg.png"

export default function HeroSec() {
    return (
        <div id='hero' className='lg:py-10 scroll-mt-0 md:scroll-mt-60 lg:scroll-mt-40'>
            <div className="container mx-auto px-5">
                <div className="grid grid-cols-12 gap-7">
                    <div className="col-span-12 lg:col-span-6 flex flex-col items-center lg:items-start justify-center">
                        <h2 className='text-2xl md:text-5xl font-extrabold text-[#013F89] dark:text-[#1761B9] smooth text-center mb-2 md:mb-5'>
                            About Us
                        </h2>
                        <div className="titleBorder mx-auto  w-15 h-1 md:w-28 md:h-1.5 lg:mx-0"></div>
                        <p className='text-lg md:text-2xl text-center lg:text-start mb-2 md:mb-5 dark:text-white smooth '>
                            Our platform is designed to create a seamless hiring experience by connecting job seekers with companies through a modern, efficient, and role-based system. Job seekers can explore opportunities, apply using smart evaluation tools, and track their application progress. Companies manage their profiles and job vacancies with ease, while admins oversee users, companies, job listings, and platform analytics. With dedicated applications for job seekers and administrators, along with strict role-based access control, the platform ensures secure, organized, and streamlined interactions for all users.                         </p>
                    </div>
                    <div className="col-span-12 lg:col-span-6 ">
                        <img src={image} alt="aboutImg" loading='lazy' className='rounded-2xl w-full ' />
                    </div>
                </div>
            </div>
        </div>
    )
}
