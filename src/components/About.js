"use client";

import React from 'react';
import SectionHead from './SectionHead';
import './About.css';

/* Everything in the spec card restates the copy beside it, so it stays
   accurate as long as the paragraphs do. */
const profile = [
    { key: 'role', value: 'Front-end designer & developer' },
    { key: 'experience', value: '10+ years' },
    { key: 'builds', value: 'Enterprise apps · Websites · Internal tools' },
    { key: 'stack', value: 'React · Next.js · TypeScript' },
    { key: 'focus', value: 'Usability · Reusable components · Maintainable code' },
];

const About = () => {
    return (
        <div className="about-inner">
            <div className="about-copy">
                <SectionHead index="01" label="about" title="About" accent="Me" className="reveal" />
                <p className="about-lead reveal">
                    I&apos;m a front-end designer and developer with over 10 years of professional
                    experience building and improving enterprise web applications, customer-facing
                    websites, and internal tools.
                </p>
                <p className="reveal">
                    I enjoy taking complex problems and turning them into intuitive, accessible digital
                    experiences. With a background in both design and development, I understand how
                    design decisions affect implementation and how technical decisions shape the
                    user experience.
                </p>
                <p className="reveal">
                    I build custom web applications using React, Next.js, and TypeScript, with an
                    emphasis on usability, reusable components, and maintainable code. I&apos;m naturally
                    curious about new technologies and enjoy exploring how modern tools, including
                    generative AI, can improve the way we design and build digital products.
                </p>
            </div>

            <aside className="about-spec reveal" aria-label="Profile summary">
                <div className="about-spec-chrome" aria-hidden="true">
                    <span className="about-spec-dots"><i /><i /><i /></span>
                    <span className="about-spec-file">profile.json</span>
                </div>
                <dl className="about-spec-list">
                    {profile.map((row) => (
                        <div key={row.key} className="about-spec-row">
                            <dt>{row.key}</dt>
                            <dd>{row.value}</dd>
                        </div>
                    ))}
                </dl>
                <div className="fx-corner fx-corner--tr about-spec-corner" />
            </aside>
        </div>
    );
};

export default About;
