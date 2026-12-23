/* Rayen drawn head to toe, waving: his hair, beard, brows and burgundy polo. It replaces the photo.
   The colours are fixed because the figure looks the same by day and by night. */
const skin = '#e3a880', skinShade = '#c68a62', hair = '#1c2038', hairLight = '#3a4168', beard = '#262a44'
const polo = '#8a2340', poloShade = '#651630', chino = '#e9d3ad', chinoShade = '#cbb086', shoe = '#eef1f8', shoeShade = '#c9d0e2', navy = '#1b2450'

const stroke = (d: string, color: string, width: number) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`

const eye = (x: number) =>
  `<path d="M${x - 17} 187q17-15 34 0q-17 12-34 0z" fill="#fff"/><circle cx="${x}" cy="186" r="8" fill="${hair}"/><circle cx="${x + 2.5}" cy="183" r="2.2" fill="#fff"/>` +
  stroke(`M${x - 18} 187q18-17 36 0`, hair, 4)

const ear = (x: number, side: 1 | -1) =>
  `<ellipse cx="${x}" cy="200" rx="12" ry="21" fill="${skin}"/>` + stroke(`M${x + side * 3} 190q${side * -6} 9 0 20`, skinShade, 3)

const legs =
  `<path d="M116 470h124l-6 176h-46l-10-128l-10 128h-46z" fill="${chino}"/><path d="M178 518l12 128h44l6-176h-26q-6 40-36 48z" fill="${chinoShade}"/>` +
  `<path d="M118 640h52v28h-76q-2-18 24-28zM186 640h52q26 10 24 28h-76z" fill="${shoe}"/><path d="M94 664h76v10h-76zM186 664h76v10h-76z" fill="${navy}"/>` +
  stroke('M126 648l10 8M230 648l-10 8', shoeShade, 4)

/** The hanging arm, behind the body. */
const restingArm =
  stroke('M112 352Q88 400 92 462', skin, 28) + `<circle cx="92" cy="470" r="17" fill="${skin}"/>` + stroke('M114 344Q100 366 95 392', polo, 40)

/** The raised arm turns around the shoulder. */
const wavingArm =
  stroke('M286 386L322 292', skin, 27) + stroke('M306 262l-13-31M317 256l-4-38M330 257l6-37M341 265l15-31', skin, 13) + stroke('M308 284l-24-10', skin, 13) +
  `<circle cx="324" cy="276" r="22" fill="${skin}"/>` + stroke('M313 284q12 8 22-3', skinShade, 3) +
  stroke('M240 346L284 384', polo, 42)

const torso =
  `<path d="M146 270h64v62h-64z" fill="${skinShade}"/>` +
  `<path d="M146 308q-42 6-54 32q12 30 20 60l-2 84q68 14 136 0l-2-84q8-30 20-60q-12-26-54-32l-32 24z" fill="${polo}"/>` +
  `<path d="M226 311q28 10 38 29q-12 30-20 60l2 84q-14 3-28 4q14-90-4-150z" fill="${poloShade}"/>` +
  `<path d="M150 304l28 34l-20 24l-26-48zM206 304l-28 34l20 24l26-48z" fill="${poloShade}"/><path d="M158 306h40l-20 32z" fill="${skin}"/>` +
  stroke('M178 342v46', poloShade, 4) + `<circle cx="178" cy="362" r="3.5" fill="#fff"/><circle cx="178" cy="380" r="3.5" fill="#fff"/>`

const head =
  ear(99, -1) + ear(257, 1) +
  `<path d="M102 150q0-60 76-60t76 60v62q0 34-24 58q-24 24-52 24t-52-24q-24-24-24-58z" fill="${skin}"/>` +
  // beard, moustache and smile
  `<path d="M102 186q3 34 14 48q12 14 26 9q4-17 36-17q32 0 36 17q14 5 26-9q11-14 14-48v26q0 34-24 58q-24 24-52 24t-52-24q-24-24-24-58z" fill="${beard}"/>` +
  `<path d="M150 246q28-15 56 0q-3 21-28 21t-28-21z" fill="${skin}"/><path d="M171 262h14l-3 14h-8z" fill="${beard}"/>` +
  `<path d="M153 243q12-3 25 0q13-3 25 0q-7 15-25 15t-25-15z" fill="#c9776a"/>` + stroke('M151 242q27 10 54 0', '#7c3d3d', 2.6) +
  stroke('M174 184q-3 18-9 24q5 6 13 6t13-6', skinShade, 4) +
  eye(145) + eye(211) +
  `<path d="M119 167q21-18 44-7l-1 9q-22-7-43-2z" fill="${hair}"/><path d="M237 167q-21-18-44-7l1 9q22-7 43-2z" fill="${hair}"/>` +
  `<path d="M100 184q-13-42-2-74q9-35 40-45q24-14 56-7q34 0 50 28q20 26 12 62q-1 22-5 36q-7-14-8-34q-7-19-23-28q-36 6-68-3q-26 8-35 25q-8 14-9 40z" fill="${hair}"/>` +
  stroke('M128 90q20-20 50-17M150 104q32-14 62-6M200 72q24 4 34 22M112 118q4-14 12-20', hairLight, 5)

/** 320 wide and 634 high, from 56 46. The feet stand at 674. */
export const avatarBox = '56 46 320 634'
export const avatar = `<ellipse cx="178" cy="672" rx="104" ry="8" fill="#10142e" opacity="0.22"/>${restingArm}${legs}<g class="arm">${wavingArm}</g>${torso}${head}`
