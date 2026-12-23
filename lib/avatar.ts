/* Rayen drawn head to toe, waving: his hair, beard, brows and burgundy polo. It replaces the photo.
   The colours are fixed because the figure looks the same by day and by night. */
const skin = '#f5d0b5', skinShade = '#dda586', blush = '#f0a08c', hair = '#1c2038', hairLight = '#3a4168', beard = '#2b2f4b'
const polo = '#8a2340', poloShade = '#651630', chino = '#e9d3ad', chinoShade = '#cbb086', shoe = '#eef1f8', shoeShade = '#c9d0e2', navy = '#1b2450'

const stroke = (d: string, color: string, width: number) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`

const eye = (x: number) =>
  `<path d="M${x - 16} 189q3-16 16-16t16 16q-6 9-16 9t-16-9z" fill="#fff"/><circle cx="${x}" cy="185.5" r="12" fill="#4a2c22"/><circle cx="${x}" cy="185.5" r="7" fill="${hair}"/><circle cx="${x + 4}" cy="181.5" r="3.6" fill="#fff"/><circle cx="${x - 4}" cy="190" r="1.8" fill="#fff"/>` +
  stroke(`M${x - 18} 188q4-15 18-15t18 15`, hair, 4.5)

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
  `<path d="M103 150q0-60 75-60t75 60v56q0 36-25 62q-23 24-50 24t-50-24q-25-26-25-62z" fill="${skin}"/>` +
  `<ellipse cx="130" cy="214" rx="15" ry="9" fill="${blush}" opacity="0.5"/><ellipse cx="226" cy="214" rx="15" ry="9" fill="${blush}" opacity="0.5"/>` +
  // beard, moustache and smile
  `<path d="M103 188q3 36 16 50q11 11 24 6q9-14 35-14t35 14q13 5 24-6q13-14 16-50v18q0 36-25 62q-23 24-50 24t-50-24q-25-26-25-62z" fill="${beard}"/>` +
  `<path d="M149 246q29-13 58 0q-3 25-29 25t-29-25z" fill="${skin}"/>` +
  `<path d="M155 246q23 6 46 0q-4 17-23 17t-23-17z" fill="#8c3b41"/><path d="M158 247.500q20 4 40 0q-2 6-6 7q-14 3-28 0q-4-1-6-7z" fill="#fff"/>` + stroke('M153 245q25 7 50 0', '#8c4a44', 2.4) +
  stroke('M171 211q7 6 14 0', skinShade, 4) +
  eye(145) + eye(211) +
  stroke('M125 162q18-12 37-4M231 162q-18-12-37-4', hair, 7) +
  `<path d="M102 190q-14-36-5-72q7-40 44-50q26-20 62-12q32 4 46 34q18 26 9 62q-1 22-5 38q-8-18-9-38q-5-18-20-30q-28 9-58 3q-22-4-32-2q-14 10-20 28q-10 14-12 39z" fill="${hair}"/>` +
  stroke('M124 102q14-24 44-24M142 112q20-22 58-18M206 74q26 6 34 30', hairLight, 5)

/** 320 wide and 634 high, from 56 46. The feet stand at 674. */
export const avatarBox = '56 46 320 634'
export const avatar = `<ellipse cx="178" cy="672" rx="104" ry="8" fill="#10142e" opacity="0.22"/>${restingArm}${legs}<g class="arm">${wavingArm}</g>${torso}${head}`
