"use client";

import React from 'react';
import SpaceBackdrop from './SpaceBackdrop';
import './Intro.css';

const BoltIcon = () => (
    <svg className="bolt" xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9 15H5.9q-.6 0-.888-.537t.063-1.038l7.475-10.75q.25-.35.65-.487t.825.012t.625.525t.15.8L14 10h3.875q.65 0 .913.575t-.163 1.075L10.4 21.5q-.275.325-.675.425t-.775-.075t-.587-.537t-.163-.788z"/>
    </svg>
);

const Intro = () => {
    return (
        <>
            <SpaceBackdrop preload />
            <div className="fx-scanlines" />
            <div className="intro-gradient" />
            <div className="fx-corner fx-corner--tr" />
            <div className="fx-corner fx-corner--bl" />
            <div id="introText">
                <h1>
                    Hey, I&apos;m<br />
                    <span className="highlight glitch" data-text="Zach">Zach</span>
                </h1>

                <p className="intro-role">
                    <span className="terminal-prompt" aria-hidden="true">&gt;</span>
                    Front-End Designer &amp; Developer
                    <span className="terminal-cursor" aria-hidden="true" />
                </p>

                <p className="intro-lede">
                    I bridge the gap between design and development, turning complex
                    functionality into intuitive digital experiences.
                </p>

                <div className="intro-actions">
                    <a href="#projects" className="btn-neon btn-neon--primary">
                        <BoltIcon /> View My Work
                    </a>
                    <a href="#contactme" className="btn-neon">Get in Touch</a>
                </div>
            </div>

            <a href="#aboutme" className="intro-scroll" aria-label="Scroll to About Me">
                <span aria-hidden="true">Scroll</span>
                <span className="intro-scroll-line" aria-hidden="true" />
            </a>
        </>
    );
};

export default Intro;
