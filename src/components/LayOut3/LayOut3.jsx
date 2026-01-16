import React, { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom';
import Settings from '../Settings/Settings';
// import HomeNavbar from '../Navbar/Navbar';
import HomeNavbar from '../HomeNavbar/HomeNavbar';

export default function Layout3() {
    const location = useLocation();
    const isHome = location.pathname === '/home';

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
            
            <HomeNavbar isHome={isHome} darkMode={darkMode} toggleDarkMode={toggleDarkMode} scrollToTop={scrollToTop} />

            

            <main className="relative z-0">
                <Outlet context={{ isHome, scrollToTop ,darkMode, toggleDarkMode }} />
            </main>

            <Settings darkMode={darkMode} toggleDarkMode={toggleDarkMode} scrollToTop={scrollToTop} />
        </div>
    );
}
