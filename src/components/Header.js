"use client";

import React, { useState, useEffect, useRef } from 'react';
import Navbar from './Navbar';
import NavBtn from './NavBtn';
import { scrollToElement } from '../utils/scroll';
import './Header.css';

const Header = ({ activeIndex, navItems }) => {

    const [isNavActive, setIsNavActive] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const headerRef = useRef(null);
    const navBtnRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 40);
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);


    useEffect(() => {
        const header = headerRef.current;
        if (!header?.parentElement) return;
        const siblings = [...header.parentElement.children].filter((el) => el !== header);
        siblings.forEach((el) => { el.inert = isNavActive; });
        return () => siblings.forEach((el) => { el.inert = false; });
    }, [isNavActive]);

    useEffect(() => {
        if (!isNavActive) return;
        const onKeyDown = (event) => {
            if (event.key === 'Escape') {
                setIsNavActive(false);
                navBtnRef.current?.focus();
            }
        };
        document.addEventListener('keydown', onKeyDown);
        return () => document.removeEventListener('keydown', onKeyDown);
    }, [isNavActive]);

    
    useEffect(() => {
        const mobile = window.matchMedia('(max-width: 991px)');
        const sync = () => {
            setIsMobile(mobile.matches);
            if (!mobile.matches) setIsNavActive(false);
        };
        sync();
        mobile.addEventListener('change', sync);
        return () => mobile.removeEventListener('change', sync);
    }, []);

    const toggleNav = () => {
        setIsNavActive(prev => !prev);
    }

    const closeNav = () => {
        setIsNavActive(false);
    }

    const goHome = (event) => {
        event.preventDefault();
        closeNav();
        scrollToElement(document.getElementById('intro'));
    };

    return (
        <header ref={headerRef} className={isScrolled ? 'scrolled' : ''}>
            <a href="#intro" className="brand" onClick={goHome} aria-label="Zach Moodie, back to top">
                <span className="brand-mark" aria-hidden="true">ZM</span>
            </a>
            <NavBtn ref={navBtnRef} toggleNav={toggleNav} isActive={isNavActive} />
            <Navbar
                isActive={isNavActive}
                isMobile={isMobile}
                activeIndex={activeIndex}
                navItems={navItems}
                closeNav={closeNav}
            />
        </header>
    )
}

export default Header;