import type { Art } from '@/content/types'

/* The panorama is drawn with a few helpers so that one set of colours
   (see app/globals.css) repaints it for day and night. */
const c = (name: string) => `var(--${name})`
const rect = (x: number, y: number, w: number, h: number, fill: string) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c(fill)}"/>`
const path = (d: string, fill: string, extra = '') => `<path d="${d}" fill="${c(fill)}" ${extra}/>`
const line = (d: string, stroke: string, width: number, extra = '') =>
  `<path d="${d}" fill="none" stroke="${c(stroke)}" stroke-width="${width}" stroke-linecap="round" ${extra}/>`

type House = { x: number; y: number; w: number; h: number; door?: boolean; windows?: 0 | 1 | 2; dome?: boolean }

function house({ x, y, w, h, door, windows = 2, dome }: House): string {
  const shade = x + w * 0.72
  const opening = (at: number) => rect(x + w * at, y + 14, 13, 17, 'blue') + rect(x + w * at - 3, y + 31, 19, 3, 'blueDeep')
  return (
    rect(x, y, w, h, 'wall') + rect(shade, y, w * 0.28, h, 'wallShade') + rect(x - 3, y - 5, w + 6, 7, 'wallTop') +
    (door ? path(`M${x + w * 0.2} ${y + h}v-24a9 9 0 0 1 18 0v24z`, 'blue') + `<circle cx="${x + w * 0.2 + 9}" cy="${y + h - 16}" r="2" fill="${c('gold')}"/>` : '') +
    (windows > 0 ? opening(0.18) : '') + (windows > 1 ? opening(0.46) : '') +
    (dome
      ? path(`M${x + 8} ${y - 5}a${w * 0.32} ${w * 0.32} 0 0 1 ${w * 0.64} 0z`, 'wall') +
        path(`M${x + 8 + w * 0.42} ${y - 3 - w * 0.3}Q${x + 8 + w * 0.66} ${y - w * 0.2} ${x + 8 + w * 0.64} ${y - 5}H${x + 8 + w * 0.44}Z`, 'wallShade')
      : '')
  )
}

function parisBlock(x: number, y: number, w: number, h: number, columns: number): string {
  let out =
    rect(x, y, w, h, 'stone') + rect(x + w - 14, y, 14, h, 'stoneShade') +
    path(`M${x - 3} ${y}L${x + 9} ${y - 36}H${x + w - 9}L${x + w + 3} ${y}Z`, 'zinc') +
    path(`M${x + w - 22} ${y - 36}H${x + w - 9}L${x + w + 3} ${y}H${x + w - 14}Z`, 'zincShade') + rect(x - 3, y - 2, w + 6, 5, 'wallTop')
  const gap = (w - 16) / columns
  for (let i = 0; i < columns; i++) {
    const at = x + 8 + i * gap + gap / 2 - 6
    out += path(`M${at} ${y - 8}v-14a6 6 0 0 1 12 0v14z`, 'lit')
    for (let row = 0; row * 32 < h - 34; row++)
      out += rect(at, y + 12 + row * 32, 12, 20, (i + row) % 3 ? 'pane' : 'lit') + rect(at - 3, y + 31 + row * 32, 18, 3, 'iron')
  }
  return out + rect(x + 16, y - 52, 14, 18, 'brick') + rect(x + 18, y - 57, 4, 6, 'brickShade') + rect(x + 25, y - 57, 4, 6, 'brickShade')
}

const palm = (x: number, y: number, s: number) =>
  `<g transform="translate(${x} ${y}) scale(${s})">` + line('M0 0Q8 -44 2 -88', 'trunk', 8) +
  ['M2 -88Q-24 -112 -50 -84', 'M2 -88Q-14 -122 -40 -120', 'M2 -88Q10 -126 34 -124', 'M2 -88Q32 -110 54 -80', 'M2 -88Q-20 -92 -34 -62', 'M2 -88Q26 -90 38 -58']
    .map((d, i) => line(d, i % 2 ? 'leaf' : 'leafLight', 9)).join('') + '</g>'

const bush = (x: number, y: number, r: number) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${c('leaf')}"/><circle cx="${x - 6}" cy="${y - 8}" r="${r * 0.62}" fill="${c('flower')}"/><circle cx="${x + 9}" cy="${y - 3}" r="${r * 0.4}" fill="${c('flowerLight')}"/>`

const boat = (x: number, y: number, s: number) =>
  `<g transform="translate(${x} ${y}) scale(${s})">` + path('M-32 0h64l-12 18h-42z', 'wallTop') + path('M-4 -2V-54L28 -8Z', 'wall') +
  path('M-8 -2V-44L-30 -8Z', 'peach') + path('M-32 0h64l-4 6h-56z', 'coral') + '</g>'

function backdrop(sunX: number): string {
  return (
    `<circle cx="${sunX}" cy="196" r="74" fill="${c('sun')}"/>` +
    path('M-1200 262V230Q-900 170 -600 214T-160 204Q0 150 330 215T640 268Z', 'hillFar') +
    path('M900 262Q1080 190 1240 226T1500 206Q1700 180 2600 226V262Z', 'hillParis') +
    rect(-1200, 262, 3800, 208, 'sea') + rect(-1200, 356, 3800, 114, 'seaDeep') +
    [[600, 282, 190], [660, 296, 80], [560, 330, 120], [800, 320, 130], [690, 346, 150], [860, 288, 60]]
      .map(([x, y, w]) => line(`M${x} ${y}h${w}`, 'glint', 3)).join('') +
    boat(842, 300, 1) + boat(640, 318, 0.6)
  )
}

function tunis(): string {
  const minaret =
    rect(168, 120, 42, 150, 'wall') + rect(196, 120, 14, 150, 'wallShade') + rect(162, 114, 54, 9, 'wallTop') +
    rect(177, 86, 24, 30, 'wall') + rect(193, 86, 8, 30, 'wallShade') + path('M173 86L189 62L205 86Z', 'leafLight') +
    path('M181 150v-12a8 8 0 0 1 14 0v12z', 'blue') + rect(168, 170, 42, 5, 'sand')
  const houses: House[] = [
    { x: 20, y: 232, w: 82, h: 90, dome: true }, { x: 104, y: 214, w: 72, h: 90 }, { x: 214, y: 226, w: 86, h: 84, dome: true }, { x: 296, y: 246, w: 70, h: 80 },
    { x: 0, y: 300, w: 76, h: 90, door: true }, { x: 74, y: 288, w: 88, h: 100, door: true, dome: true }, { x: 160, y: 280, w: 74, h: 104 },
    { x: 232, y: 290, w: 92, h: 100, door: true, dome: true }, { x: 322, y: 306, w: 78, h: 88, door: true }, { x: 398, y: 330, w: 84, h: 70, door: true, dome: true },
    { x: 478, y: 362, w: 52, h: 46, windows: 1 },
  ]
  return (
    path('M-1200 330Q-700 262 -300 300Q-100 310 0 286Q200 232 400 282T560 350Q590 400 560 470H-1200Z', 'sand') +
    path('M-1200 380Q-600 320 0 336Q220 290 420 340T556 400L560 470H-1200Z', 'sandDeep') +
    palm(-70, 372, 1.1) + palm(-150, 392, 0.85) + palm(-330, 384, 1) + minaret + houses.map(house).join('') +
    bush(66, 392, 30) + bush(150, 388, 24) + bush(314, 396, 28) + bush(394, 402, 22) + bush(-230, 402, 26)
  )
}

function paris(): string {
  const tower =
    path('M1166 300L1190 206L1200 92L1204 60L1208 92L1218 206L1242 300H1226Q1204 262 1182 300Z', 'tower') +
    path('M1204 60V240L1226 300H1242L1218 206L1208 92Z', 'towerShade') + rect(1184, 206, 40, 8, 'towerShade') + rect(1194, 140, 20, 6, 'towerShade')
  const blocks: [number, number, number, number, number][] = [
    [968, 276, 86, 130, 4], [1056, 252, 96, 150, 4], [1262, 246, 92, 150, 4], [1356, 264, 100, 140, 4], [1458, 250, 96, 150, 4], [1556, 272, 110, 130, 5], [1668, 256, 96, 150, 4], [1150, 290, 108, 120, 5],
  ]
  return tower + path('M906 470Q900 392 950 376H2600V470Z', 'quay') + blocks.map((b) => parisBlock(...b)).join('')
}

const viaduct = () =>
  rect(548, 408, 372, 18, 'bridge') + [0, 1, 2, 3, 4, 5, 6].map((i) => path(`M${552 + i * 52} 426h52v32h-8a18 22 0 0 0 -36 0h-8z`, 'bridge')).join('')

const tram = () =>
  `<g class="tram"><rect x="-52" y="392" width="104" height="30" rx="8" fill="${c('coral')}"/><rect x="-52" y="410" width="104" height="5" fill="${c('wallTop')}"/>` +
  [-44, -22, 0, 22].map((x) => `<rect x="${x}" y="397" width="18" height="11" rx="2" fill="${c('tramGlass')}"/>`).join('') +
  `<circle cx="-30" cy="423" r="5" fill="${c('rail')}"/><circle cx="30" cy="423" r="5" fill="${c('rail')}"/></g>`

/** x position of each of the seven stops, in drawing units. */
export const stopX = [76, 228, 380, 532, 965, 1155, 1345]

export const panorama = (withLine: boolean, sunX = 720): string =>
  backdrop(sunX) + tunis() + paris() + viaduct() + rect(-1200, 426, 1760, 60, 'ground') + rect(900, 426, 1700, 60, 'ground') +
  (withLine
    ? line('M20 428H1345', 'rail', 6) + line('M1367 428H1440', 'gold', 6, 'stroke-dasharray="1 14"') +
      stopX.map((x, i) => `<circle cx="${x}" cy="428" r="9" fill="${c(i === 6 ? 'gold' : 'wallTop')}" stroke="${c('rail')}" stroke-width="5"/>`).join('') + tram()
    : '')

const sheet = (x: number, y: number, w: number, h: number, rows: number, mark = -1) =>
  path(`M${x} ${y}h${w - 26}l26 26v${h - 26}h-${w}z`, 'wallTop') + path(`M${x + w - 26} ${y}v26h26z`, 'wallShade') +
  Array.from({ length: rows }, (_, i) => {
    const at = y + 48 + i * 24
    return line(`M${x + 20} ${at}h${w * 0.42}`, i === mark ? 'coral' : 'wallShade', 7) + line(`M${x + w - 50} ${at}h28`, i === mark ? 'coral' : 'wallShade', 7)
  }).join('')

/** Illustrations of the projects, 480 by 300. */
export const art: Record<Art, string> = {
  invoice:
    rect(0, 0, 480, 300, 'peach') + rect(0, 232, 480, 68, 'coral') + sheet(52, 44, 150, 200, 6, 3) + sheet(278, 44, 150, 200, 6, 3) +
    line('M202 164H278', 'rail', 6) + `<circle cx="240" cy="164" r="24" fill="${c('gold')}" stroke="${c('rail')}" stroke-width="5"/>` + line('M230 165l7 8l14 -17', 'rail', 5),
  market:
    rect(0, 0, 480, 300, 'skyHigh') + `<circle cx="390" cy="74" r="34" fill="${c('sun')}"/>` + rect(0, 236, 480, 64, 'sea') +
    [[40, 176, 60], [92, 150, 86], [144, 166, 70], [196, 122, 114], [248, 136, 100], [300, 92, 144], [352, 108, 128], [404, 70, 166]]
      .map(([x, y, h], i) => line(`M${x! + 17} ${y! - 18}v18`, 'rail', 4) + rect(x!, y!, 34, h!, 'wall') + rect(x! + 24, y!, 10, h!, 'wallShade') + rect(x! + 6, y! + 14, 12, 16, i % 3 ? 'blue' : 'coral')).join('') +
    line('M20 262h120M190 280h160M330 256h110', 'glint', 4),
  contracts:
    rect(0, 0, 480, 300, 'lilac') + rect(0, 244, 480, 56, 'tower') +
    ([['coral', 40, 4], ['blue', 186, 6], ['gold', 332, 3]] as const).map(([color, x, n]) =>
      Array.from({ length: n }, (_, i) => rect(x + (i % 2) * 6, 244 - (i + 1) * 30, 108, 26, 'wallTop') + rect(x + (i % 2) * 6, 244 - (i + 1) * 30, 26, 26, color) + line(`M${x + 44 + (i % 2) * 6} ${257 - (i + 1) * 30}h44`, 'wallShade', 5)).join('')).join(''),
  medicine:
    rect(0, 0, 480, 300, 'seaLight') + rect(40, 40, 400, 220, 'wall') + rect(40, 144, 400, 10, 'sand') + rect(40, 250, 400, 10, 'sand') +
    ([[66, 'coral'], [128, 'blue'], [190, 'gold'], [376, 'blue']] as const).map(([x, color]) => rect(x, 84, 40, 60, color) + rect(x + 8, 72, 24, 14, 'wallShade') + rect(x, 104, 40, 20, 'wallTop')).join('') +
    `<rect x="254" y="72" width="40" height="72" fill="none" stroke="${c('rail')}" stroke-width="4" stroke-dasharray="8 7"/>` +
    ([[66, 'gold'], [128, 'flower'], [254, 'coral'], [316, 'gold'], [376, 'flower']] as const).map(([x, color]) => rect(x, 190, 40, 60, color) + rect(x + 8, 178, 24, 14, 'wallShade') + rect(x, 210, 40, 20, 'wallTop')).join('') +
    line('M274 172V152M265 161l9 -10l9 10', 'rail', 5),
  // The columns of the stock exchange are also the bars of a chart.
  listed:
    rect(0, 0, 480, 300, 'peach') + `<circle cx="396" cy="66" r="32" fill="${c('sun')}"/>` + rect(0, 250, 480, 50, 'sand') +
    path('M88 106L240 34L392 106Z', 'wall') + path('M240 34L392 106H240Z', 'wallShade') + rect(80, 104, 320, 18, 'wallTop') + rect(104, 122, 272, 110, 'wallShade') +
    ([['coral', 62], ['blue', 88], ['gold', 46], ['leafLight', 98], ['flower', 74]] as const).map(([color, h], i) => rect(114 + i * 54, 122, 36, 110, 'wallTop') + rect(114 + i * 54, 232 - h, 36, h, color)).join('') +
    rect(92, 232, 296, 12, 'wallTop') + rect(72, 244, 336, 12, 'wall') +
    `<circle cx="240" cy="80" r="15" fill="${c('leafLight')}"/>` + line('M234 87Q236 75 247 73', 'wallTop', 3.5),
  floor:
    rect(0, 0, 480, 300, 'tower') + rect(0, 244, 480, 56, 'sandDeep') + rect(0, 240, 480, 10, 'sand') +
    [28, 172, 316].map((x) => rect(x + 60, 176, 16, 54, 'rail') + rect(x + 38, 230, 60, 10, 'rail') + `<rect x="${x}" y="58" width="136" height="122" rx="10" fill="${c('rail')}"/>` + rect(x + 8, 66, 120, 106, 'wall')).join('') +
    [[50, 126, 30], [72, 112, 34], [94, 118, 24], [116, 94, 32], [138, 80, 34]].map(([x, y, h], i) => line(`M${x! + 6} ${y! - 9}v${h! + 18}`, 'iron', 3) + rect(x!, y!, 12, h!, i === 2 ? 'coral' : 'leafLight')).join('') +
    line('M192 150L214 128L236 138L262 100L290 84', 'blue', 6) + line('M192 156h98', 'wallShade', 4) +
    `<circle cx="384" cy="119" r="34" fill="${c('gold')}"/>` + path('M384 119V85A34 34 0 0 1 413 136Z', 'coral') + path('M384 119L413 136A34 34 0 0 1 367 148Z', 'blue') +
    rect(196, 252, 88, 12, 'wallTop') + rect(300, 250, 16, 18, 'coral') + line('M317 255q9 4 0 8', 'coral', 3),
  // Containers leave the quay by ship.
  delivery:
    rect(0, 0, 480, 300, 'skyHigh') + `<circle cx="72" cy="70" r="30" fill="${c('sun')}"/>` + rect(0, 218, 480, 82, 'sea') + rect(0, 258, 480, 42, 'seaDeep') +
    path('M118 206H424L398 256H146Z', 'rail') + path('M126 222H416L412 230H130Z', 'coral') + rect(366, 138, 42, 68, 'wallTop') + rect(396, 138, 12, 68, 'wallShade') + rect(372, 150, 12, 12, 'blue') + rect(372, 170, 12, 12, 'blue') + rect(376, 116, 16, 22, 'coral') +
    ([[142, 178, 'coral'], [196, 178, 'blue'], [250, 178, 'gold'], [304, 178, 'flower'], [142, 148, 'gold'], [196, 148, 'leafLight'], [304, 148, 'blue'], [142, 118, 'blue']] as const)
      .map(([x, y, color]) => rect(x, y, 50, 28, color) + [12, 25, 38].map((d) => line(`M${x + d} ${y + 6}v16`, 'rail', 2)).join('')).join('') +
    rect(44, 44, 12, 214, 'brick') + rect(44, 36, 270, 12, 'brick') + line('M50 100L112 48', 'brick', 7) + line('M275 48v36', 'rail', 3) + rect(250, 84, 50, 28, 'coral') + [12, 25, 38].map((d) => line(`M${250 + d} 90v16`, 'rail', 2)).join('') +
    rect(0, 250, 104, 50, 'stoneShade') + line('M150 276h90M280 284h130', 'glint', 4),
  // Each year, a few policyholders fewer: the piles of coins go down under the umbrella.
  annuity:
    rect(0, 0, 480, 300, 'sky3') + rect(0, 246, 480, 54, 'hillParis') +
    path('M60 132A180 104 0 0 1 420 132Q390 112 360 132Q330 112 300 132Q270 112 240 132Q210 112 180 132Q150 112 120 132Q90 112 60 132Z', 'coral') +
    path('M180 132Q184 62 240 28Q296 62 300 132Q270 112 240 132Q210 112 180 132Z', 'gold') + line('M240 28v-10', 'rail', 6) + line('M240 130V262q0 16 -15 16t-15 -14', 'rail', 7) +
    [6, 5, 4, 0, 3, 2, 1].map((n, i) => Array.from({ length: n }, (_, k) => `<rect x="${72 + i * 50}" y="${234 - k * 14}" width="38" height="12" rx="6" fill="${c('lit')}"/>` + line(`M${82 + i * 50} ${240 - k * 14}h18`, 'sandDeep', 2)).join('')).join(''),
}
