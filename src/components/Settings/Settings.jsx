import React, { useEffect, useState } from 'react'
import "./Settings.css"
import { IoSunny } from "react-icons/io5";
import { faArrowUp, faGear, faMoon } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
export default function Settings({ darkMode, toggleDarkMode }) {

    // open settings
    const [isSettingsOpen, setIsSettingsOpen] = useState(false)


    // showed icons
    const [isVisible, setIsVisible] = useState(false)

    // scroll to top 
    useEffect(() => {
        const showedIcons = () => {
            if (window.scrollY > 100) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };
        window.addEventListener('scroll', showedIcons);
        return () => window.removeEventListener('scroll', showedIcons);
    }, []);
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    if (!isVisible) return null;



    return (
        <div
            className="fixed flex flex-col justify-start items-center gap-3 z-50 bottom-5 start-2
                        lg:bottom-2 lg:start-6">
            {isSettingsOpen && (
                <>
                    {/* Dark mode toggle */}
                    <div onClick={() => { toggleDarkMode(); setIsSettingsOpen(!isSettingsOpen) }} className='toggle animate-slide-up rounded-xl smooth bg-[#1761B9] dark:bg-[#00223d]  cursor-pointer'>
                        {darkMode ? (
                            <div className='text-2xl text-yellow-400 text-center px-1.5 py-1.5 md:px-2.5 md:py-2.5  lg:px-3 lg:py-3' >
                                    <IoSunny />
                                </div>
                        ) : (
                            <FontAwesomeIcon icon={faMoon} size="lg" className='text-blue-400 px-1.5 py-1.5 md:px-2.5 md:py-2.5  lg:px-3 lg:py-3 mt-1 ' />
                        )}
                    </div>

                    {/* Language toggle */}

                    {/* <div onClick={() => setIsSettingsOpen(!isSettingsOpen)} className=" animate-slide-up px-3 py-4 rounded-xl smooth bg-white cursor-pointer
                    lg:px-4 lg:py-5
                    ">
                        {currentLang === 'en' ? (
                            <div onClick={() => changeLanguage('ar')}>
                                <img src={Ar} alt="englishLan" />
                            </div>
                        ) : (
                            <div onClick={() => changeLanguage('en')}>
                                <img src={En} alt="englishLan" />
                            </div>
                        )}
                    </div> */}
                </>
            )}

            {/* Settings  */}
            <button
                onClick={() => setIsSettingsOpen(!isSettingsOpen)}
                className={` rounded-xl cursor-pointer smooth
                    
                    bg-[#1761B9]  dark:bg-[#00223d]
                    `}
                aria-label="Settings"
            >
                <FontAwesomeIcon icon={faGear} size='lg' className={`${isSettingsOpen ? "rotate-180" : ""} text-white px-1.5 py-1.5 md:px-2.5 md:py-2.5  lg:px-3 lg:py-3 mt-1 transition`} />
            </button>

            {/* Scroll to Top */}
            <button
                onClick={scrollToTop}
                className={` rounded-xl cursor-pointer smooth
                            
                            bg-[#1761B9]  dark:bg-[#00223d]`}
                aria-label="Scroll to Top"
            >
                <FontAwesomeIcon icon={faArrowUp} size='lg' className='text-white px-1.5 py-1.5 md:px-2.5 md:py-2.5  lg:px-3 lg:py-3 mt-1  transition' />
            </button>

        </div>
    )
}
