"use client";

import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faFileArrowDown } from '@fortawesome/free-solid-svg-icons';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { RESUME_URL } from '../data/resume';
import './Contact.css';

const EMAIL = 'dev@zachmoodie.com';

const Contact = () => {
    return (
        <div className="contact-panel neon-panel reveal">
            <div className="fx-scanlines" />
            <div className="contact-gradient" />
            <div className="fx-corner fx-corner--tr" />
            <div className="fx-corner fx-corner--bl" />

            <div className="contact-content">
                <span className="section-kicker" aria-hidden="true">
                    <span className="section-index">04</span>
                    <span>{'// contact'}</span>
                </span>

                <h2 className="contact-title">
                    Let&apos;s build<br />
                    <span className="glitch" data-text="something">something</span>
                </h2>

                <p className="contact-message">
                    I am always looking for new opportunities. Whether it&apos;s a new
                    collaboration or just to say hi, I&apos;ll try my best to respond.
                </p>

                <a href={`mailto:${EMAIL}`} className="terminal-line contact-terminal">
                    <span className="terminal-prompt" aria-hidden="true">&gt;</span>
                    <span className="terminal-key">mail</span>
                    <span className="terminal-value">{EMAIL}</span>
                    <span className="terminal-cursor" aria-hidden="true" />
                </a>

                <div className="contact-actions">
                    <a href={`mailto:${EMAIL}`} className="btn-neon btn-neon--primary">
                        <FontAwesomeIcon icon={faEnvelope} /> Email Me
                    </a>
                    <a href={RESUME_URL} target="_blank" rel="noreferrer" className="btn-neon">
                        <FontAwesomeIcon icon={faFileArrowDown} /> Resume
                        <span className="sr-only"> (PDF, opens in a new tab)</span>
                    </a>
                    <a href="https://github.com/zmoodiedev" target="_blank" rel="noreferrer" className="btn-neon">
                        <FontAwesomeIcon icon={faGithub} /> GitHub
                        <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                    <a href="https://linkedin.com/in/zachmoodie" target="_blank" rel="noreferrer" className="btn-neon">
                        <FontAwesomeIcon icon={faLinkedin} /> LinkedIn
                        <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                </div>
            </div>
        </div>
    );
};

export default Contact;
