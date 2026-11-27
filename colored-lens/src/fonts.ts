import {continueRender, delayRender, staticFile} from 'remotion';
const faces: [string, string, string, string][] = [
  ['Inter','300','normal','inter-latin-300-normal.woff2'],['Inter','400','normal','inter-latin-400-normal.woff2'],
  ['Inter','500','normal','inter-latin-500-normal.woff2'],['Inter','600','normal','inter-latin-600-normal.woff2'],
  ['Playfair Display','400','normal','playfair-display-latin-400-normal.woff2'],['Playfair Display','600','normal','playfair-display-latin-600-normal.woff2'],
  ['Playfair Display','700','normal','playfair-display-latin-700-normal.woff2'],['Playfair Display','400','italic','playfair-display-latin-400-italic.woff2'],
  ['Playfair Display','500','italic','playfair-display-latin-500-italic.woff2'],
];
let started = false;
export const loadFonts = () => {
  if (started || typeof document === 'undefined') return; started = true;
  const h = delayRender('fonts');
  Promise.all(faces.map(([f,w,s,file]) => { const ff = new FontFace(f, `url(${staticFile('fonts/'+file)})`, {weight:w, style:s}); return ff.load().then(x => (document.fonts as any).add(x)); }))
    .then(() => continueRender(h)).catch((e) => { console.error(e); continueRender(h); });
};
