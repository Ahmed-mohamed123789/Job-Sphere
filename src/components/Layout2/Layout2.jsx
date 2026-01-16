import React, { useEffect, useState } from 'react'
import AboutNavbar from '../AboutNavbar/AboutNavbar';
import Settings from '../Settings/Settings';
import { Outlet } from 'react-router-dom';

export default function Layout2() {
// dark mood toogle
    const [darkMode, setDarkMode] = useState(
        localStorage.theme === "dark" ||
        (window.matchMedia("(prefers-color-scheme: dark)").matches && !localStorage.theme)
    );

    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add("dark");
            localStorage.theme = "dark";
        } else {
            document.documentElement.classList.remove("dark");
            localStorage.theme = "light";
        }
    }, [darkMode]);

    const toggleDarkMode = () => setDarkMode(prev => !prev);

    // scroll to top
    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }


    return (
        <div className="relative">
            <AboutNavbar  darkMode={darkMode} toggleDarkMode={toggleDarkMode} scrollToTop={scrollToTop} />

            <main className="relative z-0">
                <Outlet context={{  scrollToTop ,darkMode, toggleDarkMode }} />
            </main>

            <Settings darkMode={darkMode} toggleDarkMode={toggleDarkMode} scrollToTop={scrollToTop} />
        </div>
    );
}
