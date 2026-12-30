/* =====================================================================
   ALL PICTURES, drawn as SVG code. No image files needed.
   To change a picture, edit its shapes here. Each entry: [width, height, shapes]
   ===================================================================== */
const INK = '#12263A', RED = '#D9381E', BLUE = '#1767C2', YEL = '#FFC42E', GRN = '#12855A', STEEL = '#9DB2C4', WOOD = '#E9A15B', SKY = '#BFE8F5', SEA = '#0B5E7A';
const O = 'stroke="' + INK + '" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"';
const R = (x, y, w, h, f, r) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r || 0}" fill="${f}" ${O}/>`;
const P = (d, f) => `<path d="${d}" fill="${f || 'none'}" ${O}/>`;
const K = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${O}/>`;
const dot = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const TX = (x, y, s, t, f) => `<text x="${x}" y="${y}" font-size="${s}" font-family="Arial,sans-serif" font-weight="900" text-anchor="middle" fill="${f || INK}">${t}</text>`;
const G = (x, y, s, body) => `<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`;
const CROSS = (x, y) => `<path d="M${x - 14} ${y - 14}l28 28M${x + 14} ${y - 14}l-28 28" stroke="${RED}" stroke-width="10" stroke-linecap="round"/>`;

/* A port worker. mood: smile | flat | sad. arms: down | up | front | run */
function person(x, y, shirt, arms, mood, hat) {
  const a = { down: 'M-20 56l-10 30M20 56l10 30', up: 'M-20 56l-18-28M20 56l18-28', front: 'M16 60l34 4M16 72l34 0', run: 'M-20 58l-24 10M20 58l22-16' }[arms];
  const legs = arms === 'run' ? 'M-6 100l-26 26M8 100l16 14 14 14' : 'M-9 100v34M9 100v34';
  const m = { smile: 'M-8 24q8 9 16 0', flat: 'M-7 27h14', sad: 'M-8 29q8-8 16 0' }[mood];
  return `<g transform="translate(${x} ${y})">${P(legs)}<rect x="-20" y="42" width="40" height="60" rx="12" fill="${shirt}" ${O}/>${P(a)}${K(0, 16, 24, '#F2BE8E')}${dot(-8, 14, 3.5, INK)}${dot(8, 14, 3.5, INK)}<path d="${m}" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>${hat === false ? P('M-24 12q0-24 24-24t24 24q-24-12-48 0z', '#4A2F1E') : P('M-28 6q4-26 28-26t28 26z', YEL)}</g>`;
}
const box = (x, y, s, f) => R(x, y, s, s * 0.8, f || WOOD, 4) + P(`M${x + s / 2} ${y}v${s * 0.3}`);
const drop = (x, y) => `<path d="M${x} ${y}q14 20 0 26q-14-6 0-26z" fill="#4DB5E8" stroke="${INK}" stroke-width="4"/>`;
const truck = (x, y, f, load) => (load ? R(x, y, 92, 42, load, 4) : '') + R(x, y + 42, 100, 12, STEEL, 3) + P(`M${x + 100} ${y + 54}v-40h26l18 22v18z`, f) + K(x + 24, y + 60, 12, '#fff') + K(x + 116, y + 60, 12, '#fff');

const ART = {
  /* ---- tools ---- */
  t_hammer: [160, 160, R(70, 50, 22, 100, WOOD, 8) + P('M30 18h74q26 2 30 30l-22 2q-4-8-12-8v14H30z', STEEL)],
  t_spanner: [160, 160, P('M62 66v66a18 18 0 0 0 36 0V66a36 36 0 0 0 16-54v30L80 56 46 42V12a36 36 0 0 0 16 54z', STEEL)],
  t_driver: [160, 160, P('M72 74h16v54l-8 20-8-20z', STEEL) + R(60, 10, 40, 66, RED, 14)],
  t_saw: [160, 160, P('M8 66l104-14v46l-10 8-10-8-10 8-10-8-10 8-10-8-10 8-10-8-10 6-14-8z', STEEL) + P('M108 42h32q14 0 12 14l-6 46q-2 12-14 12h-24z', BLUE) + R(121, 62, 12, 30, '#fff', 5)],
  t_tape: [160, 160, P('M24 108h-14v28h10v-12h60', '#fff') + R(30, 30, 104, 100, YEL, 24) + K(82, 78, 24, '#fff')],
  t_brush: [160, 160, R(70, 66, 20, 84, GRN, 9) + R(48, 48, 64, 22, STEEL, 4) + P('M50 48V14l12 8 9-10 9 10 9-10 9 10 12-8v34z', WOOD)],
  t_pliers: [160, 160, P('M70 66q-28 30-26 82h18q2-40 24-66z', RED) + P('M90 66q28 30 26 82H98q-2-40-24-66z', RED) + P('M80 82L56 52q0-26 18-40v34h12V12q18 14 18 40z', STEEL) + K(80, 66, 7, '#fff')],
  t_torch: [160, 160, R(60, 52, 40, 98, BLUE, 10) + P('M44 12h72l-14 42H58z', YEL) + K(80, 84, 8, '#fff')],
  /* ---- junk ---- */
  j_banana: [160, 160, P('M80 26q40 20 66 84-34 4-52-26 2 36-14 62-16-26-14-62-18 30-52 26 26-64 66-84z', YEL) + R(72, 12, 16, 22, '#7A5A22', 4)],
  j_paper: [160, 160, P('M34 54l28-30 40 6 30 34-6 46-38 28-42-8-24-38z', '#fff') + P('M62 24l10 34 54 6M72 58l-20 32 36 14 38-40M52 90l-6 40M88 104v34')],
  j_can: [160, 160, P('M46 32h68l-4 30 8 24-8 24 6 30H44l8-34-10-20 8-24z', RED) + `<ellipse cx="80" cy="32" rx="34" ry="11" fill="${STEEL}" ${O}/>` + P('M56 78l46 12')],
  j_apple: [160, 160, P('M48 40q32 14 64 0-22 40 0 84-32 14-64 0 22-44 0-84z', '#FFF3D6') + P('M40 42q40-26 80 0-40 22-80 0zM42 122q38 22 76 0-38-18-76 0z', RED) + P('M80 32q0-14 12-20') + dot(80, 82, 5, INK)],
  j_sock: [160, 160, P('M58 16h50v64l30 26q12 14-2 28-12 10-28 2L58 104z', '#8CC7F0') + P('M58 40h50') + dot(118, 118, 9, INK)],
  j_bottle: [160, 160, P('M66 34h28v18q22 10 20 34l-8 14 8 14v30H46v-30l8-14-8-14q-2-24 20-34z', '#A8E3D0') + R(64, 14, 32, 20, BLUE, 4)],
  j_bhammer: [160, 160, P('M66 92l8-6 8 8 12-8v62H66z', WOOD) + P('M58 62l8-10h22v20l-10-6-10 10z', WOOD) + `<g transform="rotate(-22 80 34)">${P('M30 14h74q26 2 30 30l-22 2q-4-8-12-8v14H30z', STEEL)}</g>`],
  j_btorch: [160, 160, R(60, 62, 40, 88, '#6B7F91', 10) + P('M44 12h72l-14 46-12-8-8 10-12-10-12 6z', '#E4ECF2') + P('M70 14l10 16-12 10 14 12') + CROSS(80, 106)],
  /* ---- workshop ---- */
  bin: [280, 320, P('M36 82h208l-22 220H58z', RED) + R(20, 52, 240, 34, RED, 10) + R(106, 24, 68, 28, RED, 8) + P('M96 118l8 150M140 118v150M184 118l-8 150')],
  dirt1: [200, 160, '<path d="M30 80q-8-40 36-44 20-30 58-14 44-4 48 34 26 30-8 54-20 34-60 20-40 20-58-10-24-10-16-40z" fill="#7B5B3A"/>' + dot(76, 72, 10, '#5E4329') + dot(120, 96, 14, '#5E4329')],
  dirt2: [200, 160, '<path d="M40 50q30-40 60-16 50-16 62 24 24 30-10 50-20 40-54 14-46 20-54-18-26-24-4-54z" fill="#4C5B4A"/>' + dot(96, 80, 14, '#36432F') + dot(136, 60, 8, '#36432F')],
  star: [80, 80, `<path d="M40 4l9 25 27 1-21 17 7 27-22-15-22 15 7-27L4 30l27-1z" fill="${YEL}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`],
  bgShop: [1920, 1080, `<rect width="1920" height="480" fill="#CFE6EC"/><path d="${Array.from({ length: 16 }, (_, i) => `M${i * 128} 0v480`).join('')}" stroke="#BAD8E0" stroke-width="6"/><rect y="480" width="1920" height="600" fill="#E6D9BE"/><path d="M0 480h1920" stroke="${INK}" stroke-width="8"/><path d="M0 700h1920M0 900h1920" stroke="#D6C6A5" stroke-width="5"/>`],
  bgPort: [1920, 1080, `<rect width="1920" height="1080" fill="${SKY}"/>${dot(1640, 190, 80, '#FFE08A')}<path d="M0 560q240-70 480-20t520-30 480 20 440-20v570H0z" fill="#9AD3C4"/><g fill="none" stroke="#3E7F96" stroke-width="16" stroke-linecap="round"><path d="M1290 760V330M1470 760V330M1210 330h640M1380 330V210M1380 210L1220 330M1380 210l430 120M1290 540h180M1290 540l180 220M1470 540l-180 220"/></g><rect y="750" width="1920" height="330" fill="${SEA}"/><path d="M0 810q60-26 120 0t120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0M-60 940q60-26 120 0t120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0" fill="none" stroke="#2C86A3" stroke-width="8"/>`],
  bgQuay: [1920, 1080, `<rect width="1920" height="1080" fill="${SKY}"/><rect y="640" width="1920" height="160" fill="${SEA}"/><path d="M0 690q60-22 120 0t120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0" fill="none" stroke="#2C86A3" stroke-width="7"/><rect y="784" width="1920" height="296" fill="#C9D2D8"/><rect y="784" width="1920" height="22" fill="${YEL}"/><path d="M0 784h1920M0 806h1920" stroke="${INK}" stroke-width="6"/>`],
  hull: [1360, 230, P('M20 14h1320l-84 200H150Q60 180 20 14z', '#B3301B') + `<path d="M37 60h1268l-20 40H52z" fill="#fff"/>` + P('M20 14h1320l-84 200H150Q60 180 20 14z')],
  bridge: [170, 330, R(20, 70, 130, 250, '#fff', 8) + R(6, 40, 158, 60, '#fff', 8) + R(22, 54, 34, 30, '#7CC4E4', 4) + R(68, 54, 34, 30, '#7CC4E4', 4) + R(114, 54, 34, 30, '#7CC4E4', 4) + P('M84 40V8') + K(52, 150, 13, '#7CC4E4') + K(118, 150, 13, '#7CC4E4') + K(52, 210, 13, '#7CC4E4') + K(118, 210, 13, '#7CC4E4')],
  /* ---- 8 wastes ---- */
  w_waiting: [240, 200, person(84, 38, BLUE, 'down', 'flat') + K(170, 86, 40, '#fff') + P('M170 60v26l18 12') + TX(130, 36, 30, 'z', INK) + TX(152, 26, 22, 'z', INK)],
  w_defects: [240, 200, R(56, 60, 128, 106, WOOD, 6) + P('M120 60l-16 34 24 18-20 26 12 28') + '<path d="M60 172q60-22 130 4 10 14-20 14H70q-26-2-10-18z" fill="#4DB5E8"/>' + CROSS(182, 48) + CROSS(56, 48)],
  w_inventory: [240, 200, [0, 1, 2, 3].map(i => box(18 + i * 52, 146, 50)).join('') + [0, 1, 2, 3].map(i => box(22 + i * 52, 104, 50, '#F0B777')).join('') + [0, 1, 2].map(i => box(44 + i * 52, 62, 50)).join('') + [0, 1].map(i => box(74 + i * 50, 20, 50, '#F0B777')).join('')],
  w_motion: [240, 200, person(130, 34, GRN, 'run', 'sad') + P('M20 74h48M8 104h52M22 134h44') + `<path d="M20 184h200" fill="none" stroke="${INK}" stroke-width="6" stroke-dasharray="4 16" stroke-linecap="round"/>` + drop(168, 28) + drop(92, 22)],
  w_transport: [240, 200, truck(44, 78, RED, '') + P('M36 60Q60 12 120 14t84 42') + P('M184 58l22 2 4-24') + P('M206 158q-24 26-86 26t-84-22') + P('M56 160l-22-2-2 22')],
  w_over: [240, 200, R(8, 60, 74, 100, STEEL, 8) + K(44, 92, 14, YEL) + R(80, 140, 156, 18, INK, 4) + box(88, 102, 46) + box(136, 102, 46) + box(184, 102, 46) + box(112, 64, 46, '#F0B777') + box(162, 64, 46, '#F0B777') + box(138, 26, 46) + K(110, 174, 9, '#fff') + K(206, 174, 9, '#fff')],
  w_extra: [240, 200, R(50, 50, 140, 120, WOOD, 6) + R(50, 72, 140, 16, RED) + R(50, 104, 140, 16, BLUE) + R(50, 136, 140, 16, GRN) + R(74, 50, 16, 120, YEL) + R(112, 50, 16, 120, RED) + R(150, 50, 16, 120, BLUE) + P('M120 50q-40-44-44-12 2 14 44 12 40-44 44-12-2 14-44 12z', RED)],
  w_talent: [240, 200, person(74, 44, RED, 'down', 'sad') + P('M150 84a36 36 0 1 1 40 0l-4 20h-32z', YEL) + R(154, 104, 32, 18, STEEL, 4) + R(144, 134, 56, 44, '#fff', 8) + P('M156 134v-10M188 134v-10') + dot(172, 156, 7, INK)],
  /* ---- good work ---- */
  ok_carry: [240, 200, person(86, 38, BLUE, 'front', 'smile') + box(136, 82, 60)],
  ok_truck: [240, 200, truck(44, 72, GRN, BLUE) + P('M14 164h212') + `<path d="M196 72h30M200 90h26" stroke="${INK}" stroke-width="0"/>`],
  ok_neat: [240, 200, R(48, 146, 144, 16, WOOD, 3) + box(64, 90, 56) + box(120, 90, 56) + P('M84 52l18 18 40-42') ],
  ok_team: [240, 200, person(74, 40, GRN, 'up', 'smile') + person(166, 40, YEL, 'up', 'smile')],
  /* ---- Mistake-Proof It: answers ---- */
  i_sign: [130, 130, P('M65 14l52 90H13z', YEL) + P('M65 46v26') + dot(65, 88, 5, INK)],
  i_mop: [130, 130, P('M92 10L58 78') + P('M34 76l46 10-8 34-54-10z', '#fff') + P('M44 82l-8 28M60 86l-6 28')],
  i_horn: [130, 130, P('M20 52l62-32v82L20 76z', RED) + P('M34 78l6 32h16l-8-28M98 44l16-10M100 62h20M98 82l16 10')],
  i_eye: [130, 130, P('M10 65q55-62 110 0-55 62-110 0z', '#fff') + K(65, 65, 20, BLUE) + dot(65, 65, 8, INK)],
  i_hole: [130, 130, P('M12 34h106q-4 78-53 78T12 34z', '#fff') + `<ellipse cx="65" cy="56" rx="20" ry="9" fill="${INK}"/>` + P('M65 62v26M55 80l10 10 10-10')],
  i_tap: [130, 130, P('M10 44h64q34 0 34 38H82q0-12-10-12H10z', STEEL) + R(36, 16, 40, 28, RED, 6) + drop(94, 92)],
  i_key: [130, 130, P('M22 20h60l26 22v66H22z', GRN) + R(42, 52, 12, 30, '#fff', 3) + R(76, 52, 12, 30, '#fff', 3)],
  i_paint: [130, 130, P('M14 30h70v34H14z', RED) + P('M84 46h26v28H62v16') + R(54, 88, 18, 34, WOOD, 6)],
  i_hook: [130, 130, K(32, 34, 16, YEL) + P('M48 34h50') + P('M66 34v14') + R(38, 48, 60, 66, BLUE, 14) + R(48, 78, 40, 24, '#8CC7F0', 6)],
  i_bigbag: [130, 130, P('M46 26q0-16 19-16t19 16') + R(14, 26, 102, 94, BLUE, 20) + R(32, 66, 66, 38, '#8CC7F0', 8)],
  i_sensor: [130, 130, R(12, 30, 26, 70, STEEL, 6) + R(92, 30, 26, 70, STEEL, 6) + `<path d="M40 65h50" stroke="${RED}" stroke-width="10" stroke-dasharray="10 8"/>` + dot(25, 65, 7, RED) + dot(105, 65, 7, RED)],
  i_slow: [130, 130, P('M18 84q0-44 42-44t42 44z', GRN) + K(110, 74, 13, GRN) + P('M34 84v18M84 84v18M42 60h36') + dot(113, 71, 3, INK)],
  i_lock: [130, 130, P('M40 58V40q0-24 25-24t25 24v18') + R(24, 56, 82, 62, YEL, 10) + K(65, 82, 8, INK) + P('M65 86v14')],
  i_bigdoor: [130, 130, K(65, 65, 52, STEEL) + K(65, 65, 34, '#7CC4E4') + P('M65 36v-16M65 94v16M36 65H20M94 65h16')],
  i_grey: [130, 130, R(12, 16, 106, 26, '#fff', 6) + R(12, 80, 106, 36, '#B9C4CD', 10) + P('M50 98h30') + CROSS(98, 30)],
  i_bigtext: [130, 130, R(8, 16, 114, 98, '#fff', 10) + TX(65, 90, 70, 'Aa')],
  i_rope: [130, 130, P('M65 8v52') + P('M52 14l26 10M52 30l26 10M52 46l26 10') + P('M65 60q30 6 26 32-6 26-32 22-20-6-16-24', 'none')],
  gear: [100, 100, P('M42 8h16l3 13 9 4 12-7 11 11-7 12 4 9 3 1v14l-3 1-4 9 7 12-11 11-12-7-9 4-3 9H42l-3-9-9-4-12 7L7 87l7-12-4-9-3-1V51l3-1 4-9-7-12 11-11 12 7 9-4z', '#fff') + K(50, 56, 14, SKY)]
};

/* Waste Hunter: one big picture for each child's place (444 x 194) */
const cbox = (x, y, f) => R(x, y, 96, 40, f, 3) + P(`M${x + 24} ${y + 10}v20M${x + 48} ${y + 10}v20M${x + 72} ${y + 10}v20`);
const ground = f => `<rect y="164" width="444" height="30" fill="${f}"/>` + P('M0 164h444');
Object.assign(ART, {
  i_list: [130, 130, R(20, 14, 90, 108, '#fff', 8) + R(44, 4, 42, 22, YEL, 6) + P('M34 50l7 7 12-14M66 50h30M34 78l7 7 12-14M66 78h30M34 104l7 7 12-14M66 104h30')],
  lane1: [444, 194, `<rect width="444" height="194" fill="${SKY}"/><rect y="148" width="444" height="46" fill="${SEA}"/>` + cbox(122, 84, BLUE) + cbox(222, 84, YEL) + cbox(222, 44, GRN) + R(326, 52, 46, 74, '#fff', 4) + R(334, 62, 30, 16, '#7CC4E4', 3) + P('M50 124h346l-34 52H96q-34-14-46-52z', RED) + '<path d="M0 180q28-12 56 0t56 0 56 0 56 0 56 0 56 0 56 0 56 0" fill="none" stroke="#BFE8F5" stroke-width="5"/>'],
  lane2: [444, 194, '<rect width="444" height="194" fill="#FFE9B0"/>' + ground('#C9D2D8') + cbox(20, 122, RED) + cbox(122, 122, BLUE) + cbox(224, 122, GRN) + cbox(326, 122, YEL) + cbox(70, 80, GRN) + cbox(172, 80, RED) + cbox(274, 80, BLUE) + cbox(172, 40, YEL)],
  lane3: [444, 194, '<rect width="444" height="194" fill="#D3EEDD"/>' + ground('#C9D2D8') + P('M40 76L222 14l182 62v88H40z', '#9DB2C4') + R(82, 88, 280, 76, '#fff', 3) + P('M82 126h280M175 88v76M268 88v76') + box(108, 94, 34) + box(204, 94, 34, '#F0B777') + box(298, 94, 34) + box(108, 134, 34, '#F0B777') + box(204, 134, 34) + box(298, 134, 34, '#F0B777')],
  lane4: [444, 194, '<rect width="444" height="194" fill="#FFD9CF"/>' + ground('#8796A3') + G(98, 48, 1.55, truck(0, 0, GRN, RED)) + R(28, 74, 22, 90, STEEL, 3) + '<path d="M50 84h64" stroke="#fff" stroke-width="0"/>' + P('M364 178h40M20 180h40')]
});

/* Big pictures for Mistake-Proof It: [problem, fixed] */
const door = (x, y, w, h, f) => R(x, y, w, h, f, 4);
const SCENES = {
  sink: [
    P('M170 200h360q-10 170-180 170T170 200z', '#fff') + '<path d="M176 206h348q-2 14-6 28H182z" fill="#4DB5E8"/><path d="M170 200q-40 10-36 90t-20 130h100q-20-60 0-120zM530 200q40 10 36 90t20 130H486q20-60 0-120z" fill="#4DB5E8"/>' + R(330, 60, 40, 76, STEEL, 8) + P('M330 70h-70v50h30V96h40z', STEEL) + '<path d="M266 124h18v80h-18z" fill="#4DB5E8"/>' + P('M90 412h520'),
    P('M170 200h360q-10 170-180 170T170 200z', '#fff') + `<path d="M188 262h324q-30 102-162 102T188 262z" fill="#4DB5E8"/><ellipse cx="420" cy="238" rx="34" ry="15" fill="${INK}"/>` + P('M170 200h360q-10 170-180 170T170 200z') + R(330, 60, 40, 76, STEEL, 8) + P('M330 70h-70v50h30V96h40z', STEEL) + '<path d="M266 124h18v140h-18z" fill="#4DB5E8"/>' + P('M90 412h520')],
  plug: [
    R(400, 90, 220, 240, '#fff', 20) + R(462, 160, 20, 56, INK, 4) + R(538, 160, 20, 56, INK, 4) + P('M70 150h160v120H70z', YEL) + P('M230 176h60M230 244h60M70 210H10') + P('M330 90l-24 60h34l-24 62M340 270l-10 34h26l-12 40', 'none') + `<path d="M330 90l-24 60h34l-24 62" fill="none" stroke="${RED}" stroke-width="12"/>` + CROSS(350, 50) + TX(150, 224, 40, '?!'),
    P('M400 90h160l60 50v190H400z', '#fff') + R(462, 160, 20, 56, INK, 4) + R(538, 160, 20, 56, INK, 4) + P('M130 120h110l50 40v120H130z', GRN) + P('M290 186h70M290 244h70M130 210H10') + P('M170 206l24 24 44-52')],
  bag: [
    door(430, 40, 200, 370, '#E9A15B') + P('M430 40l-90 40v370l90-40z', '#C9803C') + person(210, 190, RED, 'run', 'smile', false) + P('M30 330h70v90M30 330v90') + R(34, 250, 70, 80, BLUE, 16) + R(46, 288, 46, 28, '#8CC7F0', 6) + CROSS(70, 214) + P('M10 420h680'),
    door(380, 40, 200, 370, '#E9A15B') + K(410, 220, 13, YEL) + P('M410 230v14') + R(372, 244, 78, 88, BLUE, 16) + R(386, 286, 50, 30, '#8CC7F0', 6) + G(250, 190, 1.5, person(0, 0, RED, 'front', 'smile', false)) + P('M10 420h680')],
  lift: [
    R(150, 20, 400, 390, '#DDE6EC', 8) + R(190, 60, 320, 350, '#5C7488', 4) + G(350, 170, 1.7, person(0, 0, YEL, 'up', 'sad', false)) + R(190, 60, 118, 350, STEEL) + R(392, 60, 118, 350, STEEL) + P('M220 230h54M254 210l22 20-22 20M480 230h-54M446 210l-22 20 22 20') + P('M10 410h680'),
    R(150, 20, 400, 390, '#DDE6EC', 8) + R(190, 60, 320, 350, '#5C7488', 4) + G(350, 170, 1.7, person(0, 0, YEL, 'down', 'smile', false)) + R(190, 60, 40, 350, STEEL) + R(470, 60, 40, 350, STEEL) + `<path d="M232 380h236" stroke="${RED}" stroke-width="8" stroke-dasharray="14 10"/>` + dot(228, 380, 10, RED) + dot(472, 380, 10, RED) + P('M10 410h680')],
  washer: [
    R(200, 40, 280, 370, '#fff', 16) + R(224, 62, 120, 32, '#7CC4E4', 6) + K(440, 78, 14, YEL) + K(340, 240, 96, '#5C7488') + K(560, 250, 70, '#BFE8F5') + '<path d="M260 250h160q40 60 100 100 60 40 120 66H200q60-60 60-166z" fill="#4DB5E8"/>' + drop(480, 200) + drop(520, 330) + P('M10 416h680'),
    R(200, 40, 280, 370, '#fff', 16) + R(224, 62, 120, 32, '#7CC4E4', 6) + K(440, 78, 14, RED) + K(340, 240, 96, STEEL) + K(340, 240, 70, '#4DB5E8') + P('M296 226q22-22 44 0t44 0M296 262q22-22 44 0t44 0') + G(430, 190, 0.8, ART.i_lock[2]) + P('M10 416h680')],
  form: [
    R(210, 14, 280, 400, INK, 34) + R(228, 40, 244, 346, '#fff', 10) + R(250, 66, 200, 44, '#EAF6FA', 8) + TX(350, 98, 28, 'Ali') + R(250, 134, 200, 44, '#FFE3DE', 8) + TX(350, 168, 32, '?', RED) + R(250, 300, 200, 60, GRN, 12) + P('M325 330h50M360 316l16 14-16 14') + P('M520 160l130-50-40 130-34-46z', '#fff') + CROSS(590, 290),
    R(210, 14, 280, 400, INK, 34) + R(228, 40, 244, 346, '#fff', 10) + R(250, 66, 200, 44, '#EAF6FA', 8) + TX(350, 98, 28, 'Ali') + R(250, 134, 200, 44, '#FFE3DE', 8) + P('M350 230v-36M334 210l16-16 16 16') + R(250, 300, 200, 60, '#B9C4CD', 12) + G(322, 302, 0.42, ART.i_lock[2])],
  crane: [
    P('M60 412V30h560M60 100l70-70M470 30v66M400 96h140') + R(376, 110, 190, 84, RED, 4) + P('M400 96v14M540 96v14') + `<g transform="rotate(8 470 220)">${R(376, 200, 200, 18, STEEL, 3)}${P('M576 218v-66h40l30 34v32z', BLUE)}${K(410, 232, 20, '#fff')}${K(620, 232, 20, '#fff')}</g>` + P('M400 300v40M470 310v40M540 320v40') + P('M10 412h680') + CROSS(300, 200),
    P('M60 412V30h560M60 100l70-70M470 30v180M400 210h140') + R(376, 268, 190, 84, RED, 4) + R(376, 354, 200, 18, STEEL, 3) + P('M576 372v-66h40l30 34v32z', BLUE) + K(410, 388, 20, '#fff') + K(620, 388, 20, '#fff') + `<path d="M400 218v46M540 218v46" stroke="${RED}" stroke-width="8" stroke-dasharray="10 8"/>` + R(236, 150, 90, 130, INK, 14) + dot(281, 184, 24, RED) + dot(281, 244, 24, '#3B5166') + P('M10 412h680')]
};
Object.keys(SCENES).forEach(k => { ART['sc_' + k + '_bad'] = [700, 430, SCENES[k][0]]; ART['sc_' + k + '_good'] = [700, 430, SCENES[k][1]]; });
