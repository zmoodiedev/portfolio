"use client";

import React from 'react';
import skillGroups from '../data/techStack';
import SectionHead from './SectionHead';
import './TechStack.css';

const TechStack = () => {
    return (
        <div className="tech-inner">
            <SectionHead index="02" label="skills" title="Skills &" accent="Tools" className="reveal" />

            <ul className="skills-grid reveal">
                {skillGroups.map((group, i) => (
                    <li key={group.id} className="skill-card">
                        <div className="skill-corner" aria-hidden="true" />
                        <div className="skill-card-head">
                            <span className="skill-index" aria-hidden="true">
                                {String(i + 1).padStart(2, '0')}
                            </span>
                            <h3 className="skill-title">{group.title}</h3>
                            <span className="skill-count" aria-hidden="true">
                                [{group.items.length}]
                            </span>
                        </div>
                        <ul className="skill-tags" aria-label={`${group.title} skills`}>
                            {group.items.map((item) => (
                                <li key={item} className="skill-tag">{item}</li>
                            ))}
                        </ul>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default TechStack;
