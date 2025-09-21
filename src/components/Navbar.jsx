import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { close, logo, menu } from '../assets';
import { navLinks } from '../constants';
import { styles } from '../styles';

const Navbar = () => {
  const [active, setActive] = useState('');
  const [toggle, setToggle] = useState(false);

  const toggleResume = () => {
    const resumeUrl = '/Resume.pdf';
    window.open(resumeUrl);
  };

  useEffect(() => {
    if (toggle) {
      setActive('');
    }
  }, [toggle]);

  const renderNavLinks = (isSecondary) => (
    <ul className={`list-none ${isSecondary ? 'flex sm:hidden' : 'hidden sm:flex'} flex-row gap-6`}>
      {navLinks.map((link) => {
        // Insert Projects before Contact
        if (link.title === "Contact") {
          return (
            <React.Fragment key={link.id}>
              <li
                className={`${
                  active === "Projects" ? 'text-white' : isSecondary ? 'text-secondary' : 'text-white'
                } hover:text-white text-[20px] font-medium cursor-pointer`}
                onClick={() => {
                  setActive("Projects");
                  if (isSecondary) {
                    setToggle(false);
                  }
                  const el = document.getElementById("projects");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <a href="#projects">Projects</a>
              </li>
              <li
                key={link.id}
                className={`${
                  active === link.title ? 'text-white' : isSecondary ? 'text-secondary' : 'text-white'
                } hover:text-white text-[20px] font-medium cursor-pointer`}
                onClick={() => {
                  setActive(link.title);
                  if (isSecondary) {
                    setToggle(false);
                  }
                }}
              >
                <a href={`#${link.id}`}>{link.title}</a>
              </li>
            </React.Fragment>
          );
        }
        return (
          <li
            key={link.id}
            className={`${
              active === link.title ? 'text-white' : isSecondary ? 'text-secondary' : 'text-white'
            } hover:text-white text-[20px] font-medium cursor-pointer`}
            onClick={() => {
              setActive(link.title);
              if (isSecondary) {
                setToggle(false);
              }
            }}
          >
            <a href={`#${link.id}`}>{link.title}</a>
          </li>
        );
      })}
      <li
        className={`text-${
          isSecondary ? 'secondary' : 'white'
        } hover:text-white text-[20px] font-medium cursor-pointer`}
      >
        <button onClick={toggleResume}>Resume</button>
      </li>
    </ul>
  );

  return (
    <>
      <nav
        className={`${styles.paddingX} w-full flex items-center py-3 fixed top-0 z-20 bg-primary`}
      >
        <div className="w-full flex justify-between items-center max-w-7xl mx-auto">
          <Link
            to="/"
            className="flex items-center gap-2"
            onClick={() => {
              setActive('');
              window.scrollTo(0, 0);
            }}
          >
            <p className="text-white text-[20px] font-bold cursor-pointer flex">
              Salaheddine&nbsp;
              <span className="sm:block hidden">Kennouda</span>
            </p>
          </Link>
          <ul className="hidden sm:flex flex-row gap-10">
            {navLinks.map((link) => {
              // Insert Projects before Contact
              if (link.title === "Contact") {
                return (
                  <React.Fragment key={link.id}>
                    <li>
                      <a
                        href="#projects"
                        className={`${
                          active === "Projects" ? "text-white" : "text-secondary"
                        } hover:text-white text-[20px] font-medium cursor-pointer`}
                        onClick={() => {
                          setActive("Projects");
                          const el = document.getElementById("projects");
                          if (el) el.scrollIntoView({ behavior: "smooth" });
                        }}
                      >
                        Projects
                      </a>
                    </li>
                    <li key={link.id}>
                      <a
                        href={`#${link.id}`}
                        className={`${
                          active === link.title ? 'text-white' : 'text-secondary'
                        } hover:text-white text-[20px] font-medium cursor-pointer`}
                        onClick={() => setActive(link.title)}
                      >
                        {link.title}
                      </a>
                    </li>
                  </React.Fragment>
                );
              }
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className={`${
                      active === link.title ? 'text-white' : 'text-secondary'
                    } hover:text-white text-[20px] font-medium cursor-pointer`}
                    onClick={() => setActive(link.title)}
                  >
                    {link.title}
                  </a>
                </li>
              );
            })}
            <li className="text-white hover:text-secondary text-[20px] font-medium cursor-pointer">
              <button onClick={toggleResume}>Resume</button>
            </li>
          </ul>
          <div className="sm:hidden flex flex-1 justify-end items-center">
            <img
              src={toggle ? close : menu}
              alt={toggle ? "Close menu" : "Open menu"}
              className="w-[28px] h-[18px] object-contain cursor-pointer"
              onClick={() => setToggle(!toggle)}
            />
            <div
              className={`p-4 black-gradient absolute top-14 right-0 mx-2 my-2 min-w-[120px] z-10 rounded-xl foggy-glass ${
                toggle ? 'flex' : 'hidden'
              }`}
            >
              {renderNavLinks(true)}
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
