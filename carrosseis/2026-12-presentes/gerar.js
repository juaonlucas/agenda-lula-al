// Gera os 7 slides (1080x1350). Uso: node gerar.js  (fontes em ./fontes, todas livres/OFL: Big Shoulders, Anybody e Sora)
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const C = { verm:'#e0161d', vermE:'#8f0710', azul:'#1565e0', azulE:'#0a2f86', verde:'#17a63a', verdeE:'#07602a', ouro:'#ffcf1a', ouroE:'#e07a00',
  creme:'#fff3da', cremeE:'#e3a76a', roxo:'#5b1fa8', roxoE:'#2b0a5e', rosa:'#ff4fa3', rosaE:'#b80f6b', ciano:'#63dcf5', cianoE:'#1583c4', tinta:'#2a0a2e', marrom:'#a3562a', marromE:'#5a2410' };
const TIT = 'Titulo'; // Big Shoulders Display Black
const FACES = [['Titulo', 'titulo', 900], ['G50', 'gorda50', 900], ['G75', 'gorda75', 900], ['G125', 'gorda125', 900], ['Sora', 'texto300', 300], ['Sora', 'texto600', 600], ['Sora', 'texto800', 800]]
  .map(([n, f, w]) => `@font-face{font-family:${n};font-weight:${w};src:url(data:font/ttf;base64,${fs.readFileSync(path.join(__dirname, 'fontes', f + '.ttf')).toString('base64')})}`).join('');
// linha de título: g() troca para a fonte encorpada dentro da mesma linha
const L = (y, tam, cor, t, f = TIT) => `<text class="t" x="80" y="${y}" font-family="${f}" font-weight="900" font-size="${tam}" fill="${cor}"${f === TIT ? '' : ` letter-spacing="${{ G125: '-.058em', G75: '-.004em', G50: '.008em' }[f]}"`}>${t}</text>`;
const seta = () => `<g transform="translate(934 1282)" fill="none" stroke="#fff" stroke-width="3.5"><rect x="-66" y="-29" width="132" height="58" rx="29"/><path d="M-26 0H25M10 -14L25 0L10 14" stroke-linejoin="round"/></g>`;
let id = 0;
// ilustrações geradas no Canva, já recortadas: centro x, base y, largura
const IMG = (n, cx, base, w) => { const f = fs.readFileSync(path.join(__dirname, 'ilustracoes', n + '.png')), h = w * f.readUInt32BE(20) / f.readUInt32BE(16); return `<image href="data:image/png;base64,${f.toString('base64')}" x="${cx - w / 2}" y="${base - h}" width="${w}" height="${h}"/>`; };
// S: forma chapada + sombra granulada (ang = direção para onde a sombra cresce) + luz granulada opcional
function S(el, base, dark, ang = 45, luz = null, forca = 1, ini = .25) {
  const g = 'g' + (++id), r = ang * Math.PI / 180, x = Math.cos(r) / 2, y = Math.sin(r) / 2;
  const lg = (n, c, s, i, f) => `<linearGradient id="${n}" x1="${.5 - s*x}" y1="${.5 - s*y}" x2="${.5 + s*x}" y2="${.5 + s*y}"><stop offset="${i}" stop-color="${c}" stop-opacity="0"/><stop offset="1" stop-color="${c}" stop-opacity="${f}"/></linearGradient>`;
  let o = `<${el} fill="${base}"/><defs>${lg(g, dark, 1, ini, forca)}${luz ? lg(g + 'l', luz, -1, .5, .75) : ''}</defs><${el} fill="url(#${g})" filter="url(#grao)"/>`;
  if (luz) o += `<${el} fill="url(#${g}l)" filter="url(#grao)"/>`;
  return o;
}
const R = (x, y, w, h, r = 0) => `rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"`;
const E = (x, y, a, b = a) => `ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}"`;
const P = d => `path d="${d}"`;
const G = (x, y, s, rot, c) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${c}</g>`;
const T = (x, y, s, c, t, f = TIT, extra = '') => `<text x="${x}" y="${y}" font-family="${f}" font-weight="900" font-size="${s}" fill="${c}" text-anchor="middle" ${extra}>${t}</text>`;
const chao = (x, y, a, b, c) => { const g = 'c' + (++id); return `<defs><radialGradient id="${g}"><stop offset=".2" stop-color="${c}" stop-opacity=".95"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient></defs><ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="url(#${g})" filter="url(#grao)"/>`; };

const laco = (c = C.ouro, e = C.ouroE) =>
  S(P('M-10 0C-60 60 -110 110 -150 120L-128 78L-172 70C-120 50 -60 20 -10 -10Z'), c, e, 160) + S(P('M10 0C60 60 110 110 150 120L128 78L172 70C120 50 60 20 10 -10Z'), c, e, 20) +
  S(P('M0 0C-60 -110 -190 -130 -200 -50C-206 20 -90 40 0 0Z'), c, e, 20, '#fff3a0') + S(P('M0 0C60 -110 190 -130 200 -50C206 20 90 40 0 0Z'), c, e, 160, '#fff3a0') +
  S(P('M-20 -8C-80 -70 -150 -80 -155 -45C-155 -10 -80 8 -20 -8Z'), e, C.vermE, 0) + S(P('M20 -8C80 -70 150 -80 155 -45C155 -10 80 8 20 -8Z'), e, C.vermE, 180) + S(R(-34, -36, 68, 66, 22), c, e, 70, '#fff3a0');

const coqueiro = () => S(P('M-18 300C-30 180 -10 80 20 0L46 6C22 90 14 190 26 300Z'), C.marrom, C.marromE, 0) +
  [[-160,1],[-115,1],[-60,1],[-15,1],[25,1],[-200,1]].map(([a, s]) => G(32, 0, s, a, S(P('M0 0C50 -60 150 -60 215 10C190 0 175 6 165 18C150 2 135 4 122 18C108 2 92 4 80 16C60 4 30 6 0 0Z'), C.verde, C.verdeE, 60, '#8fe04a'))).join('') +
  S(E(22, 18, 20), C.marrom, C.marromE, 45) + S(E(52, 22, 18), C.marrom, C.marromE, 45);

const sol = (r = 90) => Array.from({ length: 12 }, (_, i) => G(0, 0, 1, i * 30, `<path d="M-15 ${-r - 16}L0 ${-r - 58}L15 ${-r - 16}Z" fill="${C.ouro}"/>`)).join('') + S(E(0, 0, r), C.ouro, C.ouroE, 50, '#fff6b0');

const calendario = () => S(R(-250, -200, 500, 430, 30), C.creme, C.cremeE, 55) + S(P('M-250 -170Q-250 -200 -220 -200H220Q250 -200 250 -170V-100H-250Z'), C.verm, C.vermE, 20) +
  [-150, 0, 150].map(x => S(R(x - 13, -238, 26, 74, 13), '#ffffff', '#8a8fb5', 0)).join('') +
  ['SEG','TER','QUA','QUI','SEX'].map((d, i) => { const x = -184 + i * 92; return S(R(x - 39, -78, 78, 84, 12), '#f3d9ae', C.cremeE, 60) + T(x, -24, 32, C.tinta, d); }).join('') +
  S(R(-223, 26, 215, 180, 20), C.verde, C.verdeE, 50, '#8fe04a') + S(R(8, 26, 215, 180, 20), C.azul, C.azulE, 50, C.ciano) +
  T(-115, 112, 66, '#fff', 'SÁB') + T(116, 112, 66, '#fff', 'DOM') + T(-115, 172, 42, C.ouro, 'FOLGA') + T(116, 172, 42, C.ouro, 'FOLGA');

const capacete = () => S(P('M-120 20C-120 -120 120 -120 120 20Z'), C.ouro, C.ouroE, 30, '#fff3a0') + S(P('M-26 20C-34 -40 -30 -90 -20 -98H20C30 -90 34 -40 26 20Z'), C.ouro, C.ouroE, 0) + S(R(-160, 8, 320, 34, 17), C.ouro, C.ouroE, 70);

const cadeado = () => `<path d="M-62 0V-60A62 62 0 0 1 62 -60V0" fill="none" stroke="#dfe3f5" stroke-width="34"/><path d="M-50 0V-60A50 50 0 0 1 50 -60V0" fill="none" stroke="#8a8fb5" stroke-width="8"/>` +
  S(R(-105, -10, 210, 170, 30), C.ouro, C.ouroE, 45, '#fff3a0') + `<circle cx="0" cy="62" r="24" fill="${C.tinta}"/><path d="M-11 70H11L18 118H-18Z" fill="${C.tinta}"/>`;

const elo = (x, y, r) => G(x, y, 1, r, `<rect x="-38" y="-21" width="76" height="42" rx="21" fill="none" stroke="#6d6f96" stroke-width="17"/><rect x="-38" y="-23" width="76" height="42" rx="21" fill="none" stroke="#dfe3f5" stroke-width="11"/>`);
const corrente = (x1, y1, x2, y2, n) => { const a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI; return Array.from({ length: n }, (_, i) => elo(x1 + (x2 - x1) * i / (n - 1), y1 + (y2 - y1) * i / (n - 1), a)).join(''); };

const cereja = () => `<path d="M-22 20C-16 -20 0 -40 26 -50M24 26C26 0 26 -30 26 -50" fill="none" stroke="${C.verdeE}" stroke-width="8"/>` + S(E(-24, 28, 24), C.verm, C.vermE, 45, '#ff9a8a') + S(E(24, 34, 24), C.verm, C.vermE, 45, '#ff9a8a');
const celular = () => S(R(-165, -300, 330, 610, 48), '#3a2560', C.tinta, 30) + S(R(-143, -276, 286, 562, 30), C.rosa, C.roxo, 80) + `<rect x="-45" y="-266" width="90" height="20" rx="10" fill="${C.tinta}"/>` +
  T(0, -165, 74, C.ouro, 'BET') + S(R(-125, -130, 250, 150, 20), C.ouro, C.ouroE, 60) + [-78, 0, 78].map(x => S(R(x - 35, -112, 70, 114, 10), C.creme, C.cremeE, 90)).join('') +
  T(-78, -28, 74, C.verm, '7') + G(0, -58, .8, 0, cereja()) + T(78, -28, 74, C.verm, '7') +
  S(R(-100, 200, 200, 58, 29), C.verde, C.verdeE, 60) + T(0, 242, 36, '#fff', 'APOSTAR') +
  `<path d="M143 -230L70 -170L98 -140L20 -70L52 -40L-20 40M70 -170L30 -200M52 -40L110 10L96 60" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="bevel"/>`;

const moeda = (r = 70, t = 'R$') => S(E(8, 8, r), C.ouroE, C.vermE, 45) + S(E(0, 0, r), C.ouro, C.ouroE, 45, '#fff6b0') + `<circle r="${r * .78}" fill="none" stroke="${C.ouroE}" stroke-width="5"/>` + T(0, r * .32, r * .85, C.vermE, t);
const contracheque = () => S(P('M-220 -260H220V250L183 225L147 250L110 225L73 250L37 225L0 250L-37 225L-73 250L-110 225L-147 250L-183 225L-220 250Z'), C.creme, C.cremeE, 50) +
  S(R(-220, -260, 440, 84), C.azul, C.azulE, 10) + T(0, -200, 46, '#fff', 'CONTRACHEQUE') +
  `<g font-family="Sora" font-weight="800" font-size="30" fill="${C.tinta}"><text x="-186" y="-118">Salário</text><text x="186" y="-118" text-anchor="end">R$ 5.000</text></g><path d="M-186 -88H186" stroke="${C.cremeE}" stroke-width="5" stroke-dasharray="12 9"/>` +
  `<text x="-186" y="-34" font-family="Sora" font-weight="800" font-size="30" fill="${C.tinta}">Imposto de Renda</text>` + S(R(-186, -8, 372, 176, 24), C.verde, C.verdeE, 40, '#8fe04a') + T(0, 128, 128, '#fff', 'R$ 0');

const botijao = () => S(P('M-120 -230H120V-150H-120Z'), C.azul, C.azulE, 0) + `<rect x="-78" y="-208" width="156" height="42" rx="21" fill="${C.azulE}"/>` + S(R(-28, -196, 56, 56, 8), C.ouro, C.ouroE, 0) +
  S(R(-130, 205, 260, 44, 12), C.azulE, C.tinta, 0) + S(P('M-190 -40C-190 -130 -110 -165 0 -165C110 -165 190 -130 190 -40V110C190 190 110 225 0 225C-110 225 -190 190 -190 110Z'), C.azul, C.azulE, 25, C.ciano, 1, .35) +
  `<path d="M-190 30C-100 58 100 58 190 30" fill="none" stroke="${C.azulE}" stroke-width="7"/>` ;
const chama = () => S(P('M0 -130C20 -70 85 -40 80 35C76 95 40 120 0 120C-40 120 -78 95 -80 40C-82 5 -58 -15 -48 -50C-30 -40 -22 -25 -20 -8C2 -40 8 -80 0 -130Z'), '#ff7a1a', C.verm, 90) + S(P('M4 -30C12 0 44 20 42 58C40 92 20 106 0 106C-22 106 -42 92 -42 62C-42 38 -26 28 -20 8C-10 14 -6 22 -4 32C6 14 8 -8 4 -30Z'), C.ouro, C.ouroE, 90, '#fff6b0');
const panela = () => S(R(-215, -30, 70, 34, 17), C.tinta, '#000', 0) + S(R(145, -30, 70, 34, 17), C.tinta, '#000', 0) + S(P('M-160 -60H160V70C160 110 130 130 95 130H-95C-130 130 -160 110 -160 70Z'), C.verm, C.vermE, 25, '#ff8d6b') + S(R(-175, -88, 350, 36, 18), C.creme, C.cremeE, 20) + S(P('M-150 -88C-140 -150 140 -150 150 -88Z'), C.verm, C.vermE, 30, '#ff8d6b') + S(E(0, -148, 24, 18), C.tinta, '#000', 45);

const pregador = () => S(R(-11, -34, 22, 80, 6), C.marrom, C.marromE, 0) + `<path d="M-11 -4H11" stroke="#dfe3f5" stroke-width="6"/>`;
const camisa = () => S(P('M-105 -170C-60 -140 60 -140 105 -170L225 -95L172 5L128 -22V215H-128V-22L-172 5L-225 -95Z'), C.azul, C.azulE, 40, C.ciano) + `<path d="M-72 -160C-50 -105 50 -105 72 -160" fill="none" stroke="${C.azulE}" stroke-width="12"/>` + T(0, 40, 92, '#fff', 'PAI') + S(R(-90, 90, 180, 16, 8), C.ouro, C.ouroE, 0);
const body = () => S(P('M-62 -110C-35 -90 35 -90 62 -110L135 -62L104 0L78 -14V60C78 90 40 96 30 135H-30C-40 96 -78 90 -78 60V-14L-104 0L-135 -62Z'), C.ouro, C.ouroE, 45, '#fff6b0') + `<path d="M-40 -100C-26 -66 26 -66 40 -100" fill="none" stroke="${C.ouroE}" stroke-width="8"/>` +
  S(P('M0 40C-60 0 -38 -44 0 -18C38 -44 60 0 0 40Z'), C.verm, C.vermE, 45) + [-16, 0, 16].map(x => `<circle cx="${x}" cy="122" r="5" fill="#fff"/>`).join('');
const meia = () => S(P('M-26 -70H30V10C30 26 74 30 78 56C80 78 62 84 40 84H-4C-22 84 -30 70 -28 50Z'), C.creme, C.cremeE, 45) + S(R(-32, -82, 68, 28, 10), C.verm, C.vermE, 0);

const saco = (nome, c, e, cor = '#fff') => S(P('M-92 -140C-60 -120 60 -120 92 -140L84 -104C106 -40 108 80 96 140H-96C-108 80 -106 -40 -84 -104Z'), c, e, 30, '#ffffff') + S(R(-74, -42, 148, 84, 12), C.creme, C.cremeE, 40) + T(0, 20, 50, C.tinta, nome);
const leite = () => S(P('M-60 -90L-34 -150H34L60 -90Z'), C.ciano, C.cianoE, 20) + S(R(-38, -176, 76, 32, 6), '#fff', C.cianoE, 20) + S(R(-60, -92, 120, 240, 4), '#fff', C.cianoE, 20) + S(R(-60, -30, 120, 76), C.azul, C.azulE, 20) + T(0, 26, 46, '#fff', 'LEITE');
const pao = () => S(P('M-120 0C-130 -50 -60 -62 0 -62C60 -62 130 -50 120 0C112 44 60 50 0 50C-60 50 -112 44 -120 0Z'), '#f2a23a', C.marrom, 70, '#ffe08a') + `<path d="M-64 -30C-50 -8 -30 0 -14 2M-6 -34C8 -12 26 -4 44 -2" stroke="#ffe3a8" stroke-width="13" stroke-linecap="round" fill="none"/>`;
const cesta = () => { let t = ''; for (let l = 0; l < 4; l++) for (let i = 0; i < 9; i++) t += S(R(-306 + i * 68 + (l % 2 ? 0 : 0), 0 + l * 48, 64, 42, 14), (i + l) % 2 ? '#d98a3d' : '#b9652a', C.marromE, 80);
  return `<clipPath id="ces"><path d="M-310 -10H310L262 200H-262Z"/></clipPath><path d="M-310 -10H310L262 200H-262Z" fill="${C.marromE}"/><g clip-path="url(#ces)">${t}</g>` + S(R(-334, -34, 668, 46, 23), '#e39a4a', C.marromE, 70); };

const caixa = (w, h, c, e, luz) => S(R(-w/2, 0, w, h, 10), c, e, 20, luz) + S(R(-w*.09, 0, w*.18, h), C.ouro, C.ouroE, 60);
const tampa = (w, c, e) => S(R(-w*.55, -70, w*1.1, 74, 12), c, e, 30) + S(R(-w*.09, -70, w*.18, 74), C.ouro, C.ouroE, 60);

// fita contínua: entra e sai de cada slide na mesma altura
const Y = 800;
const fita = (d1, d2, a = 0, b = 1080) => { const p = (o) => `M${a - 5} ${Y + o}C${a + 200} ${Y + d1 + o} ${b - 700} ${Y + d1 + o} ${(a + b) / 2} ${Y + o}S${b - 200} ${Y + d2 + o} ${b + 5} ${Y + o}`;
  const g = 'f' + (++id); return `<path d="${p(0)}" fill="none" stroke="${C.ouro}" stroke-width="46"/><defs><linearGradient id="${g}" gradientUnits="userSpaceOnUse" x1="${a}" y1="0" x2="${(a + b) / 2}" y2="0" spreadMethod="reflect"><stop offset="0" stop-color="${C.ouroE}" stop-opacity="0"/><stop offset=".6" stop-color="${C.ouroE}" stop-opacity=".9"/><stop offset="1" stop-color="${C.ouroE}" stop-opacity=".1"/></linearGradient></defs><path d="${p(0)}" fill="none" stroke="url(#${g})" stroke-width="46" filter="url(#grao)"/>`; };

const fitaLivre = d => { const g = 'f' + (++id); return `<defs><linearGradient id="${g}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="270" y2="0" spreadMethod="reflect"><stop offset="0" stop-color="${C.ouroE}" stop-opacity="0"/><stop offset="1" stop-color="${C.ouroE}" stop-opacity=".85"/></linearGradient></defs><path d="${d}" fill="none" stroke="${C.ouro}" stroke-width="46"/><path d="${d}" fill="none" stroke="url(#${g})" stroke-width="46" filter="url(#grao)"/>`; };
const etiqueta = (n) => G(84, 84, 1, 0, S(P('M0 38L34 0H330Q344 0 344 14V62Q344 76 330 76H34Z'), C.ouro, C.ouroE, 20, null, .8, .5) + `<circle cx="36" cy="38" r="10" fill="${C.tinta}"/>` + `<text x="62" y="53" font-family="${TIT}" font-weight="900" font-size="41" fill="${C.tinta}" letter-spacing="1">PRESENTE ${n} DE 5</text>`);
const titulo = (ls, tam, cor2 = C.ouro, y0 = 200) => { let y = y0; return ls.map((l, i) => { const s = tam[i]; y += s * 1.0; const t = `<text class="t" x="80" y="${y}" font-family="${TIT}" font-weight="900" font-size="${s}" fill="${i === ls.length - 1 ? cor2 : '#fff'}">${l}</text>`; y += s * .13; return t; }).join(''); };
const texto = (ls, nota, y = 1150) => ls.map((l, i) => `<text x="80" y="${y + i * 50}" font-family="Sora" font-weight="600" font-size="37" fill="#fff">${l}</text>`).join('') + (nota ? `<text x="80" y="${y + ls.length * 50 + 8}" font-family="Sora" font-weight="300" font-size="20" fill="#fff">${nota}</text>` : '');

const logo = 'data:image/png;base64,' + fs.readFileSync(path.join(__dirname, '../../imagens/logo_pt_alagoas_maceio.png')).toString('base64');
function pagina(bg, bgE, luz, dentro) {
  return `<!doctype html><meta charset="utf-8"><style>${FACES}*{margin:0}body{width:1080px;height:1350px;overflow:hidden}tspan.b{font-weight:800;fill:${C.ouro}}</style><svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350" viewBox="0 0 1080 1350">
<defs><filter id="grao" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".62" numOctaves="2" seed="13" result="n"/>
<feColorMatrix in="n" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  2.6 0 0 0 -.8" result="na"/><feComposite in="SourceAlpha" in2="na" operator="arithmetic" k2="1" k3="1" k4="-1" result="m"/>
<feComponentTransfer in="m" result="mm"><feFuncA type="linear" slope="9"/></feComponentTransfer><feComponentTransfer in="SourceGraphic" result="s"><feFuncA type="linear" slope="200"/></feComponentTransfer><feComposite in="s" in2="mm" operator="in"/></filter>
${[2, 3, 4, 5, 9, 14].map(n => `<filter id="df${n}" x="-40%" y="-40%" width="180%" height="180%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="${n}"/></filter>`).join('')}
<filter id="sb" x="-30%" y="-30%" width="170%" height="170%" color-interpolation-filters="sRGB"><feDropShadow dx="24" dy="26" stdDeviation="20" flood-color="${bgE}" flood-opacity=".75"/></filter>
<filter id="sbt" x="-10%" y="-20%" width="120%" height="150%" color-interpolation-filters="sRGB"><feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="${bgE}" flood-opacity=".55"/></filter>
<filter id="sbl" x="-20%" y="-20%" width="150%" height="160%" color-interpolation-filters="sRGB"><feDropShadow dx="10" dy="16" stdDeviation="12" flood-color="${bgE}" flood-opacity=".4"/></filter>
<filter id="foto" x="-20%" y="-10%" width="140%" height="120%" color-interpolation-filters="sRGB"><feColorMatrix in="SourceGraphic" type="saturate" values="1.08" result="c0"/><feComponentTransfer in="c0" result="c"><feFuncR type="linear" slope="1.08" intercept="-.05"/><feFuncG type="linear" slope="1.08" intercept="-.055"/><feFuncB type="linear" slope="1.08" intercept="-.065"/></feComponentTransfer>
<feGaussianBlur in="SourceAlpha" stdDeviation="9" result="ab"/><feFlood flood-color="#ffd98a" flood-opacity=".85"/><feComposite in2="ab" operator="out" result="borda0"/><feComposite in="borda0" in2="SourceAlpha" operator="in" result="borda"/>
<feGaussianBlur in="SourceAlpha" stdDeviation="30" result="sa"/><feOffset in="sa" dx="26" dy="24" result="so"/><feFlood flood-color="#3a0208" flood-opacity=".8"/><feComposite in2="so" operator="in" result="sombra"/>
<feMerge><feMergeNode in="sombra"/><feMergeNode in="c"/><feMergeNode in="borda"/></feMerge></filter>
<radialGradient id="lz" cx=".08" cy="0" r=".85"><stop offset="0" stop-color="${luz}" stop-opacity=".55"/><stop offset="1" stop-color="${luz}" stop-opacity="0"/></radialGradient>
<radialGradient id="vg" cx=".45" cy=".45" r=".8"><stop offset=".6" stop-color="${bgE}" stop-opacity="0"/><stop offset="1" stop-color="${bgE}" stop-opacity=".7"/></radialGradient>
<radialGradient id="bl" cx=".5" cy=".58" r=".55"><stop offset="0" stop-color="${luz}" stop-opacity=".75"/><stop offset="1" stop-color="${luz}" stop-opacity="0"/></radialGradient>
<linearGradient id="be" x1="0" y1="0" x2="0" y2="1"><stop offset=".72" stop-color="${bgE}" stop-opacity="0"/><stop offset="1" stop-color="${bgE}" stop-opacity=".8"/></linearGradient></defs>
<rect width="1080" height="1350" fill="${bg}"/><rect width="1080" height="1350" fill="url(#bl)" filter="url(#grao)"/><rect width="1080" height="1350" fill="url(#be)" filter="url(#grao)"/><rect width="1080" height="1350" fill="url(#vg)"/><rect width="1080" height="1350" fill="url(#lz)"/>${dentro}</svg>`; }
// sobe todo o conteúdo do slide para igualar as margens de cima e de baixo (62px)
const sobe = c => `<g transform="translate(0 -22)">${c}</g>`;
// profundidade: DF = desfoque (longe ou perto demais da "câmera"), SB = sombra projetada no fundo, BR = brilho de luz
const DF = (n, c) => `<g filter="url(#df${n})">${c}</g>`;
const SB = (c, f = 'sb') => `<g filter="url(#${f})">${c}</g>`;
const BR = (x, y, r, cor, o = .8) => { const g = 'b' + (++id); return `<defs><radialGradient id="${g}"><stop offset="0" stop-color="${cor}" stop-opacity="${o}"/><stop offset=".45" stop-color="${cor}" stop-opacity="${o * .45}"/><stop offset="1" stop-color="${cor}" stop-opacity="0"/></radialGradient></defs><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${g})"/>`; };
const coracao = (c, e) => S(P('M0 90C-130 0 -82 -95 0 -40C82 -95 130 0 0 90Z'), c, e, 50, '#ffd0e4');
const folha = () => S(P('M0 0C50 -60 150 -60 215 10C190 0 175 6 165 18C150 2 135 4 122 18C108 2 92 4 80 16C60 4 30 6 0 0Z'), C.verde, C.verdeE, 60, '#8fe04a');
const b = t => `<tspan class="b">${t}</tspan>`;

// título da capa: "5" gordo e maior, "PRESENTES" mais fino; itálico, subindo, cada um com seu bloco 3D
const bloco3d = (x, y, tam, fonte, txt, cor, prof, esp = 0) => { const t = (d, f, c = '') => `<text x="${x + d}" y="${y + d}" font-family="${fonte}" font-weight="900" font-size="${tam}" letter-spacing="${esp}em" fill="${f}" ${c}>${txt}</text>`;
  const fio = 'stroke="#2e2b2b" stroke-width="1.5" stroke-linejoin="round" paint-order="stroke"', camadas = Array.from({ length: prof }, (_, i) => prof - i);
  // contorno grafite fino: em volta do bloco inteiro e da face branca
  return camadas.map(d => t(d, cor, fio)).join('') + camadas.map(d => t(d, cor)).join('') + t(0, '#fff', fio); };
const titulo3d = (x, y) => `<g transform="translate(${x} ${y}) rotate(-4) skewX(-9)">${bloco3d(0, 26, 345, 'G75', '5', C.verm, 14)}${bloco3d(209, 1, 181, TIT, 'PRESENTES', '#e09a00', 11, -.016)}</g>`;
// canto de baixo: clarão + poeira de glitter dourada que rareia ao se afastar do canto, com alguns brilhos em cruz
const luzes = luz => { let n = 11; const r = () => (n = n * 16807 % 2147483647) / 2147483647;
  const po = Array.from({ length: 95 }, () => { const d = r() ** .8 * 400, a = r() * Math.PI / 2, x = d * Math.cos(a) * 1.02, y = 1350 - d * Math.sin(a) * .56, f = 1 - d / 460, t = 1 + r() ** 3 * 3.4;
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${t.toFixed(1)}" fill="${r() > .5 ? '#ffd84a' : '#fff0b0'}" fill-opacity="${(f * (.55 + r() * .45)).toFixed(2)}"/>`; }).join('');
  const brilho = (x, y, e, o) => BR(x, y, e * 1.5, '#ffe27a', o * .55) + `<path transform="translate(${x} ${y}) scale(${e / 10})" d="M0 -10Q.7 -.7 10 0Q.7 .7 0 10Q-.7 .7 -10 0Q-.7 -.7 0 -10Z" fill="#fffbe6" fill-opacity="${o}"/>`;
  return BR(0, 1350, 480, luz, .6) + BR(0, 1350, 230, '#d8f56a', .3) + po + brilho(92, 1262, 30, 1) + brilho(206, 1306, 19, .9) + brilho(48, 1188, 15, .8) + brilho(296, 1262, 11, .6); };
// fundo da capa: verde (padrão) ou vermelho, com CAPA=vermelho node gerar.js
const CAPA = process.env.CAPA !== 'vermelho' ? { bg: C.verde, esc: '#054a20', luz: '#7fdc3f', brilho: '#d8f56a', base: '#07602a', fim: '#043d1a' }
  : { bg: C.verm, esc: C.vermE, luz: '#ff6a3c', brilho: '#ffc233', base: '#8f0712', fim: '#6a020c' };
const slides = [
  // CAPA
  pagina(CAPA.bg, CAPA.esc, CAPA.luz,
    // cartaz centralizado: luz > fita do carrossel > título > etiqueta > Lula no trenó > base escura em degradê liso > frase e logo
    BR(600, 600, 600, CAPA.brilho, .9) + sobe(fita(-90, 90)) +
    SB(titulo3d(72, 254), 'sbt') +
    `<path d="M160 266C148 290 180 306 172 332" fill="none" stroke="${C.ouro}" stroke-width="6" stroke-linecap="round"/>` +
    SB(G(172, 341, .78, -6, S(P('M-48 -48H48L150 45V250Q150 272 128 272H-128Q-150 272 -150 250V45Z'), C.creme, C.cremeE, 45) + `<circle r="17" fill="${C.verm}"/>` + T(0, 98, 60, C.verm, 'E TEM UM') + `<text x="0" y="188" font-family="G75" font-weight="900" font-size="112" fill="${C.verm}" text-anchor="middle">PLUS</text>` + T(0, 248, 58, C.verm, 'NO FINAL'))) +
    SB(IMG('estrela', 60, 806, 200), 'sbl') + // estrela de glitter com rastro, atrás do trenó
    SB(IMG('lula-treno', 545, 964, 1040), 'foto') +
    `<defs><linearGradient id="base" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${CAPA.base}" stop-opacity="0"/><stop offset="0.07" stop-color="${CAPA.base}" stop-opacity="0.06"/><stop offset="0.14" stop-color="${CAPA.base}" stop-opacity="0.22"/><stop offset="0.21" stop-color="${CAPA.base}" stop-opacity="0.5"/><stop offset="0.27" stop-color="${CAPA.base}" stop-opacity="0.78"/><stop offset="0.32" stop-color="${CAPA.base}" stop-opacity="0.94"/><stop offset="0.36" stop-color="${CAPA.base}" stop-opacity="1"/><stop offset="1" stop-color="${CAPA.fim}"/></linearGradient></defs><rect x="0" y="750" width="1080" height="600" fill="url(#base)"/>` +
    luzes(CAPA.luz) +
    // primeiro plano em movimento: segunda estrela, espelhada (entre o trenó e a frase), e galho
    SB(`<g transform="translate(1006 0) scale(-1 1)">${IMG('estrela', 0, 985, 176)}</g>`, 'sbl') +
    SB(IMG('galho-nitido', 62, 1030, 280), 'sbl') + // galho nítido, à esquerda, entre o trenó e a frase
    SB(DF(2, IMG('galho', 1015, 456, 420)), 'sbl') +
    (L(1040, 74, '#fff', 'DO GOVERNO LULA PRA') + L(1112, 90, C.ouro, 'CLASSE TRABALHADORA EM 2026')).replaceAll('x="80"', 'x="540" text-anchor="middle"') +
    `<image href="${logo}" x="434" y="1138" width="218" height="152"/>` + sobe(seta())),
  // 1
  pagina(C.azul, C.azulE, '#4fa8ff', sobe(BR(920, 690, 330, '#ffe680', .6) + etiqueta(1) + L(264, 100, '#fff', 'FIM DA') + L(490, 400, C.ouro, 'ESCALA 6X1', 'G50') + seta() + fita(-90, 90) + IMG('sol', 920, 826, 262) + chao(540, 1070, 480, 36, C.azulE) + SB(IMG('coqueiro', 166, 1084, 362)) + SB(G(552, 830, 1, -3, calendario())) + SB(IMG('capacete', 893, 1094, 285)) +
    texto([`Agora são ${b('duas folgas por semana')}, sem cortar`, 'salário. A jornada máxima caiu pra 42 horas', 'e chega a 40 em dezembro de 2027.'], 'Emenda Constitucional 141/2026.'))),
  // 2
  pagina(C.roxo, C.roxoE, '#a43fe0', sobe(BR(640, 760, 480, '#ff6ad0', .5) + etiqueta(2) + L(260, 96, '#fff', 'FIM DAS') + L(446, 252, C.ouro, 'BETS', 'G125').replace('x="80"', 'x="69"') + seta() + fita(-90, 90) + chao(600, 1080, 380, 36, C.roxoE) + DF(5, G(925, 560, .62, 20, moeda()) + G(250, 580, .5, -20, moeda())) + SB(G(640, 770, 1, 8, celular())) + SB(corrente(400, 640, 880, 960, 9) + corrente(880, 660, 400, 930, 9)) + SB(G(642, 800, 1.1, 0, cadeado())) + SB(IMG('cesta', 222, 1078, 300)) + SB(G(218, 752, 1, -5, S(R(-122, -64, 244, 128, 18), C.verde, C.verdeE, 30) + T(0, 8, 72, '#fff', '+5,7%') + T(0, 46, 34, C.ouro, 'NO MERCADO'))) + DF(9, G(1035, 1010, 1.75, 18, moeda())) +
    texto(['Lula assinou a MP que proíbe as apostas', 'online. No mês seguinte, o consumo nos', `supermercados ${b('cresceu 5,7%')}.`], 'MP 1.394/2026, falta o Congresso votar. Consumo: Abras, out/26 x out/25.'))),
  // 3
  pagina(C.verde, C.verdeE, '#7fdc3f', sobe(BR(540, 780, 520, '#e9ff8a', .6) + etiqueta(3) + L(280, 118, '#fff', 'IMPOSTO DE RENDA') + L(440, 188, C.ouro, `<tspan font-family="G75">ZERO</tspan><tspan font-size="118" dx="24">ATÉ R$ 5 MIL</tspan>`) + seta() + fita(-90, 90) + chao(540, 1080, 420, 36, C.verdeE) + DF(5, G(890, 610, .8, 18, moeda(64)) + G(215, 600, .6, -18, moeda(64)) + G(985, 760, .5, 10, moeda(64))) + SB(G(540, 800, 1.08, -5, contracheque())) + SB(G(205, 1000, 1.15, -10, moeda(80))) + SB(G(880, 960, 1.35, 12, moeda(80))) + SB(G(780, 1045, .9, -8, moeda(70))) + DF(9, G(18, 790, 1.7, -14, moeda())) +
    texto([`Quem ganha ${b('até R$ 5 mil por mês')} parou de`, 'pagar em janeiro. Quem ganha até R$ 7.350', 'paga menos.'], 'Lei 15.270/2025, valendo desde janeiro de 2026.'))),
  // 4
  pagina('#f26a12', '#a52a05', '#ffb02e', sobe(etiqueta(4) + L(290, 118, '#fff', 'GÁS') + L(462, 215, '#fff6b0', 'DE GRAÇA', 'G75') + seta() + fita(-90, 90) + chao(540, 1085, 460, 36, '#8a1f05') + DF(14, `<path d="M740 670C700 610 790 570 745 500M835 670C800 620 880 580 840 520" fill="none" stroke="#fff" stroke-width="30" stroke-linecap="round" opacity=".55"/>`) + SB(IMG('botijao', 345, 1088, 405)) + BR(790, 990, 200, '#ffe04a', .9) + G(790, 1015, .7, 0, chama()) + G(695, 1025, .58, 0, chama()) + G(885, 1025, .58, 0, chama()) + SB(G(790, 835, 1, 0, panela())) + DF(9, G(1060, 1050, .95, 10, chama())) +
    texto(['O programa Gás do Povo garante a recarga', `gratuita pra cerca de ${b('15 milhões')}`, `${b('de famílias')} de baixa renda.`], 'Pra famílias do CadÚnico, conforme as regras do programa.').replaceAll('class="b"', 'font-weight="800" fill="#fff6b0"'))),
  // 5
  pagina('#e0388c', '#8a0d52', '#ff8ac0', sobe(BR(545, 760, 470, '#ffd6ea', .7) + etiqueta(5) + L(268, 104, '#fff', 'MAIS TEMPO') + L(474, 262, C.ouro, 'PRA SER PAI', 'G50') + fita(-90, 90) + DF(5, G(205, 640, .55, -16, coracao('#ff8ac0', '#c01f6e')) + G(900, 610, .7, 14, coracao('#ff8ac0', '#c01f6e')) + G(300, 940, .35, 10, coracao('#ff8ac0', '#c01f6e'))) + SB(IMG('pai', 545, 1112, 445)) +
    S(P('M0 1088Q540 1040 1080 1088V1400H0Z'), '#b81f6e', '#6d0840', 90) + DF(9, G(1040, 985, 1.35, 18, coracao(C.ouro, C.ouroE)) + G(30, 1010, 1, -20, coracao(C.verm, C.vermE))) + seta() +
    texto([`A licença-paternidade passa de 5 pra ${b('10 dias')}`, `em janeiro, 15 em 2028 e ${b('20 dias em 2029')}.`, 'Quem trabalha também cuida.'], 'Lei 15.371/2026, sancionada por Lula em março.'))),
  // PLUS
  pagina(C.verm, C.vermE, '#ff6a3c', BR(540, 740, 540, '#ffb13c', .7) + G(80, 62, .85, 0, S(R(0, 0, 458, 92, 16), C.verde, C.verdeE, 20) + `<text x="24" y="69" font-family="${TIT}" font-weight="900" font-size="58" fill="#fff">+1: O PLUS DE 2027</text>`) + L(296, 300, C.ouro, 'CESTA BÁSICA', 'G75') + L(398, 130, '#fff', 'COM IMPOSTO FEDERAL ZERO') + `<g transform="translate(0 -22)">${fita(-90, 40, 0, 1080)}</g>` + chao(540, 1030, 440, 36, C.vermE) +
    SB(IMG('cesta', 540, 1038, 700)) +
    texto([`A partir de ${b('1º de janeiro')}, arroz, feijão, leite,`, 'carne, café e pão ficam livres do novo', 'imposto federal. Comida mais leve no bolso.'], null, 1098) + `<text x="80" y="1284" font-family="${TIT}" font-weight="900" font-size="44" fill="${C.ouro}">MANDA PRA QUEM TRABALHA</text><image href="${logo}" x="880" y="1201" width="125" height="87"/>`),
];
(async () => { const br = await chromium.launch(); const p = await br.newPage({ viewport: { width: 1080, height: 1350 } });
  for (let i = 0; i < slides.length; i++) { await p.setContent(slides[i]); await p.evaluate(async () => { await document.fonts.ready; for (const t of document.querySelectorAll('text.t')) { const w = t.getComputedTextLength(); if (w > 920) t.setAttribute('font-size', t.getAttribute('font-size') * 920 / w); }
    // entrelinha dos títulos: mesmo respiro (14px) entre a base de uma linha e o topo das maiúsculas da seguinte, a partir da última linha
    const ls = [...document.querySelectorAll('text.t')], cx = document.createElement('canvas').getContext('2d');
    const alt = t => { const e = t.querySelector('tspan') || t, f = getComputedStyle(e); cx.font = `900 ${f.fontSize} ${f.fontFamily}`; return cx.measureText('H').actualBoundingBoxAscent; };
    for (let i = ls.length - 2; i >= 0; i--) ls[i].setAttribute('y', +ls[i + 1].getAttribute('y') - alt(ls[i + 1]) - 14); }); await p.screenshot({ path: path.join(__dirname, `slide-${i + 1}.png`) }); }
  await p.setViewportSize({ width: 1720, height: 1110 });
  const im = slides.map((_, i) => `<img src="data:image/png;base64,${fs.readFileSync(path.join(__dirname, `slide-${i + 1}.png`)).toString('base64')}" width="420">`).join('');
  await p.setContent(`<style>*{margin:0}body{background:#222;display:flex;flex-wrap:wrap;gap:10px;padding:5px}</style>${im}`); await p.screenshot({ path: process.argv[2] || '/tmp/previa.png' }); await br.close(); })();
