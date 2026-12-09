/* JS-initiated smooth scrolling ignores the CSS prefers-reduced-motion rules,
   so check the preference here and jump instantly when motion is reduced. */
export const scrollBehavior = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth';

export const scrollToElement = (element) => {
    element?.scrollIntoView({ behavior: scrollBehavior() });
};
