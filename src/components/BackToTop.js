"use client";

import { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronUp } from '@fortawesome/free-solid-svg-icons';
import { scrollToElement } from '../utils/scroll';
import './BackToTop.css';

const BackToTop = ({ introRef }) => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => setVisible(window.scrollY > 300);
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToIntro = (event) => {
        event.stopPropagation();
        scrollToElement(introRef.current);
    };

    return (
        <button
            type="button"
            id="backToTop"
            className={visible ? 'visible' : ''}
            onClick={scrollToIntro}
            aria-label="Back to top"
            title="Back to top"
            tabIndex={visible ? 0 : -1}
            aria-hidden={!visible}
        >
            <FontAwesomeIcon icon={faChevronUp} />
        </button>
    );
};

export default BackToTop;