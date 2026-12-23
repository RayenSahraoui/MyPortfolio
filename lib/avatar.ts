/* Rayen drawn head to toe in a near-future outfit, waving. It replaces the photo.
   The head keeps the measures of the photo (720 wide): eyes, brows, nose, beard and hairline sit where they do in real life.
   `id` keeps the gradients of two copies on one page apart. */
const stroke = (d: string, color: string, width: number, extra = '') =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`
const fill = (d: string, color: string, extra = '') => `<path d="${d}" fill="${color}" ${extra}/>`
const glow = '#5ff0f2'

/** A line of light: a wide faint stroke under a thin bright one. */
const light = (d: string, width = 7) => stroke(d, glow, width * 3.2, 'opacity="0.22"') + stroke(d, glow, width)

export const avatarBox = '-250 -40 1150 1920'

export function avatar(id: string): string {
  const u = (name: string) => `url(#${id}-${name})`
  const gradient = (name: string, stops: string[], way = 'x1="0" y1="0" x2="0" y2="1"') =>
    `<linearGradient id="${id}-${name}" ${way}>${stops.map((s, i) => `<stop offset="${i / (stops.length - 1)}" stop-color="${s}"/>`).join('')}</linearGradient>`
  const across = 'x1="0" y1="0" x2="1" y2="0"'

  const defs =
    '<defs>' +
    `<radialGradient id="${id}-face" cx="0.44" cy="0.4" r="0.66"><stop offset="0" stop-color="#fde3d1"/><stop offset="0.6" stop-color="#f3cbb2"/><stop offset="1" stop-color="#d7a084"/></radialGradient>` +
    gradient('skin', ['#f6d0b6', '#dba384'], across) + gradient('neck', ['#b57f63', '#e0ab8c']) +
    gradient('hair', ['#3b4058', '#171a29', '#10121d']) + gradient('beard', ['#3a3338', '#1d1a22']) +
    gradient('coat', ['#3a4796', '#232c66', '#161c45']) + gradient('sleeve', ['#4352a6', '#202960'], across) + gradient('trouser', ['#59648f', '#363f69'], across) +
    gradient('shoe', ['#ffffff', '#c3cde4']) + gradient('lens', ['#b9ffff', '#46c8ee'], across) +
    `<radialGradient id="${id}-pad"><stop offset="0" stop-color="${glow}" stop-opacity="0.75"/><stop offset="1" stop-color="${glow}" stop-opacity="0"/></radialGradient>` +
    `<filter id="${id}-soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="11"/></filter>` +
    `<filter id="${id}-fine" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="4.5"/></filter>` +
    `<clipPath id="${id}-cut"><path d="M200 170Q194 300 204 372Q212 446 250 494Q288 540 330 552Q362 560 394 552Q436 540 474 494Q512 446 520 372Q530 300 524 170Q440 60 362 60Q270 60 200 170Z"/></clipPath>` +
    '</defs>'

  /* ---- head ---- */
  const eye = (x: number, side: 1 | -1) =>
    fill(`M${x - 37} 248Q${x - 16} 230 ${x + 4 * side} 230Q${x + 22} 231 ${x + 37} 248Q${x + 14} 260 ${x} 260Q${x - 20} 259 ${x - 37} 248Z`, '#fbf4ef') +
    `<circle cx="${x}" cy="244" r="15.500" fill="#33201a"/><circle cx="${x}" cy="244" r="8" fill="#0d0a0c"/><path d="M${x - 9} 251a12 12 0 0 0 18 0" fill="none" stroke="#6d4532" stroke-width="3.500"/><circle cx="${x + 5}" cy="238" r="4" fill="#fff"/>` +
    stroke(`M${x - 39} 249Q${x - 18} 228 ${x + 4 * side} 228Q${x + 24} 229 ${x + 39} 249`, '#241a1c', 5.5) + stroke(`M${x - 32} 234Q${x - 4} 214 ${x + 32} 233`, '#c79479', 3.5, 'opacity="0.8"') + stroke(`M${x - 24} 263Q${x} 270 ${x + 26} 261`, '#c08c72', 3, 'opacity="0.6"')

  const head =
    fill('M198 262Q178 250 181 296Q186 372 208 380L220 300Z', u('skin')) + fill('M526 262Q552 250 549 300Q545 380 520 388L508 300Z', '#dba384') + stroke('M194 284Q190 318 203 350', '#b97e60', 5) + stroke('M536 284Q540 318 526 354', '#a86d50', 5) +
    fill('M200 170Q194 300 204 372Q212 446 250 494Q288 540 330 552Q362 560 394 552Q436 540 474 494Q512 446 520 372Q530 300 524 170Q440 60 362 60Q270 60 200 170Z', u('face')) +
    `<g clip-path="${u('cut')}">` +
    // soft shadows, then the short beard: a blurred edge under a full jaw
    `<g filter="${u('soft')}">${fill('M530 150V420L440 560Q490 420 486 300Q486 200 470 130Z', '#b87a5a', 'opacity="0.55"')}${fill('M322 236Q318 210 336 214Q330 280 322 318ZM400 236Q404 210 388 214Q394 280 402 318Z', '#b87a5a', 'opacity="0.6"')}` +
    `${fill('M190 290Q214 380 262 412Q290 424 288 378Q320 356 362 362Q404 356 436 378Q434 424 464 412Q512 380 536 290V580H190Z', '#4b3c3e', 'opacity="0.62"')}</g>` +
    `<g filter="${u('fine')}">` +
    fill('M188 262Q202 344 222 408Q246 452 288 456Q312 474 362 478Q412 474 436 456Q478 452 502 408Q522 344 538 262V600H188Z', u('beard')) +
    fill('M282 398Q296 374 334 366Q350 363 362 369Q374 363 390 366Q428 374 442 398Q448 436 438 474L420 470Q428 430 418 400Q392 384 362 385Q332 384 306 400Q296 430 304 470L286 474Q276 436 282 398Z', u('beard'), 'opacity="0.74"') +
    fill('M344 434h36l-6 50h-24z', u('beard'), 'opacity="0.7"') + '</g>' +
    // single hairs along the edge
    stroke('M226 392l10 26M238 410l12 24M254 424l12 20M272 434l12 18M498 392l-10 26M486 410l-12 24M470 424l-12 20M452 434l-12 18M210 340l8 28M514 340l-8 28M302 374l-10 16M322 366l-10 14M402 366l10 14M422 374l10 16', '#2b2429', 4, 'opacity="0.75"') +
    stroke('M300 500l10 26M330 508l6 26M362 512v26M394 508l-6 26M424 500l-10 26M268 474l14 24M456 474l-14 24', '#574a52', 4, 'opacity="0.6"') + '</g>' +
    // cheeks and forehead catch the light
    `<g filter="${u('soft')}"><ellipse cx="262" cy="322" rx="36" ry="24" fill="#f4a58d" opacity="0.4"/><ellipse cx="462" cy="322" rx="32" ry="24" fill="#e88f76" opacity="0.38"/><ellipse cx="330" cy="150" rx="82" ry="26" fill="#fff" opacity="0.35"/><path d="M352 210h16l4 92h-24z" fill="#fff" opacity="0.5"/></g>` +
    // nose
    stroke('M334 306Q314 330 326 342Q336 348 344 340M390 306Q410 330 398 342Q388 348 380 340', '#c98f73', 5) + stroke('M344 342Q362 354 380 342', '#b0745a', 5) + `<ellipse cx="358" cy="318" rx="13" ry="10" fill="#fff" opacity="0.45"/>` +
    // mouth
    fill('M300 398Q334 384 350 388Q362 393 374 388Q392 384 424 398Q392 404 362 404Q332 404 300 398Z', '#c57c70') + fill('M306 401Q362 410 418 401Q396 428 362 428Q328 428 306 401Z', '#dc988a') + stroke('M292 391Q318 404 362 405Q406 404 432 391', '#7c3f3a', 5) + stroke('M340 417Q360 421 382 416', '#f3bfb2', 5, 'opacity="0.8"') +
    eye(284, 1) + eye(440, -1) +
    // brows
    fill('M222 224Q240 203 268 199Q300 199 326 207L325 222Q294 216 266 215Q242 216 222 224Z', '#241d22') + fill('M502 225Q484 204 456 200Q424 200 398 208L399 223Q430 217 458 216Q482 217 502 225Z', '#241d22') +
    // hair: short sides, full top brushed up and to the side
    fill('M196 268Q182 210 188 156Q194 88 230 50Q256 4 326 -8Q404 -24 470 8Q532 32 546 96Q562 132 546 182Q542 232 530 270Q522 242 518 210Q514 168 500 142Q476 112 424 102Q372 92 330 104Q276 116 244 140Q222 164 214 206Q208 246 196 268Z', u('hair')) +
    stroke('M244 128Q262 70 336 44M282 114Q318 66 400 50M340 102Q386 62 456 64M400 98Q446 78 494 104M452 112Q492 112 512 150M222 160Q222 110 252 84', '#59607f', 7, 'opacity="0.75"') +
    stroke('M262 130Q286 84 360 58M312 108Q350 70 424 56M372 98Q420 70 480 82M430 104Q474 92 506 126M208 200Q204 150 226 116M530 200Q534 150 516 112', '#0a0b13', 6, 'opacity="0.7"') +
    // earpiece and its clear lens
    fill('M398 214H494Q508 214 506 230L498 268Q494 284 476 284H414Q400 284 397 268L390 228Q388 214 398 214Z', u('lens'), 'opacity="0.17"') + stroke('M398 214H494Q508 214 506 230L498 268Q494 284 476 284H414Q400 284 397 268L390 228Q388 214 398 214Z', glow, 4, 'opacity="0.9"') + stroke('M412 272h30M412 262h16', '#eaffff', 4) +
    fill('M504 220L548 252V274L502 242Z', '#2a3476') + `<rect x="526" y="246" width="32" height="92" rx="16" fill="#2a3476"/><rect x="526" y="246" width="14" height="92" rx="7" fill="#4b5ab0"/><circle cx="544" cy="292" r="8" fill="${glow}"/>`

  /* ---- body ---- */
  const legs =
    fill('M150 1240H560L548 2180H384L362 1500L336 2180H172Z', u('trouser')) + fill('M362 1420L384 2180H548L560 1240H500Q492 1400 362 1420Z', '#2a325a', 'opacity="0.45"') +
    stroke('M184 1690q72 34 154 0M388 1690q82 34 164 0M190 1740q70 26 146 0M390 1740q76 26 156 0', '#2a325a', 7) + light('M172 1330L186 2110', 6) + light('M548 1330L534 2110', 6) +
    fill('M168 2150H342V2290H70Q66 2220 130 2204Q168 2190 168 2150Z', u('shoe')) + fill('M378 2150H552Q552 2190 590 2204Q654 2220 650 2290H378Z', u('shoe')) +
    stroke('M170 2186h170M380 2186h170', '#8792b8', 8) + fill('M66 2284H344V2312H66ZM376 2284H654V2312H376Z', '#232c66') + light('M84 2298H330M390 2298H638', 7)

  const torso =
    fill('M250 590L362 730L474 590L520 700L362 860L204 700Z', '#8a2340') + fill('M246 590L340 716L286 792L200 660ZM478 590L384 716L438 792L524 660Z', '#a83252') + fill('M300 654L362 730L424 654L396 640H328Z', '#e0ab8c') +
    fill('M214 606Q96 636 40 700Q30 790 92 900L120 1300Q240 1336 356 1330L362 860L196 676Z', u('coat')) + fill('M510 606Q628 636 684 700Q694 790 632 900L604 1300Q484 1336 368 1330L362 860L528 676Z', u('coat')) +
    fill('M684 700Q694 790 632 900L604 1300Q560 1316 500 1324Q570 1100 560 860Q600 760 600 648Q650 668 684 700Z', '#0e1333', 'opacity="0.45"') +
    // collar, seams, light
    fill('M222 560Q196 600 190 676L350 868L362 820L262 660Q236 620 236 566Z', '#4a59b4') + fill('M502 560Q528 600 534 676L374 868L362 820L462 660Q488 620 488 566Z', '#35418c') +
    stroke('M362 860V1328', '#0e1333', 8) + stroke('M112 1120Q230 1150 350 1146M612 1120Q494 1150 374 1146', '#0e1333', 6, 'opacity="0.7"') +
    light('M130 716L232 846L236 1090L186 1140', 7) + light('M594 716L492 846L488 1090L538 1140', 7) +
    stroke('M128 1262Q240 1294 350 1290M596 1262Q484 1294 374 1290', '#4a59b4', 9)

  const sleeveEnd = (x: number, y: number, turn: number) => `<g transform="translate(${x} ${y}) rotate(${turn})"><rect x="-58" y="-22" width="116" height="44" rx="20" fill="#141a40"/>${light('M-42 0H42', 7)}</g>`

  /** The hand that holds the panel of light. */
  const panelArm =
    stroke('M96 742Q24 860 6 1010', '#2b3678', 124) + stroke('M6 1010L-112 1088', '#33408c', 108) + stroke('M60 770Q4 880 -14 990', '#5464bd', 12, 'opacity="0.6"') + sleeveEnd(-128, 1096, 57) +
    fill('M-140 1064Q-190 1078 -240 1066Q-262 1062 -258 1080Q-240 1104 -196 1112Q-166 1140 -122 1130Z', u('skin')) + stroke('M-172 1078Q-188 1056 -212 1050', '#efc3a6', 24) +
    `<g class="holo"><path d="M-300 740L-54 716L-40 984L-286 1008Z" fill="#1a4f8f" opacity="0.62"/>` + stroke('M-300 740L-54 716L-40 984L-286 1008Z', glow, 7) +
    fill('M-262 960l-2-46l30-3l2 46zM-214 955l-4-92l30-3l4 92zM-166 951l-3-66l30-3l3 66zM-118 946l-6-128l30-3l6 128z', '#eaffff', 'opacity="0.9"') + stroke('M-262 862L-206 812L-156 834L-90 760', '#ffd166', 9) + `<circle cx="-90" cy="760" r="13" fill="#ffd166"/></g>` +
    fill('M-230 1052L-286 1008L-40 984L-140 1050Z', glow, 'opacity="0.13"')

  const digit = (d: string, width: number) => stroke(d, '#c98f70', width + 7) + stroke(d, '#f3c9ae', width)
  /** The raised arm turns around the elbow side of the shoulder. */
  const wavingArm =
    stroke('M622 742Q704 850 748 930', '#1d2558', 126) + `<circle cx="750" cy="934" r="62" fill="#1d2558"/>` + stroke('M754 930L816 690', u('sleeve'), 108) + stroke('M716 900L772 690', '#6675cc', 11, 'opacity="0.6"') + light('M790 900L842 706', 6) +
    digit('M796 560L752 446', 32) + digit('M828 540L812 402', 34) + digit('M860 542L876 408', 33) + digit('M888 560L934 446', 29) + digit('M794 612Q752 588 724 552', 34) +
    fill('M776 560Q776 536 800 534H884Q908 538 906 568L890 640Q884 668 852 668H822Q796 666 788 636Z', '#f3c9ae') + stroke('M800 588Q812 634 838 640M812 566Q850 584 892 566', '#d39d7f', 6) + sleeveEnd(832, 672, 15)

  // The body is drawn a little smaller than the head, so the face stays readable at small sizes.
  return defs +
    `<g transform="translate(43.4 36) scale(0.88)"><ellipse cx="362" cy="2016" rx="420" ry="44" fill="${u('pad')}"/>${panelArm}<g transform="translate(0 272.800) scale(1 0.78)">${legs}</g></g>` +
    fill('M228 430H496V690H228Z', u('neck')) + `<g transform="translate(43.4 36) scale(0.88)"><g class="arm">${wavingArm}</g>${torso}</g>` + head
}
