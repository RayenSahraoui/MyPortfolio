/* Rayen as a robot: his hair, beard, brows and polo, with a metal frame. It replaces the photo.
   The colours are fixed because the figure looks the same by day and by night. */
const skin = '#eab690', skinShade = '#d39a74', hair = '#1c2038', hairLight = '#3a4168', beard = '#262a44'
const metal = '#d3dcec', metalShade = '#98a7c6', metalDark = '#4d5b82', polo = '#8a2340', poloShade = '#651630', glow = '#4fd6df'

const bolt = (x: number, y: number, r = 4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${metalDark}"/><path d="M${x - r * 0.55} ${y}h${r * 1.1}" stroke="${metal}" stroke-width="1.4"/>`

const eye = (x: number) =>
  `<path d="M${x - 17} 187q17-15 34 0q-17 12-34 0z" fill="#fff"/><circle cx="${x}" cy="186" r="7.5" fill="${hair}"/><circle cx="${x}" cy="186" r="4.500" fill="none" stroke="${glow}" stroke-width="1.600"/><circle cx="${x + 2.5}" cy="183.500" r="1.600" fill="#fff"/>` +
  `<path d="M${x - 18} 187q18-17 36 0" fill="none" stroke="${hair}" stroke-width="4" stroke-linecap="round"/>`

const ear = (x: number, side: 1 | -1) =>
  `<rect x="${x - 11}" y="176" width="22" height="46" rx="9" fill="${metalShade}"/><rect x="${x - 11 + (side > 0 ? 6 : 0)}" y="182" width="16" height="34" rx="7" fill="${metal}"/><circle cx="${x + side * 3}" cy="199" r="5" fill="${glow}"/>`

/** The raised arm turns around the elbow, at 322 338. */
const finger = (x: number, y: number, turn: number, length: number) =>
  `<g transform="translate(${x} ${y}) rotate(${turn})"><rect x="-6.500" y="${-length}" width="13" height="${length + 6}" rx="6.500" fill="${metal}"/><path d="M-6 ${-length * 0.48}h12" stroke="${metalShade}" stroke-width="2.6"/></g>`
const arm =
  `<path d="M309 338L313 238H335L339 338Z" fill="${metal}"/><path d="M325 338L326 238H335L339 338Z" fill="${metalShade}"/>` +
  `<path d="M314 262h20M313 272h22" stroke="${metalDark}" stroke-width="2.500"/><rect x="306" y="226" width="36" height="15" rx="7" fill="${metalDark}"/><circle cx="324" cy="233.500" r="3.500" fill="${glow}"/>` +
  finger(307, 178, -20, 33) + finger(319, 172, -6, 39) + finger(332, 173, 8, 37) + finger(343, 180, 22, 29) + finger(303, 209, -58, 27) +
  `<path d="M300 184q0-13 13-13h22q14 0 14 13v24q0 20-18 20h-14q-17 0-17-20z" fill="${metal}"/><path d="M337 171q12 1 12 13v24q0 20-18 20h-5q14-4 14-22z" fill="${metalShade}"/><circle cx="322" cy="201" r="9" fill="${metalDark}"/><circle cx="322" cy="201" r="4.500" fill="${glow}"/>`

const body =
  // neck
  `<path d="M140 268h76v62h-76z" fill="${metalShade}"/><path d="M140 292h76M140 304h76M140 316h76" stroke="${metalDark}" stroke-width="4"/><path d="M140 326h76l-38 40z" fill="${metalShade}"/>` +
  // polo
  `<path d="M18 420q4-86 66-100l54-17l40 42l40-42l54 17q62 14 66 100z" fill="${polo}"/><path d="M272 320q62 14 66 100h-50q4-60-16-100z" fill="${poloShade}"/>` +
  `<path d="M138 296l40 49l-29 25l-34-58z" fill="${poloShade}"/><path d="M218 296l-40 49l29 25l34-58z" fill="${poloShade}"/><path d="M178 345v55" stroke="${poloShade}" stroke-width="4"/><circle cx="178" cy="368" r="3.500" fill="${metal}"/>`

const head =
  // antenna
  `<path d="M178 64V34" stroke="${metalDark}" stroke-width="5"/><circle class="lamp" cx="178" cy="29" r="8" fill="${glow}"/>` +
  ear(97, -1) + ear(259, 1) +
  // face
  `<path d="M102 150q0-60 76-60t76 60v62q0 34-24 58q-24 24-52 24t-52-24q-24-24-24-58z" fill="${skin}"/>` +
  `<path d="M254 150v62q0 34-24 58q-24 24-52 24q46-22 52-80q3-40-4-84z" fill="${skinShade}" opacity="0.4"/>` +
  // metal temple
  `<path d="M254 168v44q0 9-2 17l-24-9l-6-24l12-24z" fill="${metal}"/><path d="M254 168v44q0 9-2 17l-9-4V168z" fill="${metalShade}"/>` + bolt(236, 180, 3.2) + bolt(236, 211, 3.2) +
  // beard and moustache
  `<path d="M102 186q3 34 14 48q12 14 26 9q4-17 36-17q32 0 36 17q14 5 26-9q11-14 14-48v26q0 34-24 58q-24 24-52 24t-52-24q-24-24-24-58z" fill="${beard}"/>` +
  `<path d="M150 246q28-15 56 0q-3 21-28 21t-28-21z" fill="${skin}"/><path d="M171 262h14l-3 14h-8z" fill="${beard}"/>` +
  // smile
  `<path d="M153 243q12-3 25 0q13-3 25 0q-7 15-25 15t-25-15z" fill="#c9776a"/><path d="M151 242q27 10 54 0" fill="none" stroke="#7c3d3d" stroke-width="2.600" stroke-linecap="round"/>` +
  // nose
  `<path d="M174 184q-3 18-9 24q5 6 13 6t13-6" fill="none" stroke="${skinShade}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` +
  // seams
  `<path d="M103 204h22l9 9v15" fill="none" stroke="${skinShade}" stroke-width="2.500"/><circle cx="116" cy="213" r="2.500" fill="${skinShade}"/><path d="M178 122v20" stroke="${skinShade}" stroke-width="2.500"/>` +
  eye(145) + eye(211) +
  // brows
  `<path d="M119 167q21-18 44-7l-1 9q-22-7-43-2z" fill="${hair}"/><path d="M237 167q-21-18-44-7l1 9q22-7 43-2z" fill="${hair}"/>` +
  // hair
  `<path d="M100 184q-13-42-2-74q9-35 40-45q24-14 56-7q34 0 50 28q20 26 12 62q-1 22-5 36q-7-14-8-34q-7-19-23-28q-36 6-68-3q-26 8-35 25q-8 14-9 40z" fill="${hair}"/>` +
  `<path d="M128 90q20-20 50-17M150 104q32-14 62-6M200 72q24 4 34 22M112 118q4-14 12-20" fill="none" stroke="${hairLight}" stroke-width="5" stroke-linecap="round"/>`

export const robot =
  `<defs><clipPath id="robot-round"><circle cx="200" cy="200" r="196"/></clipPath></defs><circle cx="200" cy="200" r="196" fill="#fff1cf"/>` +
  `<g clip-path="url(#robot-round)"><g class="arm">${arm}</g>${body}<circle cx="322" cy="346" r="25" fill="${polo}"/>${head}</g>`
