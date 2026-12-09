"use client";

import React from 'react';
import Image from 'next/image';
import techStack, { alsoWorkingWith } from '../data/techStack';
import './TechStack.css';

const TechStack = () => {
    return (
        <div className="tech-inner">
            <h2 className="reveal">Tech Stack</h2>
            <div className="tech-bento">
                {techStack.map((group) => (
                    <div
                        key={group.area}
                        className={`tech-card tech-card--${group.area} reveal`}
                    >
                        <div className="tech-corner tech-corner--tr" />
                        <span className="tech-card-title">{group.title}</span>
                        <ul className="tech-items">
                            {group.items.map((item) => (
                                <li key={item.name} className="tech-item">
                                    <span className="tech-logo">
                                        <Image
                                            src={item.logo}
                                            alt=""
                                            width={40}
                                            height={40}
                                            unoptimized
                                        />
                                    </span>
                                    <span className="tech-name">{item.name}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}

                <div className="tech-card tech-card--also reveal">
                    <span className="tech-card-title">Also Working With</span>
                    <ul className="tech-chips">
                        {alsoWorkingWith.map((name) => (
                            <li key={name} className="tech-chip">{name}</li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default TechStack;
