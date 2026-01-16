import React from 'react'
import { FaSearch, FaInbox, FaMicrochip, FaBuilding, FaShieldAlt, FaUsers, FaChartBar, FaRegFileAlt, FaBell } from "react-icons/fa";
export default function ServicesSec() {

    const services = [
        {
            id: 1,
            title: "Job Matching & Opportunity Discovery",
            desc:
                "Structured job listings, advanced search, and categorized vacancies to help candidates discover relevant roles quickly.",
            icon: FaSearch,
        },
        {
            id: 2,
            title: "Application Management & Tracking",
            desc:
                "Submit applications, monitor statuses, and view detailed timelines and history for better transparency.",
            icon: FaInbox,
        },
        {
            id: 3,
            title: "AI-Powered Evaluation Service",
            desc:
                "Automated compatibility scoring and tailored feedback to improve application quality and fit.",
            icon: FaMicrochip,
        },
        {
            id: 4,
            title: "Company & Vacancy Management",
            desc:
                "Manage company profiles, create and archive job vacancies, and organize roles by category and status.",
            icon: FaBuilding,
        },
        {
            id: 5,
            title: "User & Account Oversight",
            desc:
                "Admins can manage user profiles, roles, and archival to maintain a secure platform environment.",
            icon: FaUsers,
        },
        {
            id: 6,
            title: "Analytics & Performance Insights",
            desc:
                "Access dashboards for active users, job post performance, application counts, top jobs, and conversion metrics.",
            icon: FaChartBar,
        },
        {
            id: 7,
            title: "Secure Role-Based Access Control",
            desc:
                "Strict RBAC ensures each role (Job Seeker, Company Owner, Admin) accesses only the features they should.",
            icon: FaShieldAlt,
        },
        {
            id: 8,
            title: "Resume Management & Storage",
            desc:
                "Candidates can upload, store, and reuse multiple resumes for faster applications and better organization.",
            icon: FaRegFileAlt,
        },
        {
            id: 9,
            title: "Notifications & Alerts",
            desc:
                "Real-time notifications for application updates, new job matches, and admin messages to keep users informed.",
            icon: FaBell,
        },
    ];
    return (
        <div id='Services' className='scroll-mt-10 lg:scroll-mt-25'>
            <section className={`py-12 `} aria-labelledby="our-Services">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 id="our-Services" className="text-2xl md:text-5xl font-extrabold tracking-tight text-center text-[#013F89] smooth dark:text-[#1761B9]  mb-5">
                        Our Services
                    </h2>
                    <div className="titleBorder mx-auto w-15 h-1 md:w-28 md:h-1.5 "></div>
                    <p className="mt-3 max-w-2xl mx-auto text-sm md:text-lg text-slate-600 smooth dark:text-slate-300 text-center">
                        Enhance workflow efficiency — for managing jobs, users, and hiring operations seamlessly.
                    </p>


                    <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {services.map((f) => (
                            <article
                                key={f.id}
                                className="group relative rounded-2xl border border-slate-100 smooth dark:border-slate-800 bg-white smooth dark:bg-slate-900 p-6 shadow-sm hover:shadow-lg transition-shadow duration-200"
                            >
                                <div className="flex items-start gap-4">
                                    <div className="flex h-10 w-20 items-center justify-center rounded-lg bg-indigo-50 smooth dark:bg-blue-900/30 text-[#013F89] smooth dark:text-[#1761B9]">
                                        <f.icon className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-base font-semibold text-slate-900 smooth dark:text-slate-100">{f.title}</h3>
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
