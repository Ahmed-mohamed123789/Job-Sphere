import React from 'react'
import elsawaf from "../../../assets/pictures__team/ahmed_elsawaf.jpg"
import ibrahim from "../../../assets/pictures__team/ibrahem.jpg"
import elsharkawy from "../../../assets/pictures__team/ahmed_elsharkawy.jpg"
import helmy from "../../../assets/pictures__team/ahmed_helmy.jpg"
import basuony from "../../../assets/pictures__team/ahmed_basuony.jpg"
import ali from "../../../assets/pictures__team/ali.jpg"
import quela from "../../../assets/pictures__team/quela.jpg"
import aml from "../../../assets/pictures__team/aml.jpg"
import sara from "../../../assets/pictures__team/sara.jpg"
export default function TeamSec() {
    const team = [
        {
            id: 1,
            name: "Ahmed Moataz Elsawaf",
            role: "Frontend Developer",
            img: elsawaf,
        },
        {
            id: 2,
            name: "Ibrahim samy Attiwi",
            role: "Backend Developer",
            img: ibrahim,
        },
        {
            id: 3,
            name: "Ahmed Mohamed Al-shrqawy ",
            role: "Frontend Developer",
            img: elsharkawy ,
        },
        {
            id: 4,
            name: " Ahmed Mohamed Helmy ",
            role: "Frontend Developer",
            img:  helmy,
        },
        {
            id: 5,
            name: "Ahmed Mohamad Bassiouni",
            role: "SQL",
            img: basuony ,
        },
        {
            id: 6,
            name: "Ali Ibrahim Abu Shabana",
            role: "Cyber Security",
            img:  ali,
        },
        {
            id:7 ,
            name: "Mahmoud Ibrahim Kuwaila",
            role: "Cyber Security",
            img:  quela,
        },
        {
            id: 8,
            name: "Aml Rafiq Mahmoud Khadr",
            role: "UI/UX Design",
            img: aml ,
        },
        {
            id: 9,
            name: "Sarah Rabie Abdel Raouf",
            role: "UI/UX Design",
            img:   sara,
        },
    ];
    return (
        <div id='Team' className='scroll-mt-10 lg:scroll-mt-25'>
            <section className={`py-16`} aria-labelledby="our-team">
                <div className="max-w-7xl mx-auto px-6">
                    <h2
                        id="our-team"
                        className="text-2xl md:text-5xl font-extrabold tracking-tight text-center text-[#013F89] smooth dark:text-[#1761B9]  mb-5"
                    >
                        Our Team
                    </h2>
                    <div className="titleBorder mx-auto w-15 h-1 md:w-28 md:h-1.5 "></div>
                    <p className="mt-3 max-w-2xl mx-auto text-sm md:text-lg text-slate-600 smooth dark:text-slate-300 text-center">
                        Meet the talented team behind the platform — dedicated to delivering a seamless hiring experience.
                    </p>

                    <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                        {team.map((member) => (
                            <div
                                key={member.id}
                                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 shadow-md hover:shadow-xl transition duration-300"
                            >
                                <img
                                    src={member.img}
                                    alt={member.name}
                                    className="w-60 h-60 rounded-2xl object-cover mx-auto"
                                />

                                <h3 className="mt-4 text-xl font-semibold text-center text-slate-900 dark:text-white">
                                    {member.name}
                                </h3>
                                <p className="text-center text-slate-600 dark:text-slate-300">
                                    {member.role}
                                </p>

                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}
