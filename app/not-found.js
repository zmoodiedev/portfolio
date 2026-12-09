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
            <section className="nf-panel" aria-labelledby="nf-title">
                <div className="nf-scanlines" />
                <div className="nf-gradient" />
                <div className="nf-corner nf-corner--tr" />
                <div className="nf-corner nf-corner--bl" />

                <div className="nf-content">
                    <span className="nf-status">Error · Signal Lost</span>

                    {/* The two pseudo-element copies are decorative glitch layers;
                        screen readers get the plain heading text. */}
                    <h1 className="nf-code" id="nf-title" data-text="404">
                        404<span className="sr-only"> — page not found</span>
                    </h1>

                    <p className="nf-message">
                        This route doesn&apos;t exist. It may have moved, been retired,
                        or never been here at all.
                    </p>

                    <RequestedPath />

                    <nav className="nf-actions" aria-label="Recovery links">
                        <Link href="/" className="nf-btn nf-btn--primary">
                            <ArrowLeftIcon /> Back to Home
                        </Link>
                        <Link href="/#projects" className="nf-btn">View Projects</Link>
                        <Link href="/#contactme" className="nf-btn">Get in Touch</Link>
                    </nav>
                </div>
            </section>
        </main>
    );
}
