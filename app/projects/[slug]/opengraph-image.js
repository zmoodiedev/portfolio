import { ImageResponse } from 'next/og';
import projectList from '../../../src/data/projectList';
import projectDetails from '../../../src/data/projectDetails';
import { size, contentType, COLORS, dataUri, fonts } from '../../../src/og/card';

export { size, contentType };
export const alt = 'Case study by Zach Moodie';

export function generateStaticParams() {
    return projectList.map((project) => ({ slug: project.slug }));
}

export default async function Image({ params }) {
    const { slug } = await params;
    const project = projectList.find((p) => p.slug === slug);
    const details = projectDetails[slug];
    const accent = `rgb(${details.accent})`;
    const screenshot = await dataUri(`src/assets/images/projects/${slug}/home.jpg`);

    return new ImageResponse(
        (
            <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', background: COLORS.background, alignItems: 'center', padding: '0 0 0 88px', fontFamily: 'Barlow' }}>
                <div style={{ display: 'flex', flexDirection: 'column', width: 520, flexShrink: 0 }}>
                    <div style={{ display: 'flex', fontSize: 24, fontWeight: 500, letterSpacing: 6, color: accent, textTransform: 'uppercase' }}>Case Study</div>
                    <div style={{ display: 'flex', fontFamily: 'Thunder', fontSize: 190, lineHeight: 0.95, color: COLORS.text, marginTop: 12 }}>{project.name}</div>
                    <div style={{ display: 'flex', fontSize: 32, lineHeight: 1.4, color: COLORS.muted, marginTop: 20 }}>{details.tagline}</div>
                    <div style={{ display: 'flex', fontSize: 24, fontWeight: 500, letterSpacing: 4, color: COLORS.highlight, marginTop: 40, textTransform: 'uppercase' }}>zachmoodie.com</div>
                </div>
                <div style={{ display: 'flex', marginLeft: 56, border: `3px solid ${accent}`, borderRight: 'none', boxShadow: `0 0 48px ${accent.replace('rgb', 'rgba').replace(')', ', 0.35)')}` }}>
                    <img src={screenshot} width={640} height={400} style={{ objectFit: 'cover', objectPosition: 'left top' }} />
                </div>
            </div>
        ),
        { ...size, fonts: await fonts() },
    );
}
