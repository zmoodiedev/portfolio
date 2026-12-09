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

    // While the mobile menu is open it covers the page, so make everything
    // outside the header inert: Tab stays inside the menu and screen readers
    // don't wander into content that's hidden behind it.
    useEffect(() => {
        const header = headerRef.current;
        if (!header?.parentElement) return;
        const siblings = [...header.parentElement.children].filter((el) => el !== header);
        siblings.forEach((el) => { el.inert = isNavActive; });
        return () => siblings.forEach((el) => { el.inert = false; });
    }, [isNavActive]);

    // Escape closes the menu and puts focus back on the toggle.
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

    // Track the mobile breakpoint: the closed menu is only inert on mobile, and
    // widening to desktop hides the toggle, so don't leave the menu (and the
    // inert page) stuck open.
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