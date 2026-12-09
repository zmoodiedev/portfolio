import Image from 'next/image';
import spaceImage from '../assets/images/cyber_space.jpg';

/* The cyber-space scene behind the hero and the 404 panel. Rendered with
   next/image instead of a CSS background so each device gets an AVIF/WebP
   sized to its screen, with a blur placeholder while it loads. Decorative,
   so it has empty alt text.

   Pass `preload` where it is the above-the-fold hero, so the browser fetches
   it right away instead of discovering it late in the CSS. The parent must be
   positioned and create a stacking context (isolation: isolate). */
const SpaceBackdrop = ({ preload = false }) => (
    <Image
        src={spaceImage}
        alt=""
        fill
        sizes="100vw"
        placeholder="blur"
        preload={preload}
        className="space-backdrop"
    />
);

export default SpaceBackdrop;
