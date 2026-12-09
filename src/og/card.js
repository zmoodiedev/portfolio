import { readFile } from 'node:fs/promises';
import path from 'node:path';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export const COLORS = {
    background: '#0d1117',
    highlight: '#03fbc4',
    text: '#ffffff',
    muted: '#a3a3a3',
};

const root = process.cwd();

export async function dataUri(relativePath, mime = 'image/jpeg') {
    const file = await readFile(path.join(root, relativePath));
    return `data:${mime};base64,${file.toString('base64')}`;
}

export async function fonts() {
    const load = (file) => readFile(path.join(root, 'src/assets/fonts', file));
    const [thunder, regular, medium] = await Promise.all([
        load('Thunder-Black.woff'),
        load('Barlow-Regular.ttf'),
        load('Barlow-Medium.ttf'),
    ]);
    return [
        { name: 'Barlow', data: regular, weight: 400, style: 'normal' },
        { name: 'Barlow', data: medium, weight: 500, style: 'normal' },
        { name: 'Thunder', data: thunder, weight: 900, style: 'normal' },
    ];
}

const bracket = { position: 'absolute', display: 'flex', width: 56, height: 56 };

export const Corners = ({ color }) => (
    <>
        <div style={{ ...bracket, left: 1108, top: 36, borderTop: `4px solid ${color}`, borderRight: `4px solid ${color}` }} />
        <div style={{ ...bracket, left: 36, top: 538, borderBottom: `4px solid ${color}`, borderLeft: `4px solid ${color}` }} />
    </>
);
