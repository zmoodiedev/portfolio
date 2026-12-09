"use client";

import React from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { scrollToElement } from '../utils/scroll';
import { RESUME_URL } from '../data/resume';
import './Navbar.css';

const Navbar = ({ isActive, isMobile, activeIndex, navItems, closeNav }) => {

    const handleNavItemClick = (event) => {
        event.preventDefault();
        closeNav();
        const targetId = event.currentTarget.getAttribute('href').slice(1);
        const targetElement = document.getElementById(targetId);
        scrollToElement(targetElement);
    };

    return (
        // inert takes the closed mobile menu out of the tab order the moment it
        // closes; the CSS visibility only flips after the close animation.
        <div id="site-menu" className={`nav-wrap ${isActive ? 'active' : ''}`} inert={isMobile && !isActive}>
            <nav id="mainNav" className={isActive ? 'active' : ''} aria-label="Main">
                <ul>
                    {navItems.map((item, index) => (
                    <li
                        key={item.id}
                        className={`nav-item ${item.path} ${activeIndex === index ? 'active' : ''}`}
                    >
                        <a href={`#${item.path}`} onClick={handleNavItemClick} aria-current={activeIndex === index ? 'location' : undefined}>
                            <span className="nav-index" aria-hidden="true">{String(index).padStart(2, '0')}</span>
                            {item.name}
                        </a>
                    </li>
                    ))}
                </ul>
            </nav>
            <nav id="socialNav" aria-label="Profiles and resume">
                <ul>
                    <li className="nav-item"><a href="https://github.com/zmoodiedev" target="_blank" rel="noreferrer" aria-label="GitHub (opens in a new tab)"><FontAwesomeIcon icon={faGithub} /></a></li>
                    <li className="nav-item"><a href="https://linkedin.com/in/zachmoodie" target="_blank" rel="noreferrer" aria-label="LinkedIn (opens in a new tab)"><FontAwesomeIcon icon={faLinkedin} /></a></li>
                    <li className="nav-item nav-resume">
                        <a href={RESUME_URL} target="_blank" rel="noreferrer" className="btn-neon btn-neon--primary">
                            Resume<span className="sr-only"> (PDF, opens in a new tab)</span>
                        </a>
                    </li>
                </ul>
            </nav>
        </div>
    )
};

export default Navbar;