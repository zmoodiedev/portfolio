import Link from 'next/link';
import RequestedPath from '../src/components/RequestedPath';
import '../src/components/NotFound.css';

export const metadata = {
    title: 'Signal Lost | Zach Moodie',
    description: "The page you're looking for doesn't exist or has moved.",
    robots: { index: false },
};

const ArrowLeftIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M19 12H5M12 19l-7-7 7-7" />
    </svg>
);

export default function NotFound() {
    return (
        <main className="nf" id="main-content" tabIndex={-1}>
            <section className="nf-panel neon-panel neon-panel--space" aria-labelledby="nf-title">
                <div className="fx-scanlines" />
                <div className="nf-gradient" />
                <div className="fx-corner fx-corner--tr" />
                <div className="fx-corner fx-corner--bl" />

                <div className="nf-content">
                    <span className="status-chip status-chip--pink">Error · Signal Lost</span>

                    {/* The glitch layers are decorative pseudo-elements;
                        screen readers get the plain heading text. */}
                    <h1 className="nf-code glitch" id="nf-title" data-text="404">
                        404<span className="sr-only"> — page not found</span>
                    </h1>

                    <p className="nf-message">
                        This route doesn&apos;t exist. It may have moved, been retired,
                        or never been here at all.
                    </p>

                    <RequestedPath />

                    <nav className="nf-actions" aria-label="Recovery links">
                        <Link href="/" className="btn-neon btn-neon--primary">
                            <ArrowLeftIcon /> Back to Home
                        </Link>
                        <Link href="/#projects" className="btn-neon">View Projects</Link>
                        <Link href="/#contactme" className="btn-neon">Get in Touch</Link>
                    </nav>
                </div>
            </section>
        </main>
    );
}
