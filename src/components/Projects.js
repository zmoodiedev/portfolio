"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import projectList from '../data/projectList';
import SectionHead from './SectionHead';
import './Projects.css';

const Projects = () => {
    return (
        <>
            <SectionHead index="03" label="work" title="Selected" accent="Projects" className="reveal" />
            {/* .reveal sits on the wrapper, not the cards: a filled scroll
                animation would win over .project:hover's transform. */}
            <div className="projects-wrap reveal">
                {projectList.map((project) => (
                    <Link
                        key={project.id}
                        href={`/projects/${project.slug}`}
                        className={`project project-${project.id}`}
                        aria-label={`View details for ${project.name}`}
                    >
                        <div className="project-scanlines" />
                        <div className="project-corner project-corner--tr" />
                        <div className="project-corner project-corner--bl" />

                        <div
                            className="project-image-panel"
                            style={{ viewTransitionName: `project-${project.slug}-image` }}
                        >
                            <Image
                                src={project.img}
                                alt={project.name}
                                fill
                                sizes="(max-width: 768px) 100vw, 405px"
                            />
                            <div className="project-image-gradient" />
                        </div>

                        <div className="project-info-panel">
                            <span className="project-status">{project.status}</span>
                            <h3 className="project-name">{project.name}</h3>
                            <span className="project-description">{project.description}</span>
                            <span className="project-cta">
                                View Details <span className="project-cta-arrow">&rarr;</span>
                            </span>
                        </div>
                    </Link>
                ))}
            </div>
        </>
    );
};

export default Projects;
