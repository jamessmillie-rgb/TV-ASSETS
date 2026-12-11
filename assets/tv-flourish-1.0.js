/* tv-flourish-1.0.js (11 Dec 2026, James 17:49-18:00: "little tasteful flourishes like this help a lot. anywhere else that feels bare?
   ... really work hard on the icons"). Small visual touches on pages that looked bare, with one custom icon set (24px grid, 1.7 line,
   round joins, duotone: a 16% fill under the line). Loaded by tv-boxshot-1.1.js and sig-book.js. Plain file, no SRI.
   Every part only adds to the page, never touches prices or the pay flow, and leaves the page as it was on any failure.
     /signature-phlebotomy, /apex-phlebotomy  "Included in your £..." icon list, kit photo in the panel pill, map pin
     /phlebotomy                               map pin on "Your nearest clinic", flask on "Add specialist tests"
     /ultimate-panel                           PhenoAge card fix on phones, an icon per body system in "All 140 biomarkers"
     /advanced-panel                           kit photo beside the title on phones
     /how-it-works                             an icon per journey step, fasting line matches the booking page */
(function () {
  if (window.__tvfl) return; window.__tvfl = 1;
  var P = location.pathname.replace(/\/$/, '');
  if (!/^\/(signature-phlebotomy|apex-phlebotomy|phlebotomy|ultimate-panel|advanced-panel|how-it-works)$/.test(P)) return;
  var F='fill="currentColor" fill-opacity=".16" stroke="none"',I={"flask":"<path "+F+" d=\"M7.4 14h9.2l2 3.7a1.9 1.9 0 0 1-1.7 2.8H7.1a1.9 1.9 0 0 1-1.7-2.8z\"/><path d=\"M9.6 3.4h4.8\"/><path d=\"M10.4 3.4v5.4L5.4 17.7a1.9 1.9 0 0 0 1.7 2.8h9.8a1.9 1.9 0 0 0 1.7-2.8l-5-8.9V3.4\"/><path d=\"M7.6 14h8.8\"/><circle cx=\"11\" cy=\"17.2\" r=\".8\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"13.6\" cy=\"16\" r=\".6\" fill=\"currentColor\" stroke=\"none\"/>","dna":"<path d=\"M8 3.4c0 4.3 8 4.3 8 8.6s-8 4.3-8 8.6\"/><path d=\"M16 3.4c0 4.3-8 4.3-8 8.6s8 4.3 8 8.6\"/><path d=\"M8.9 5.8h6.2M8.9 18.2h6.2\"/><path d=\"M10.1 8.8h3.8M10.1 15.2h3.8\" stroke-opacity=\".5\"/>","tubes":"<path "+F+" d=\"M5.4 12.6h3.2v5a1.6 1.6 0 0 1-3.2 0zM10.4 10.2h3.2v7.4a1.6 1.6 0 0 1-3.2 0zM15.4 14h3.2v3.6a1.6 1.6 0 0 1-3.2 0z\"/><path d=\"M5.4 6.4v11.2a1.6 1.6 0 0 0 3.2 0V6.4M10.4 6.4v11.2a1.6 1.6 0 0 0 3.2 0V6.4M15.4 6.4v11.2a1.6 1.6 0 0 0 3.2 0V6.4\"/><path d=\"M4.6 6.4h4.8M9.6 6.4h4.8M14.6 6.4h4.8\"/><path d=\"M3.4 21.2h17.2\" stroke-opacity=\".55\"/>","microscope":"<path "+F+" d=\"M8.3 3.6l3.4-.8 2.4 9.6-3.4.8z\"/><path d=\"M8.3 3.6l3.4-.8 2.4 9.6-3.4.8z\"/><path d=\"M12.1 13.2l.5 2\"/><path d=\"M14.6 7.6a6 6 0 0 1 2.2 10.8\"/><path d=\"M4.6 20.6h14.8\"/><path d=\"M8.2 17.6h6.4\"/><path d=\"M7.4 6.3l1.8-.4\"/>","clinic":"<path "+F+" d=\"M4 20.6V9.2l8-5 8 5v11.4z\"/><path d=\"M4 20.6V9.2l8-5 8 5v11.4\"/><path d=\"M2.6 20.6h18.8\"/><path d=\"M12 9.4v4.8M9.6 11.8h4.8\"/><path d=\"M10.2 20.6v-3.4h3.6v3.4\"/>","tape":"<circle "+F+" cx=\"10\" cy=\"11\" r=\"6.6\"/><circle cx=\"10\" cy=\"11\" r=\"6.6\"/><circle cx=\"10\" cy=\"11\" r=\"2.2\"/><path d=\"M10 17.6h10.4v-3.4\"/><path d=\"M13.2 17.6v-1.6M16.2 17.6v-1.6M19.2 17.6v-1.6\" stroke-width=\"1.4\"/>","gauge":"<path "+F+" d=\"M4.4 16.4a7.6 7.6 0 0 1 15.2 0z\"/><path d=\"M4.4 16.4a7.6 7.6 0 1 1 15.2 0\"/><path d=\"M12 16.4l3.6-4.4\"/><circle cx=\"12\" cy=\"16.4\" r=\"1.5\" fill=\"currentColor\"/><path d=\"M7.1 11.2l.9.8M12 8.8v1.2M16.9 11.2l-.9.8\" stroke-width=\"1.4\"/><path d=\"M4.4 19.8h15.2\"/>","badge":"<circle "+F+" cx=\"12\" cy=\"9.4\" r=\"5.8\"/><circle cx=\"12\" cy=\"9.4\" r=\"5.8\"/><path d=\"M9.6 9.6l1.7 1.7 3.2-3.3\"/><path d=\"M8.8 14.3 7.8 21l4.2-2.2 4.2 2.2-1-6.7\"/>","stetho":"<path d=\"M5.4 3.6v5.2a4 4 0 0 0 8 0V3.6\"/><path d=\"M4.2 3.6h2.4M12.2 3.6h2.4\"/><path d=\"M9.4 12.8v1.9a4.6 4.6 0 0 0 9.2 0v-1.6\"/><circle "+F+" cx=\"18.6\" cy=\"10.6\" r=\"2.5\"/><circle cx=\"18.6\" cy=\"10.6\" r=\"2.5\"/><circle cx=\"18.6\" cy=\"10.6\" r=\".7\" fill=\"currentColor\" stroke=\"none\"/>","report":"<path "+F+" d=\"M6.4 3.6h7.2l4 4v11.6a1.6 1.6 0 0 1-1.6 1.6H6.4a1.6 1.6 0 0 1-1.6-1.6V5.2a1.6 1.6 0 0 1 1.6-1.6z\"/><path d=\"M6.4 3.6h7.2l4 4v11.6a1.6 1.6 0 0 1-1.6 1.6H6.4a1.6 1.6 0 0 1-1.6-1.6V5.2a1.6 1.6 0 0 1 1.6-1.6z\"/><path d=\"M13.6 3.6v4h4\"/><path d=\"M8.4 17.4v-2.6M11.2 17.4v-5M14 17.4v-3.6\"/>","shield":"<path "+F+" d=\"M12 3.4l7.2 2.7v5.5c0 4.4-3 7.9-7.2 9.2-4.2-1.3-7.2-4.8-7.2-9.2V6.1z\"/><path d=\"M12 3.4l7.2 2.7v5.5c0 4.4-3 7.9-7.2 9.2-4.2-1.3-7.2-4.8-7.2-9.2V6.1z\"/><path d=\"M8.8 12.2l2.2 2.2 4.2-4.4\"/>","pin":"<path "+F+" d=\"M12 21.2s-6.6-5.7-6.6-11.2a6.6 6.6 0 0 1 13.2 0c0 5.5-6.6 11.2-6.6 11.2z\"/><path d=\"M12 21.2s-6.6-5.7-6.6-11.2a6.6 6.6 0 0 1 13.2 0c0 5.5-6.6 11.2-6.6 11.2z\"/><circle cx=\"12\" cy=\"10\" r=\"2.4\"/>","flaskplus":"<path "+F+" d=\"M6.2 14h8l1.4 2.6\"/><path d=\"M7.6 3.4h4.8\"/><path d=\"M8.4 3.4v5.4L3.4 17.7a1.9 1.9 0 0 0 1.7 2.8h6.4\"/><path d=\"M11.6 3.4v5.4l2 3.6\"/><path d=\"M5.6 14h7.2\"/><circle "+F+" cx=\"17.4\" cy=\"17.4\" r=\"4.2\"/><circle cx=\"17.4\" cy=\"17.4\" r=\"4.2\"/><path d=\"M17.4 15.4v4M15.4 17.4h4\"/>","drop":"<path "+F+" d=\"M12 3.6C9.3 7.2 6.4 10.6 6.4 14.1a5.6 5.6 0 0 0 11.2 0c0-3.5-2.9-6.9-5.6-10.5z\"/><path d=\"M12 3.6C9.3 7.2 6.4 10.6 6.4 14.1a5.6 5.6 0 0 0 11.2 0c0-3.5-2.9-6.9-5.6-10.5z\"/><path d=\"M9.3 14.4a2.8 2.8 0 0 0 2.2 2.6\"/>","heart":"<path "+F+" d=\"M12 20.2s-7.6-4.5-7.6-10.2A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.6 2.7c0 5.7-7.6 10.2-7.6 10.2z\"/><path d=\"M12 20.2s-7.6-4.5-7.6-10.2A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.6 2.7c0 5.7-7.6 10.2-7.6 10.2z\"/><path d=\"M6.2 12.6h2.6l1.4-2.4 2.2 4.6 1.5-2.9h3.9\"/>","flame":"<path "+F+" d=\"M12 21c-3.6 0-6.1-2.5-6.1-5.9 0-2.7 1.7-4.5 3.1-6.2.3 1.6 1.1 2.5 2 2.9C11 8.6 12.3 5.4 14.7 3c.2 3 1.5 4.8 2.5 6.3.8 1.2 1 2.6 1 4 0 4.2-2.6 7.7-6.2 7.7z\"/><path d=\"M12 21c-3.6 0-6.1-2.5-6.1-5.9 0-2.7 1.7-4.5 3.1-6.2.3 1.6 1.1 2.5 2 2.9C11 8.6 12.3 5.4 14.7 3c.2 3 1.5 4.8 2.5 6.3.8 1.2 1 2.6 1 4 0 4.2-2.6 7.7-6.2 7.7z\"/><path d=\"M12 21c-1.5 0-2.6-1.1-2.6-2.6 0-1.5 1.1-2.5 2.1-3.7.4 1.1 1.3 1.5 1.9 2.5.7 1.3.3 3.8-1.4 3.8z\"/>","liver":"<path "+F+" d=\"M3.6 9.8c0-2.7 2.5-4.2 5.6-4.2 4.4 0 7.4-.7 10-.7 1.3 0 1.9 1.1 1.3 2.3-1.8 3.7-5.6 7.5-9.9 9.9-1.6.9-3 1.4-4 1.4-2.2 0-3-4.2-3-8.7z\"/><path d=\"M3.6 9.8c0-2.7 2.5-4.2 5.6-4.2 4.4 0 7.4-.7 10-.7 1.3 0 1.9 1.1 1.3 2.3-1.8 3.7-5.6 7.5-9.9 9.9-1.6.9-3 1.4-4 1.4-2.2 0-3-4.2-3-8.7z\"/><path d=\"M11.8 5.6c-.7 2.6-.3 5.4 1 7.6\"/><path d=\"M8.8 16.4v3.8\"/>","kidney":"<path "+F+" d=\"M7.6 4.2C5 4.2 3.2 7.4 3.2 11.6s1.8 7.4 4.4 7.4c2 0 3.2-1.5 3.2-3.3 0-1.4-1.1-2.2-1.1-4.1s1.1-2.7 1.1-4.1c0-1.8-1.2-3.3-3.2-3.3zM16.4 4.2c2.6 0 4.4 3.2 4.4 7.4s-1.8 7.4-4.4 7.4c-2 0-3.2-1.5-3.2-3.3 0-1.4 1.1-2.2 1.1-4.1s-1.1-2.7-1.1-4.1c0-1.8 1.2-3.3 3.2-3.3z\"/><path d=\"M7.6 4.2C5 4.2 3.2 7.4 3.2 11.6s1.8 7.4 4.4 7.4c2 0 3.2-1.5 3.2-3.3 0-1.4-1.1-2.2-1.1-4.1s1.1-2.7 1.1-4.1c0-1.8-1.2-3.3-3.2-3.3z\"/><path d=\"M16.4 4.2c2.6 0 4.4 3.2 4.4 7.4s-1.8 7.4-4.4 7.4c-2 0-3.2-1.5-3.2-3.3 0-1.4 1.1-2.2 1.1-4.1s-1.1-2.7-1.1-4.1c0-1.8 1.2-3.3 3.2-3.3z\"/><path d=\"M9.7 11.6c1.4.3 2.3 1.6 2.3 3.4v5.8M14.3 11.6c-1.4.3-2.3 1.6-2.3 3.4\" stroke-opacity=\".55\"/>","bone":"<path "+F+" d=\"M16.7 9.9c.7-.7 1.7 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .8.7 1.8 0 2.5l-6.4 6.4c-.7.7-1.7 0-2.5 0a2.5 2.5 0 0 0 0 5c.3 0 .5.2.5.5a2.5 2.5 0 1 0 5 0c0-.8-.7-1.8 0-2.5z\"/><path d=\"M16.7 9.9c.7-.7 1.7 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .8.7 1.8 0 2.5l-6.4 6.4c-.7.7-1.7 0-2.5 0a2.5 2.5 0 0 0 0 5c.3 0 .5.2.5.5a2.5 2.5 0 1 0 5 0c0-.8-.7-1.8 0-2.5z\"/>","cube":"<path "+F+" d=\"M12 3.6l7.6 4.3L12 12.2 4.4 7.9z\"/><path d=\"M12 3.6l7.6 4.3v8.4L12 20.6l-7.6-4.3V7.9z\"/><path d=\"M4.4 7.9 12 12.2l7.6-4.3\"/><path d=\"M12 12.2v8.4\"/><path d=\"M8 13.4v2.2\"/>","thyroid":"<path stroke-opacity=\".4\" d=\"M12 2.8v8\"/><path "+F+" d=\"M10.9 15.6C8.7 16.6 5.1 14.8 4.5 10.6C4.1 7.4 5.1 4.5 7 4.1C9.3 3.7 10.7 7.7 10.9 11.5ZM 13.1 15.6 C 15.3 16.6 18.9 14.8 19.5 10.6 C 19.9 7.4 18.9 4.5 17 4.1 C 14.7 3.7 13.3 7.7 13.1 11.5 Z\"/><path d=\"M10.9 15.6C8.7 16.6 5.1 14.8 4.5 10.6C4.1 7.4 5.1 4.5 7 4.1C9.3 3.7 10.7 7.7 10.9 11.5Z\"/><path d=\"M 13.1 15.6 C 15.3 16.6 18.9 14.8 19.5 10.6 C 19.9 7.4 18.9 4.5 17 4.1 C 14.7 3.7 13.3 7.7 13.1 11.5 Z\"/><path d=\"M10.9 12.4c.7.5 1.5.5 2.2 0M10.9 15.4c.7.5 1.5.5 2.2 0\"/>","molecule":"<path "+F+" d=\"M8.6 8.2l3.5 2v4l-3.5 2-3.5-2v-4z\"/><path d=\"M8.6 8.2l3.5 2v4l-3.5 2-3.5-2v-4z\"/><path d=\"M12.1 10.2l3.5-2 3.5 2v4l-3.5 2-3.5-2\"/><path d=\"M15.6 8.2V4.6l2.4-1.2\"/><path d=\"M8.6 16.2v3.6\"/><circle cx=\"18\" cy=\"3.4\" r=\".9\" fill=\"currentColor\" stroke=\"none\"/>","pill":"<path "+F+" d=\"M3.9 13.4l5-5 7 7-5 5a4.95 4.95 0 0 1-7-7z\"/><path d=\"M10.4 20.4l10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7z\"/><path d=\"M8.6 8.6l6.8 6.8\"/><path d=\"M15.7 6.3c.6-.6 1.5-.8 2.3-.5\"/>","ribbon":"<path "+F+" d=\"M12 10.2c-1.5-2-2.2-3.2-2.2-4.3a2.2 2.2 0 0 1 4.4 0c0 1.1-.7 2.3-2.2 4.3z\"/><path d=\"M7.4 20.8 13.9 10.3c1.1-1.8 1.8-3.1 1.8-4.4a3.7 3.7 0 0 0-7.4 0c0 1.3.7 2.6 1.8 4.4l6.5 10.5\"/><path d=\"M5.9 19.4l1.5 1.4M18.1 19.4l-1.5 1.4\"/>","antibody":"<path d=\"M12 20.6v-7.2\"/><path d=\"M12 13.4 6.8 8.2\"/><path d=\"M12 13.4l5.2-5.2\"/><path d=\"M9.6 15.4 4.6 10.4\"/><path d=\"M14.4 15.4l5-5\"/><circle "+F+" cx=\"12\" cy=\"13.4\" r=\"2.6\"/><circle cx=\"5.7\" cy=\"7.1\" r=\"1.6\"/><circle cx=\"18.3\" cy=\"7.1\" r=\"1.6\"/>","wheat":"<path d=\"M12 21.2V7.6\"/><path "+F+" d=\"M12 7.6c0-1.9-.9-3.4-2.4-4 0 1.9.9 3.4 2.4 4zM12 7.6c0-1.9.9-3.4 2.4-4 0 1.9-.9 3.4-2.4 4zM12 12c-2.1 0-3.6-1.5-3.9-3.4 2.1 0 3.6 1.5 3.9 3.4zM12 12c2.1 0 3.6-1.5 3.9-3.4-2.1 0-3.6 1.5-3.9 3.4zM12 16.4c-2.1 0-3.6-1.5-3.9-3.4 2.1 0 3.6 1.5 3.9 3.4zM12 16.4c2.1 0 3.6-1.5 3.9-3.4-2.1 0-3.6 1.5-3.9 3.4z\"/><path d=\"M12 7.6c0-1.9-.9-3.4-2.4-4 0 1.9.9 3.4 2.4 4zM12 7.6c0-1.9.9-3.4 2.4-4 0 1.9-.9 3.4-2.4 4zM12 12c-2.1 0-3.6-1.5-3.9-3.4 2.1 0 3.6 1.5 3.9 3.4zM12 12c2.1 0 3.6-1.5 3.9-3.4-2.1 0-3.6 1.5-3.9 3.4zM12 16.4c-2.1 0-3.6-1.5-3.9-3.4 2.1 0 3.6 1.5 3.9 3.4zM12 16.4c2.1 0 3.6-1.5 3.9-3.4-2.1 0-3.6 1.5-3.9 3.4z\"/>","cup":"<path "+F+" d=\"M7.5 13.2h9l-.6 6.3a1.4 1.4 0 0 1-1.4 1.3h-5a1.4 1.4 0 0 1-1.4-1.3z\"/><path d=\"M6.9 8.4h10.2l-1.2 11.1a1.4 1.4 0 0 1-1.4 1.3h-5a1.4 1.4 0 0 1-1.4-1.3z\"/><rect x=\"5.6\" y=\"4.2\" width=\"12.8\" height=\"4.2\" rx=\"1.4\"/><path d=\"M10 12h1.6M10 15h1.6\"/>","person":"<circle "+F+" cx=\"12\" cy=\"6.4\" r=\"2.9\"/><circle cx=\"12\" cy=\"6.4\" r=\"2.9\"/><path "+F+" d=\"M5.6 20.6v-2.2a6.4 6.4 0 0 1 12.8 0v2.2z\"/><path d=\"M5.6 20.6v-2.2a6.4 6.4 0 0 1 12.8 0v2.2\"/><path d=\"M12 18.4s-2.2-1.3-2.2-2.8a1.1 1.1 0 0 1 2.2-.5 1.1 1.1 0 0 1 2.2.5c0 1.5-2.2 2.8-2.2 2.8z\" fill=\"currentColor\" stroke=\"none\"/>","grid":"<rect x=\"4\" y=\"4\" width=\"7\" height=\"7\" rx=\"2\"/><rect x=\"13\" y=\"4\" width=\"7\" height=\"7\" rx=\"2\"/><rect x=\"4\" y=\"13\" width=\"7\" height=\"7\" rx=\"2\"/><rect "+F+" x=\"13\" y=\"13\" width=\"7\" height=\"7\" rx=\"2\"/><rect x=\"13\" y=\"13\" width=\"7\" height=\"7\" rx=\"2\"/><path d=\"M14.9 16.5l1.3 1.3 2.1-2.3\"/>","calendar":"<rect "+F+" x=\"3.8\" y=\"5.4\" width=\"16.4\" height=\"4.6\" rx=\"2.2\"/><rect x=\"3.8\" y=\"5.4\" width=\"16.4\" height=\"15\" rx=\"2.6\"/><path d=\"M3.8 10h16.4\"/><path d=\"M8.4 3.4v3.8M15.6 3.4v3.8\"/><path d=\"M9.2 15.1l2 2 3.7-3.8\"/>","tube":"<path d=\"M8.8 3.6h6.4\"/><rect "+F+" x=\"9.4\" y=\"3.6\" width=\"5.2\" height=\"3.6\" rx=\".6\"/><path d=\"M9.8 7.2v11.1a2.2 2.2 0 0 0 4.4 0V7.2\"/><path "+F+" d=\"M9.8 12.6h4.4v5.7a2.2 2.2 0 0 1-4.4 0z\"/><path d=\"M9.8 12.6h4.4\"/><path d=\"M9.4 7.2h5.2\"/>","network":"<path d=\"M9.78 10.18L6.73 7.41M13.99 9.95L17.01 6.55M14.76 13.36L17.94 14.70M12.00 15.20L12.00 18.60M9.32 13.54L6.01 15.20\"/><path d=\"M7.19 6.06L16.41 5.34M18.10 16.39L13.50 19.41M4.58 14.21L5.22 7.99\" stroke-opacity=\".45\"/><circle "+F+" cx=\"12\" cy=\"12.2\" r=\"3\"/><circle cx=\"12\" cy=\"12.2\" r=\"3\"/><circle cx=\"5.4\" cy=\"6.2\" r=\"1.8\"/><circle cx=\"18.2\" cy=\"5.2\" r=\"1.8\"/><circle cx=\"19.6\" cy=\"15.4\" r=\"1.8\"/><circle cx=\"12.0\" cy=\"20.4\" r=\"1.8\"/><circle cx=\"4.4\" cy=\"16.0\" r=\"1.8\"/><circle cx=\"12\" cy=\"12.2\" r=\".9\" fill=\"currentColor\" stroke=\"none\"/>"};
  function ic(n){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(I[n]||"")+"</svg>";}
  function css(id, t) { if (document.getElementById(id)) return; var s = document.createElement('style'); s.id = id; s.textContent = t; document.head.appendChild(s); }
  function go(fn) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn); else fn();
    if (document.readyState !== 'complete') window.addEventListener('load', function () { fn(); setTimeout(fn, 1500); }); else setTimeout(fn, 1500); }

  /* ---------- Signature and Apex booking ---------- */
  if (P === '/signature-phlebotomy' || P === '/apex-phlebotomy') (function () {

  var K = P === '/signature-phlebotomy' ? 'signature' : 'apex';
  var MAP = [[/specialist/i, 'flask'], [/dna/i, 'dna'], [/biomarkers/i, 'tubes'], [/laboratory/i, 'microscope'], [/appointment/i, 'clinic'],
    [/measurement/i, 'tape'], [/phenoage|truescore/i, 'gauge'], [/medical director/i, 'badge'], [/clinician/i, 'stetho'], [/report|pdf|dashboard/i, 'report'], [/no findings/i, 'shield']];
  var C = K === 'apex' ? { c: '#5B4BB7', b: '#EEEBFC', l: 'rgba(91,75,183,.16)' } : { c: '#8A6A2E', b: '#F7EFDF', l: 'rgba(154,122,62,.2)' };
  var CSS =
    '.tvsx-grid{list-style:none;margin:14px 0 2px!important;padding:0!important;display:grid;grid-template-columns:1fr;gap:8px}' +
    '.tvsx-grid li{display:flex;align-items:center;gap:11px;margin:0;font-size:13.4px;line-height:1.3;font-weight:600;color:#1d1d1f;min-width:0}' +
    '.tvsx-t{flex:0 0 32px;width:32px;height:32px;border-radius:10px;display:flex;align-items:center;justify-content:center;background:' + C.b + ';color:' + C.c + ';box-shadow:inset 0 0 0 1px ' + C.l + '}' +
    '.tvsx-t svg{width:19px;height:19px}' +
    '.tvsx-grid li.tvsx-w{grid-column:1/-1;background:#fff;border-radius:12px;padding:7px 10px 7px 7px;margin-top:4px;box-shadow:inset 0 0 0 1px rgba(17,17,17,.06)}' +
    '.tvsx-th{width:44px;height:34px;object-fit:cover;border-radius:9px;margin:0 2px 0 -8px;flex:0 0 auto;background:#f2efe9}' +
    '.tvsx-pin{display:inline-flex;vertical-align:middle;width:34px;height:34px;border-radius:10px;align-items:center;justify-content:center;background:' + C.b + ';color:' + C.c + ';box-shadow:inset 0 0 0 1px ' + C.l + ';margin-right:10px;flex:0 0 34px}' +
    '.tvsx-pin svg{width:20px;height:20px}' +
    '#tvsbCard h3.tvsx-h{display:flex;align-items:center}' +
    '@media (min-width:640px){.tvsx-grid{grid-template-columns:1fr 1fr;gap:10px 14px}.tvsx-grid li{font-size:13px}}';
  function run() { try {
    if (!document.getElementById('tvsx-css')) { var st = document.createElement('style'); st.id = 'tvsx-css'; st.textContent = CSS; document.head.appendChild(st); }
    /* 1. included grid */
    var box = document.querySelector('.bk-inc'), p = box && box.querySelector('p');
    if (p && !box.querySelector('.tvsx-grid')) {
      var items = p.textContent.replace(/\.\s*$/, '').split(/\s*·\s*/).filter(Boolean);
      if (items.length >= 4) {
        var ul = document.createElement('ul'); ul.className = 'tvsx-grid';
        items.forEach(function (t) {
          var n = 'tubes'; for (var i = 0; i < MAP.length; i++) { if (MAP[i][0].test(t)) { n = MAP[i][1]; break; } }
          var li = document.createElement('li'); if (n === 'shield') li.className = 'tvsx-w';
          var s = document.createElement('span'); s.className = 'tvsx-t'; s.innerHTML = ic(n);
          var tx = document.createElement('span'); tx.textContent = t.charAt(0).toUpperCase() + t.slice(1);
          li.appendChild(s); li.appendChild(tx); ul.appendChild(li);
        });
        p.style.display = 'none'; p.parentNode.insertBefore(ul, p.nextSibling);
      }
    }
    /* 2. kit thumbnail in the pill */
    var pill = document.querySelector('.bk-pill');
    if (pill && !pill.querySelector('.tvsx-th')) {
      var im = document.createElement('img'); im.className = 'tvsx-th'; im.alt = ''; im.width = 44; im.height = 34; im.decoding = 'async';
      im.src = 'https://results.truevitals.co.uk/assets/vis/boxes/' + K + '-thumb-320.webp';
      im.onerror = function () { im.remove(); };
      pill.insertBefore(im, pill.firstChild);
    }
    /* 3. map pin on the nearest-clinic box */
    var h = document.querySelector('#tvsbCard h3');
    if (h && !h.querySelector('.tvsx-pin')) { var pn = document.createElement('span'); pn.className = 'tvsx-pin'; pn.innerHTML = ic('pin'); h.insertBefore(pn, h.firstChild); h.classList.add('tvsx-h'); }
  } catch (e) {} }
  go(run);
  })();

  /* ---------- Ultimate, Advanced, How it works ---------- */
  if (P === '/ultimate-panel' || P === '/advanced-panel' || P === '/how-it-works') (function () {

  var SYS = [
    [/^blood/i, 'drop', '#C0405A', '#FDECEF'], [/heart/i, 'heart', '#C0405A', '#FDECEF'], [/inflam/i, 'flame', '#B85F1C', '#FFEBD6'],
    [/liver/i, 'liver', '#7A3E8E', '#F5EAF8'], [/kidney/i, 'kidney', '#1E6E96', '#E3F1F8'], [/bone/i, 'bone', '#4F5D75', '#EBEEF3'],
    [/glucose/i, 'cube', '#A2700F', '#FDF2D9'], [/thyroid/i, 'thyroid', '#5B4BB7', '#EEEBFC'], [/hormone/i, 'molecule', '#5B4BB7', '#EEEBFC'],
    [/iron|vitamin/i, 'pill', '#0F8F6C', '#E2F8F0'], [/tumour/i, 'ribbon', '#1E6E96', '#E3F1F8'], [/immuno|autoimm/i, 'antibody', '#0F7F8F', '#E0F5F7'],
    [/gastro|coeliac/i, 'wheat', '#A2700F', '#FDF2D9'], [/urin/i, 'cup', '#8A6A2E', '#F7EFDF'], [/overall/i, 'person', '#0F8F6C', '#E2F8F0']];
  function ultimate() {
    css('tvux-ic-css',
      '@media (max-width:600px){.tu-tc-vis{flex-wrap:wrap!important;gap:14px!important}.tu-tc-vis .tu-tc-side{flex:1 1 100%!important;padding-top:14px;border-top:1px solid rgba(255,255,255,.09)}}' +
      '.tu-acc-btn .tvux-sys{order:0;flex:0 0 32px;width:32px;height:32px;border-radius:10px;display:flex;align-items:center;justify-content:center;box-shadow:inset 0 0 0 1px rgba(17,17,17,.05)}' +
      '.tu-acc-btn .tvux-sys svg{width:19px;height:19px}' +
      '.tu-acc-btn.tvux-on .tvux-nm{order:1;display:flex;flex-direction:column;flex:1 1 auto;min-width:0;text-align:left}' +
      '.tu-acc-btn.tvux-on .tvux-nm .acc-count{margin:2px 0 0!important;font-size:11.5px;font-weight:500}' +
      '.tu-acc-btn.tvux-on .acc-icon{order:3;margin-left:auto}');
    var bs = document.querySelectorAll('.tu-acc-btn');
    for (var i = 0; i < bs.length; i++) {
      var b = bs[i]; if (b.querySelector('.tvux-sys')) continue;
      var nm = b.children[1], t = nm ? nm.textContent : '', hit = null;
      for (var j = 0; j < SYS.length; j++) { if (SYS[j][0].test(t)) { hit = SYS[j]; break; } }
      if (!hit) continue;
      var s = document.createElement('span'); s.className = 'tvux-sys'; s.style.color = hit[2]; s.style.background = hit[3]; s.innerHTML = ic(hit[1]);
      b.insertBefore(s, b.firstChild); b.classList.add('tvux-on');
      var cn = b.querySelector('.acc-count'); if (nm && cn) { nm.classList.add('tvux-nm'); nm.appendChild(cn); } /* the count sits under the name */
    }
  }
  function advanced() {
    if (!matchMedia('(max-width:639px)').matches) return;
    var h = document.querySelector('.ta-hero-grid h1'); if (!h || document.querySelector('.tvux-akit')) return;
    css('tvux-akit-css',
      '.tvux-ahead{position:relative}.tvux-akit{position:absolute;right:-6px;top:-4px;width:132px;height:100px;object-fit:cover;border-radius:16px;' +
      'box-shadow:0 14px 30px rgba(17,17,17,.14),0 0 0 1px rgba(17,17,17,.05);transform:rotate(3deg);background:#f2f2f0}' +
      '@media (max-width:399px){.tvux-akit{width:116px;height:88px;right:-4px}}@media (max-width:359px){.tvux-akit{width:100px;height:76px}}');
    var wrap = h.parentElement; wrap.classList.add('tvux-ahead');
    var im = document.createElement('img'); im.className = 'tvux-akit'; im.alt = 'The TrueVitals Advanced Panel kit'; im.width = 132; im.height = 100; im.decoding = 'async';
    im.src = 'https://results.truevitals.co.uk/assets/vis/boxes/advanced-thumb-320.webp'; im.onerror = function () { im.remove(); };
    wrap.insertBefore(im, wrap.firstChild);
  }
  var STEP = [[/choose/i, 'grid'], [/pay|book/i, 'calendar'], [/blood draw/i, 'tube'], [/laborator/i, 'microscope'], [/read together/i, 'network'], [/clinician/i, 'stetho']];
  function how() {
    css('tvux-how-css',
      '.tvx-steps li .tvux-st{position:absolute;top:20px;right:20px;width:40px;height:40px;border-radius:12px;display:flex;align-items:center;justify-content:center;' +
      'background:#E2F8F0;color:#0F8F6C;box-shadow:inset 0 0 0 1px rgba(15,143,108,.14)}.tvx-steps li .tvux-st svg{width:22px;height:22px}' +
      '.tvx-steps li.tvux-li>b{display:block;padding-right:52px}');
    var lis = document.querySelectorAll('.tvx-steps li');
    for (var i = 0; i < lis.length; i++) {
      var li = lis[i], b = li.querySelector('b'); if (!b || li.querySelector('.tvux-st')) continue;
      for (var j = 0; j < STEP.length; j++) { if (STEP[j][0].test(b.textContent)) { var s = document.createElement('span'); s.className = 'tvux-st'; s.innerHTML = ic(STEP[j][1]); li.appendChild(s); li.classList.add('tvux-li'); break; } }
      var sp = li.querySelector('span:not(.tvux-st)');
      if (sp && /Fast from 10pm the night before/.test(sp.textContent)) sp.textContent = sp.textContent.replace('Fast from 10pm the night before', 'Fast for 8–12 hours before your draw');
    }
  }
  go(function () { try { if (P === '/ultimate-panel') ultimate(); else if (P === '/advanced-panel') advanced(); else how(); } catch (e) {} });
  })();

  /* ---------- Advanced/Ultimate booking (/phlebotomy) ---------- */
  if (P === '/phlebotomy') go(function () { try {
    css('tvfl-bk-css',
      '.tvfl-bt{display:inline-flex;align-items:center;justify-content:center;flex:0 0 32px;width:32px;height:32px;border-radius:10px;background:#E2F8F0;color:#0F8F6C;box-shadow:inset 0 0 0 1px rgba(15,143,108,.14)}' +
      '.tvfl-bt svg{width:19px;height:19px}.bk-near h3 .tvfl-bt{display:inline-flex;vertical-align:middle;margin:-4px 10px 0 0}' +
      '#bkAoT.tvfl-a{display:flex;align-items:center;gap:12px}#bkAoT.tvfl-a>span:not(.tvfl-bt){flex:1 1 auto;min-width:0}#bkAoT.tvfl-a .tvfl-bt{align-self:flex-start;margin-top:1px}');
    var h = document.querySelector('.bk-near h3');
    if (h && !h.querySelector('.tvfl-bt')) { var a = document.createElement('span'); a.className = 'tvfl-bt'; a.innerHTML = ic('pin'); h.insertBefore(a, h.firstChild); }
    var t = document.getElementById('bkAoT');
    if (t && !t.querySelector('.tvfl-bt')) { var b = document.createElement('span'); b.className = 'tvfl-bt'; b.innerHTML = ic('flaskplus'); t.insertBefore(b, t.firstChild); t.classList.add('tvfl-a'); }
  } catch (e) {} });
})();
