import React from "react";
import bgDesktop from "../assets/images/bg-desktop-light.jpg";
import bgMobile from "../assets/images/bg-mobile-light.jpg";
import bgDarkDesktop from "../assets/images/bg-desktop-dark.jpg";
import bgDarkMobile from "../assets/images/bg-mobile-dark.jpg";     
import moonIcon from "../assets/images/icon-moon.svg";
import sunIcon from "../assets/images/icon-sun.svg";


function Header({ isDark, toggleTheme }) {
  const mobileBg = isDark ? bgDarkMobile : bgMobile;
  const desktopBg = isDark ? bgDarkDesktop : bgDesktop;
  
  return (
    <header>
      {/* Mobile Background - hidden on md and above */}
      <div className="block md:hidden bg-cover bg-center h-52 shadow-md mb-6"
        style={{ backgroundImage: `url(${mobileBg})`}}
        >
        <div className="max-w-lg mx-auto px-4 pt-10 flex items-center justify-between">
          <h1 className="text-3xl font-bold tracking-[0.5em] text-white">
            TODO
          </h1>
          <button onClick={toggleTheme} >
            <img
              src={isDark ? sunIcon : moonIcon}
              alt="Toggle theme"
              className="w-6 h-6"
            />
          </button>
        </div>
      </div>

      {/* Desktop Background - hidden below md */}
      <div className="hidden md:block bg-cover bg-center h-52 shadow-md mb-6"
        style={{ backgroundImage: `url(${desktopBg})` }}
        >
        <div className="max-w-lg mx-auto px-4 pt-10 flex items-center justify-between">
          <h1 className="text-3xl font-bold tracking-[0.5em] text-white">
            TODO
          </h1>
          <button onClick={toggleTheme}>
            <img
              src={isDark ? sunIcon : moonIcon}
              alt="Toggle theme"
              className="w-6 h-6"
            />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;