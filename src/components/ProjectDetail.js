import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import './ProjectDetail.css';


const ArrowLeftIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M19 12H5M12 19l-7-7 7-7" />
    </svg>
);

const ExternalIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3" />
    </svg>
);

const GithubIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 .5C5.73.5.99 5.24.99 11.5c0 4.85 3.14 8.96 7.5 10.42.55.1.75-.24.75-.53v-1.86c-3.05.66-3.7-1.47-3.7-1.47-.5-1.27-1.22-1.61-1.22-1.61-1-.68.08-.67.08-.67 1.1.08 1.68 1.13 1.68 1.13.98 1.68 2.57 1.2 3.2.92.1-.71.38-1.2.7-1.47-2.44-.28-5-1.22-5-5.43 0-1.2.43-2.18 1.13-2.95-.11-.28-.49-1.4.11-2.92 0 0 .92-.3 3.02 1.13a10.4 10.4 0 0 1 5.5 0c2.1-1.43 3.02-1.13 3.02-1.13.6 1.52.22 2.64.11 2.92.7.77 1.13 1.75 1.13 2.95 0 4.22-2.57 5.14-5.02 5.42.4.34.74 1 .74 2.02v3c0 .3.2.64.75.53a10.53 10.53 0 0 0 7.5-10.42C23.01 5.24 18.27.5 12 .5Z" />
    </svg>
);

const Screenshot = ({ shot, host, sizes }) => {
    const isMobile = shot.device === 'mobile';

    return (
        <figure className={`pd-shot pd-shot--${isMobile ? 'mobile' : 'desktop'}`}>
            <a
                href={shot.src.src}
                target="_blank"
                rel="noopener noreferrer"
                className="pd-shot-frame"
                aria-label={`${shot.alt} (opens full-size image in a new tab)`}
            >
                {!isMobile && (
                    <span className="pd-shot-chrome" aria-hidden="true">
                        <span className="pd-shot-dots"><i /><i /><i /></span>
                        <span className="pd-shot-url">{host}</span>
                    </span>
                )}
                <Image
                    src={shot.src}
                    alt={shot.alt}
                    sizes={sizes}
                    placeholder="blur"
                    className="pd-shot-img"
                />
            </a>
            {shot.caption && <figcaption className="pd-shot-caption">{shot.caption}</figcaption>}
        </figure>
    );
};

const ProjectDetail = ({ project, details, prev, next }) => {
    const screenshots = details.screenshots ?? [];
    const desktopShots = screenshots.filter((shot) => shot.device !== 'mobile');
    const mobileShots = screenshots.filter((shot) => shot.device === 'mobile');
    const [leadShot, ...otherShots] = desktopShots;
    const host = new URL(project.url).host;

    return (
        <main className="pd" id="main-content" tabIndex={-1} style={{ '--accent': details.accent }}>
            <div className="pd-topbar">
                <Link href="/#projects" className="pd-back">
                    <ArrowLeftIcon /> All Projects
                </Link>
                <Link href="/" className="pd-brand">Zach Moodie</Link>
            </div>

            {/* ==================== HERO ==================== */}
            <section className="pd-hero">
                <div className="pd-scanlines" />
                <div className="pd-corner pd-corner--tr" />
                <div className="pd-corner pd-corner--bl" />

                <div className="pd-hero-text">
                    <span className="pd-status">{project.status}</span>
                    <h1 className="pd-title">{project.name}</h1>
                    <p className="pd-tagline">{details.tagline}</p>

                    <div className="pd-actions">
                        <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="pd-btn pd-btn--primary"
                        >
                            Visit Live Site <ExternalIcon />
                        </a>
                        {details.repo && (
                            <a
                                href={details.repo}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="pd-btn"
                            >
                                <GithubIcon /> View Source
                            </a>
                        )}
                    </div>
                </div>

                <div
                    className="pd-hero-image"
                    style={{ viewTransitionName: `project-${project.slug}-image` }}
                >
                    <Image
                        src={project.img}
                        alt={`${project.name} interface`}
                        fill
                        sizes="(max-width: 991px) 100vw, 45vw"
                        priority
                    />
                </div>
            </section>

            {/* ==================== META ==================== */}
            <section className="pd-meta">
                <div className="pd-meta-item">
                    <span className="pd-label">Role</span>
                    <span className="pd-meta-value">{details.role}</span>
                </div>
                <div className="pd-meta-item">
                    <span className="pd-label">Type</span>
                    <span className="pd-meta-value">{details.type}</span>
                </div>
                <div className="pd-meta-item">
                    <span className="pd-label">Timeline</span>
                    <span className="pd-meta-value">{details.timeline}</span>
                </div>
            </section>

            {/* ==================== OVERVIEW ==================== */}
            <section className="pd-section reveal">
                <h2 className="pd-heading">
                    <span className="pd-heading-mark" />Overview
                </h2>
                <div className="pd-prose">
                    {details.overview.map((para, i) => (
                        <p key={i}>{para}</p>
                    ))}
                </div>
            </section>

            {/* ==================== SCREENSHOTS ==================== */}
            {screenshots.length > 0 && (
                <section className="pd-section reveal" aria-labelledby="pd-screens-heading">
                    <h2 className="pd-heading" id="pd-screens-heading">
                        <span className="pd-heading-mark" />Screenshots
                    </h2>

                    {leadShot && (
                        <Screenshot shot={leadShot} host={host} sizes="(max-width: 1140px) 100vw, 1100px" />
                    )}

                    {otherShots.length > 0 && (
                        <div className="pd-shots-grid">
                            {otherShots.map((shot) => (
                                <Screenshot
                                    key={shot.src.src}
                                    shot={shot}
                                    host={host}
                                    sizes="(max-width: 767px) 100vw, 540px"
                                />
                            ))}
                        </div>
                    )}

                    {mobileShots.length > 0 && (
                        <div className="pd-shots-mobile">
                            {mobileShots.map((shot) => (
                                <Screenshot key={shot.src.src} shot={shot} host={host} sizes="260px" />
                            ))}
                        </div>
                    )}
                </section>
            )}

            {/* ==================== VIDEO ==================== */}
            {details.video && (
                <section className="pd-section reveal" aria-labelledby="pd-video-heading">
                    <h2 className="pd-heading" id="pd-video-heading">
                        <span className="pd-heading-mark" />{details.video.heading}
                    </h2>
                    <div className="pd-video">
                        <video
                            className="pd-video-player"
                            src={details.video.src}
                            poster={details.video.poster.src}
                            width={details.video.poster.width}
                            height={details.video.poster.height}
                            aria-label={details.video.label}
                            controls
                            playsInline
                            preload="none"
                        />
                        <div className="pd-prose">
                            {details.video.body.map((para) => (
                                <p key={para}>{para}</p>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* ==================== TECH STACK ==================== */}
            <section className="pd-section reveal">
                <h2 className="pd-heading">
                    <span className="pd-heading-mark" />Tech Stack
                </h2>
                <div className="pd-stack">
                    {details.stack.map((group) => (
                        <div key={group.group} className="pd-stack-group">
                            <span className="pd-label">{group.group}</span>
                            <ul className="pd-chips">
                                {group.items.map((item) => (
                                    <li key={item} className="pd-chip">{item}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </section>

            {/* ==================== FEATURES ==================== */}
            <section className="pd-section reveal">
                <h2 className="pd-heading">
                    <span className="pd-heading-mark" />Features
                </h2>
                <ul className="pd-features">
                    {details.features.map((feature) => (
                        <li key={feature.title} className="pd-feature">
                            <h3 className="pd-feature-title">{feature.title}</h3>
                            <p className="pd-feature-body">{feature.body}</p>
                        </li>
                    ))}
                </ul>
            </section>

            {/* ==================== DESIGN & UX ==================== */}
            {details.design && (
                <section className="pd-section reveal">
                    <h2 className="pd-heading">
                        <span className="pd-heading-mark" />Design &amp; User Experience
                    </h2>
                    <div className="pd-design-summary">
                        {/* Accepts one string or an array of paragraphs; blank
                            entries are skipped rather than rendered as gaps. */}
                        {[].concat(details.design.summary).filter(Boolean).map((para, i) => (
                            <p key={i}>{para}</p>
                        ))}
                    </div>
                    <ul className="pd-design">
                        {details.design.points.map((point) => (
                            <li key={point.title} className="pd-design-item">
                                <h3 className="pd-design-title">{point.title}</h3>
                                <p className="pd-design-body">{point.body}</p>
                            </li>
                        ))}
                    </ul>
                </section>
            )}

            {/* ==================== ENGINEERING ==================== */}
            <section className="pd-section reveal">
                <h2 className="pd-heading">
                    <span className="pd-heading-mark" />Engineering Highlights
                </h2>
                <ol className="pd-engineering">
                    {details.engineering.map((item, i) => (
                        <li key={item.title} className="pd-eng-item">
                            <span className="pd-eng-num">{String(i + 1).padStart(2, '0')}</span>
                            <div className="pd-eng-content">
                                <h3 className="pd-eng-title">{item.title}</h3>
                                <p className="pd-eng-body">{item.body}</p>
                            </div>
                        </li>
                    ))}
                </ol>
            </section>

            {/* ==================== PAGER ==================== */}
            <nav className="pd-pager" aria-label="Other projects">
                {prev ? (
                    <Link href={`/projects/${prev.slug}`} className="pd-pager-link pd-pager-link--prev">
                        <span className="pd-label">Previous</span>
                        <span className="pd-pager-name">{prev.name}</span>
                    </Link>
                ) : <span />}
                {next ? (
                    <Link href={`/projects/${next.slug}`} className="pd-pager-link pd-pager-link--next">
                        <span className="pd-label">Next</span>
                        <span className="pd-pager-name">{next.name}</span>
                    </Link>
                ) : <span />}
            </nav>

            <div className="pd-footer">
                <Link href="/#projects" className="pd-back">
                    <ArrowLeftIcon /> Back to All Projects
                </Link>
            </div>
        </main>
    );
};

export default ProjectDetail;
