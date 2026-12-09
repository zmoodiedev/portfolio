import React from 'react';
import './Footer.css';

const Footer = () => (
    <footer className="site-footer">
        <span className="site-footer-copy">© {new Date().getFullYear()} Zach Moodie</span>
    </footer>
);

export default Footer;
