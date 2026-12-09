"use client";

import { usePathname } from 'next/navigation';

/* Echoes the missing route as a terminal line. Client-only because the
   404 page is rendered once and served for every unknown path. */
const RequestedPath = () => {
    const pathname = usePathname();

    return (
        <p className="nf-terminal" aria-label={`Requested path: ${pathname ?? 'unknown'}`}>
            <span className="nf-prompt" aria-hidden="true">&gt;</span>
            <span className="nf-method">GET</span>
            <span className="nf-path">{pathname ?? '/'}</span>
            <span className="nf-result">404</span>
            <span className="nf-cursor" aria-hidden="true" />
        </p>
    );
};

export default RequestedPath;
