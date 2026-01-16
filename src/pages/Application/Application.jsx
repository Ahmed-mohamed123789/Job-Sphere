import React, { useEffect, useState } from "react";
import {FiSearch,FiCalendar,FiClock,FiDollarSign,} from "react-icons/fi";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const tabs = [
  {
    label: "All",
    active: "bg-[#0B3C6D] text-white",
    inactive: "bg-gray-100 text-gray-600 hover:bg-gray-200",
  },
  {
    label: "Interviewing",
    active: "bg-purple-600 text-white",
    inactive: "bg-purple-100 text-purple-700 hover:bg-purple-200",
  },
  {
    label: "Under Review",
    active: "bg-blue-600 text-white",
    inactive: "bg-blue-100 text-blue-700 hover:bg-blue-200",
  },
  {
    label: "Applied",
    active: "bg-orange-500 text-white",
    inactive: "bg-orange-100 text-orange-700 hover:bg-orange-200",
  },
  {
    label: "Rejected",
    active: "bg-red-600 text-white",
    inactive: "bg-red-100 text-red-700 hover:bg-red-200",
  },
];


const applicationsData = [
  {
    id: 1,
    title: "Senior Backend Engineer",
    company: "BrightTech",
    location: "Cairo, Egypt",
    status: "Interviewing",
    appliedDate: "Jan 10, 2026",
    nextStep: "Next Interview: Jan 18, 10:00 AM",
    salary: "$4500 - $6000 / month",
  },
  {
    id: 2,
    title: "Senior frontend Engineer",
    company: "BrightTech",
    location: "Cairo, Egypt",
    status: "Interviewing",
    appliedDate: "Jan 10, 2026",
    nextStep: "Next Interview: Jan 18, 10:00 AM",
    salary: "$4500 - $6000 / month",
  },
  {
    id: 3,
    title: "Product Designer",
    company: "GreenLeaf Co.",
    location: "Remote",
    status: "Under Review",
    appliedDate: "Jan 12, 2026",
    lastUpdate: "2 days ago",
    salary: "Negotiable",
  },
  {
    id: 4,
    title: "Full Stack Dev",
    company: "NovaSystems",
    location: "Alexandria",
    status: "Applied",
    appliedDate: "Jan 14, 2026",
    salary: "30000 EGP / Month",
  },
  {
    id: 5,
    title: "React Developer",
    company: "AdVision",
    location: "Remote",
    status: "Rejected",
    appliedDate: "Dec 28, 2025",
  },
];

const statusColors = {
  Interviewing: "bg-purple-100 text-purple-700",
  "Under Review": "bg-blue-100 text-blue-700",
  Applied: "bg-orange-100 text-orange-700",
  Rejected: "bg-red-100 text-red-700",
};

export default function Application() {
    const usePageTitle = (title) => {
                useEffect(() => {
                    document.title = title;
                }, [title]);
            };
            usePageTitle("My Application")

  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");

  const filteredApps = applicationsData.filter((app) => {
    const matchTab =
      activeTab === "All" || app.status === activeTab;
    const matchSearch =
      app.title.toLowerCase().includes(search.toLowerCase()) ||
      app.company.toLowerCase().includes(search.toLowerCase());
    return matchTab && matchSearch;
  });

  return (
    <section className="bg-white dark:bg-[#00223D] smooth min-h-screen py-12 px-6 mt-20">
      <motion.div
                            initial={{ x: 150, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ duration: 0.3 }} className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-6xl  font-mono  text-[#0B3C6D] dark:text-white mb-4">
            My Applications
          </h1>
          <p className="text-gray-500 mt-2 dark:text-gray-50">
            Track your progress and manage your job hunt.
          </p>
        </div>




        <div className="flex flex-wrap flex-col items-center justify-between gap-4  p-4  mb-8">
          <div className="flex flex-wrap gap-2 justify-center md:justify-center order-1">
  {tabs.map((tab) => (
    <button
      key={tab.label}
      onClick={() => setActiveTab(tab.label)}
      className={`px-4 py-2 rounded-full text-sm font-medium transition  cursor-pointer
        ${
          activeTab === tab.label
            ? tab.active
            : tab.inactive
        }`}
    >
      {tab.label}
    </button>
  ))}
</div>


          {/* Search */}
          <div className="w-full flex justify-center">
  <div className="relative w-[90%] md:w-[60%]">
    <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-50" />
    <input
      type="text"
      placeholder="Search applications..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="dark:text-white w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B3C6D]"
    />
  </div>
</div>

        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredApps.map((app) => (
            <div
              key={app.id}
              className="bg-white rounded-xl p-5 shadow flex flex-col justify-between"
            >
              {/* Top */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-lg">
                    {app.title}
                  </h3>
                  <span
                    className={`text-xs px-3 py-1 rounded-full ${statusColors[app.status]}`}
                  >
                    {app.status}
                  </span>
                </div>

                <p className="text-sm text-gray-500 mb-4">
                  {app.company} • {app.location}
                </p>

                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <FiCalendar />
                    Applied: {app.appliedDate}
                  </div>

                  {app.nextStep && (
                    <div className="flex items-center gap-2">
                      <FiClock />
                      {app.nextStep}
                    </div>
                  )}

                  {app.lastUpdate && (
                    <div className="flex items-center gap-2">
                      <FiClock />
                      Last update: {app.lastUpdate}
                    </div>
                  )}

                  {app.salary && (
                    <div className="flex items-center gap-2">
                      <FiDollarSign />
                      {app.salary}
                    </div>
                  )}
                </div>
              </div>

              {/* Buttons */}
              <div className="mt-6 flex gap-3">
                {app.status !== "Rejected" ? (
                  <>
                    

                      <Link className="flex-1 text-center bg-[#0B3C6D] text-white py-2 rounded-lg hover:bg-[#092F57] transition">
                                            View Details

                      </Link>
                   
                    <Link className="flex-1 text-center border py-2 rounded-lg hover:bg-gray-50 transition">
                      Withdraw
                    </Link>
                  </>
                ) : (
                  <Link className="w-full text-center border py-2 rounded-lg hover:bg-gray-50 transition">
                    Archive
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
