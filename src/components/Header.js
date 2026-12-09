"use client";

import React, { useState, useEffect } from 'react';
import Navbar from './Navbar';
import NavBtn from './NavBtn';
import './Header.css';

const Header = ({ activeIndex, navItems }) => {

    const [isNavActive, setIsNavActive] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 40);
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleNav = () => {
        setIsNavActive(prev => !prev);
    }

    const closeNav = () => {
        setIsNavActive(false);
    }

    return (
        <header className={isScrolled ? 'scrolled' : ''}>
            <Navbar
                isActive={isNavActive}
                activeIndex={activeIndex}
                navItems={navItems}
                closeNav={closeNav}
            />
            <NavBtn toggleNav={toggleNav} isActive={isNavActive} />
        </header>
    )
}

export default Header;