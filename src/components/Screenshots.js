"use client";

import React, { useRef, useState } from 'react';
import Image from 'next/image';

const Icon = ({ d }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={d} />
    </svg>
);

const Screenshot = ({ shot, host, sizes, onOpen }) => {
    const isMobile = shot.device === 'mobile';

    return (
        <figure className={`pd-shot pd-shot--${isMobile ? 'mobile' : 'desktop'}`}>
            <button
                type="button"
                className="pd-shot-frame"
                onClick={() => onOpen(shot)}
                aria-haspopup="dialog"
                aria-label={`${shot.alt} (view larger)`}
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
            </button>
            {shot.caption && <figcaption className="pd-shot-caption">{shot.caption}</figcaption>}
        </figure>
    );
};

const Screenshots = ({ screenshots, host }) => {
    const dialogRef = useRef(null);
    const [index, setIndex] = useState(null);

    const desktopShots = screenshots.filter((shot) => shot.device !== 'mobile');
    const mobileShots = screenshots.filter((shot) => shot.device === 'mobile');
    const [leadShot, ...otherShots] = desktopShots;
    const ordered = [...desktopShots, ...mobileShots];
    const current = index === null ? null : ordered[index];

    const open = (shot) => {
        setIndex(ordered.indexOf(shot));
        dialogRef.current?.showModal();
    };
    const close = () => dialogRef.current?.close();
    const step = (by) => setIndex((i) => (i + by + ordered.length) % ordered.length);

    const onKeyDown = (e) => {
        if (ordered.length < 2) return;
        if (e.key === 'ArrowLeft') step(-1);
        if (e.key === 'ArrowRight') step(1);
    };
    const onClick = (e) => {
        if (!e.target.closest('button, img, figcaption')) close();
    };

    return (
        <>
            <section className="pd-section reveal" aria-labelledby="pd-screens-heading">
                <h2 className="pd-heading" id="pd-screens-heading">
                    <span className="pd-heading-mark" />Screenshots
                </h2>

                {leadShot && (
                    <Screenshot shot={leadShot} host={host} sizes="(max-width: 1140px) 100vw, 1100px" onOpen={open} />
                )}

                {otherShots.length > 0 && (
                    <div className="pd-shots-grid">
                        {otherShots.map((shot) => (
                            <Screenshot
                                key={shot.src.src}
                                shot={shot}
                                host={host}
                                sizes="(max-width: 767px) 100vw, 540px"
                                onOpen={open}
                            />
                        ))}
                    </div>
                )}

                {mobileShots.length > 0 && (
                    <div className="pd-shots-mobile">
                        {mobileShots.map((shot) => (
                            <Screenshot key={shot.src.src} shot={shot} host={host} sizes="260px" onOpen={open} />
                        ))}
                    </div>
                )}
            </section>

            <dialog
                ref={dialogRef}
                className="pd-lightbox"
                aria-label="Screenshot viewer"
                onClick={onClick}
                onKeyDown={onKeyDown}
            >
                <div className="pd-lightbox-bar">
                    <span className="pd-label" aria-live="polite">
                        {current && `${index + 1} / ${ordered.length}`}
                    </span>
                    <button type="button" className="pd-lightbox-btn" onClick={close} aria-label="Close">
                        <Icon d="M18 6 6 18M6 6l12 12" />
                    </button>
                </div>

                {current && (
                    <figure className="pd-lightbox-figure">
                        <Image
                            key={current.src.src}
                            src={current.src}
                            alt={current.alt}
                            unoptimized
                            className="pd-lightbox-img"
                        />
                        {current.caption && <figcaption className="pd-shot-caption">{current.caption}</figcaption>}
                    </figure>
                )}

                {ordered.length > 1 && (
                    <>
                        <button type="button" className="pd-lightbox-btn pd-lightbox-btn--prev" onClick={() => step(-1)} aria-label="Previous screenshot">
                            <Icon d="m15 18-6-6 6-6" />
                        </button>
                        <button type="button" className="pd-lightbox-btn pd-lightbox-btn--next" onClick={() => step(1)} aria-label="Next screenshot">
                            <Icon d="m9 18 6-6-6-6" />
                        </button>
                    </>
                )}
            </dialog>
        </>
    );
};

export default Screenshots;
