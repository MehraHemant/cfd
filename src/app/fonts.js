import { Didact_Gothic, Montserrat, Rubik_Dirt } from 'next/font/google';

// Downloaded at build time and served from this site: no render-blocking request to Google.
export const montserrat = Montserrat({ subsets: ['latin'], style: ['normal', 'italic'], variable: '--font-montserrat', display: 'swap' });
export const didactGothic = Didact_Gothic({ subsets: ['latin'], weight: '400', variable: '--font-didact-gothic', display: 'swap' });
export const rubikDirt = Rubik_Dirt({ subsets: ['latin'], weight: '400', variable: '--font-rubik-dirt', display: 'swap', preload: false });

export const fontVariables = [montserrat.variable, didactGothic.variable, rubikDirt.variable].join(' ');
