import React from 'react'
import { CiSearch, CiBookmark } from "react-icons/ci";
import { FiFileText, FiUsers, FiBarChart2 } from "react-icons/fi";
import { IoLayersSharp, IoShieldCheckmarkOutline, IoEyeOutline } from "react-icons/io5";
import { FaArchive } from "react-icons/fa";


export default function FeaturesSec() {
    const features = [
        {
            id: 1,
            title: "Smart Job Search",
            desc:
                "Find roles quickly with keyword search and advanced filters (Full-Time, Remote, Hybrid, Contract).",
            icon: CiSearch,
        },
        {
            id: 2,
            title: "Seamless Application Process",
            desc:
                "Apply with existing or uploaded resumes and receive AI-powered compatibility scores and improvement tips.",
            icon: FiFileText,
        },
        {
            id: 3,
            title: "Application Tracking",
            desc:
                "Track application status (Pending / Approved / Rejected) with a clear timeline and history.",
            icon: IoLayersSharp,
        },
        {
            id: 4,
            title: "Company & Job Management",
            desc:
                "Company owners can manage profiles, job vacancies, and categories with archive (soft-delete) support.",
            icon: FaArchive,
        },
        {
            id: 5,
            title: "User Management System",
            desc:
                "Admins can view, edit, and archive user accounts to keep the platform secure and organized.",
            icon: FiUsers,
        },
        {
            id: 6,
            title: "Analytics Dashboard",
            desc:
                "Get insights on active users, job post performance, application counts, top jobs and conversion rates.",
            icon: FiBarChart2,
        },
        {
            id: 7,
            title: "Role-Based Access Control",
            desc:
                "Strict RBAC for Job App and Admin Dashboard so every user sees only what they should.",
            icon: IoShieldCheckmarkOutline,
        },
        {
            id: 8,
            title: "Saved Jobs",
            desc:
                "Save favorite job opportunities for quick access and review anytime without searching again.",
            icon: CiBookmark,
        },
        {
            id: 9,
            title: "Enhanced Job Insights",
            desc:
                "View key details at a glance such as salary ranges, job type indicators, and company highlights for faster decision-making.",
            icon: IoEyeOutline,
        },
    ];
    return (
        <div id='Features' className='scroll-mt-20 md:scroll-mt-20 lg:scroll-mt-25'>
            <section className={`py-12 `} aria-labelledby="our-features">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 id="our-features" className="text-2xl md:text-5xl font-extrabold tracking-tight text-center text-[#013F89] smooth dark:text-[#1761B9]  mb-5">
                        Our Features
                    </h2>
                    <div className="titleBorder mx-auto w-15 h-1 md:w-28 md:h-1.5 "></div>
                    <p className="mt-3 max-w-2xl mx-auto text-sm md:text-lg text-slate-600 smooth dark:text-slate-300 text-center">
                        Powerful tools built to simplify hiring — for job seekers, company owners and admins.
                    </p>


                    <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {features.map((f) => (
                            <article
                                key={f.id}
                                className="group relative rounded-2xl border border-slate-100 smooth dark:border-slate-800 bg-white smooth dark:bg-slate-900 p-6 shadow-sm hover:shadow-lg smooth"
                            >
                                <div className="flex items-start gap-4">
                                    <div className="flex h-10 w-20 items-center justify-center rounded-lg bg-indigo-50 smooth dark:bg-blue-900/30 text-[#013F89] smooth dark:text-[#1761B9]">
                                        <f.icon className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h3 className=" text-base font-semibold text-slate-900 smooth dark:text-slate-100">{f.title}</h3>
                                        <p className="mt-2 text-sm text-slate-600 smooth dark:text-slate-300">{f.desc}</p>
                                    </div>
                                </div>

                            </article>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}
