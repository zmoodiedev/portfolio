"use client";

import { usePathname } from 'next/navigation';

/* Echoes the missing route as a terminal line. Client-only because the
   404 page is rendered once and served for every unknown path. */
const RequestedPath = () => {
    const pathname = usePathname();

    return (
        <p className="terminal-line" aria-label={`Requested path: ${pathname ?? 'unknown'}`}>
            <span className="terminal-prompt" aria-hidden="true">&gt;</span>
            <span className="terminal-key">GET</span>
            <span className="terminal-value">{pathname ?? '/'}</span>
            <span className="terminal-flag">404</span>
            <span className="terminal-cursor" aria-hidden="true" />
        </p>
    );
};

export default RequestedPath;
