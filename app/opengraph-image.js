import { ImageResponse } from 'next/og';
import { size, contentType, COLORS, dataUri, fonts, Corners } from '../src/og/card';

export { size, contentType };
export const alt = 'Zach Moodie, Front-End Designer & Developer';

export default async function Image() {
    const backdrop = await dataUri('src/assets/images/cyber_space.jpg');

    return new ImageResponse(
        (
            <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', background: COLORS.background, fontFamily: 'Barlow' }}>
                <img src={backdrop} width={1200} height={686} style={{ position: 'absolute', top: -28, left: 0, objectFit: 'cover' }} />
                <div style={{ position: 'absolute', left: 0, top: 0, width: 1200, height: 630, display: 'flex', backgroundImage: 'linear-gradient(90deg, rgba(13,17,23,0.96) 0%, rgba(13,17,23,0.85) 40%, rgba(13,17,23,0.2) 100%)' }} />
                <Corners color={COLORS.highlight} />
                <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 96px', width: '100%' }}>
                    <div style={{ display: 'flex', fontSize: 26, fontWeight: 500, letterSpacing: 6, color: COLORS.highlight, textTransform: 'uppercase' }}>zachmoodie.com</div>
                    <div style={{ display: 'flex', fontFamily: 'Thunder', fontSize: 210, lineHeight: 0.9, color: COLORS.text, marginTop: 24, textTransform: 'uppercase' }}>Zach</div>
                    <div style={{ display: 'flex', fontFamily: 'Thunder', fontSize: 210, lineHeight: 0.9, color: COLORS.highlight, textTransform: 'uppercase' }}>Moodie</div>
                    <div style={{ display: 'flex', fontSize: 40, color: COLORS.text, marginTop: 36 }}>Front-End Designer &amp; Developer</div>
                </div>
            </div>
        ),
        { ...size, fonts: await fonts() },
    );
}
