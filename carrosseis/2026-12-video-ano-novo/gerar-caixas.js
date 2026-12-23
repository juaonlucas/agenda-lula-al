// Versão com caixas: tarjas inclinadas e encaixadas no título e nos utilitários. Uso: node gerar-caixas.js
const fs = require('fs'), path = require('path');
const base = path.join(__dirname, '../2026-12-presentes');
const lib = fs.readFileSync(path.join(base, 'gerar.js'), 'utf8').split('const slides = [')[0];
const { chromium, C, TIT, IMG, S, P, pagina, SB, logo } =
  new Function('require', '__dirname', 'process', lib + ';return { chromium, C, TIT, IMG, S, P, pagina, SB, logo };')(require, base, process);
const img = (n, ...a) => IMG('../../2026-12-video-ano-novo/' + n, ...a);
const vinho = '#5e0309', verm = '#d8121b', ouro = '#ffc21a', papel = '#fbf4e8';
let seme = 7; const rnd = () => (seme = (seme * 16807) % 2147483647) / 2147483647;
// borda irregular entre dois pontos (papel rasgado, pincel)
const irreg = (x1, y1, x2, y2, passo, amp) => { const n = Math.round(Math.hypot(x2 - x1, y2 - y1) / passo), L = Math.hypot(x2 - x1, y2 - y1), nx = -(y2 - y1) / L, ny = (x2 - x1) / L; let r = '', o = 0;
  for (let i = 0; i <= n; i++) { o = o * .7 + (rnd() - .5) * amp; r += `L${(x1 + (x2 - x1) * i / n + nx * o).toFixed(1)} ${(y1 + (y2 - y1) * i / n + ny * o).toFixed(1)}`; } return r; };
const bloco = (x, y, tam, fonte, txt, face, cor, prof, esp) => { const t = (dx, dy, e) => `<text x="${x + dx}" y="${y + dy}" font-family="${fonte}" font-weight="900" font-size="${tam}" letter-spacing="${esp}em" ${e}>${txt}</text>`;
  return Array.from({ length: prof }, (_, i) => t(prof - i, prof - i, `fill="${cor}"`)).join('') + t(0, 0, `fill="${face}"`); };
const tx = (x, y, tam, cor, t, extra = '') => `<text x="${x}" y="${y}" font-family="${TIT}" font-weight="900" font-size="${tam}" fill="${cor}" ${extra}>${t}</text>`;
const estrela = (cx, cy, r, giro) => 'M' + Array.from({ length: 10 }, (_, i) => { const a = (giro - 90 + i * 36) * Math.PI / 180, q = i % 2 ? r * .47 : r; return `${(cx + q * Math.cos(a)).toFixed(1)} ${(cy + q * Math.sin(a)).toFixed(1)}`; }).join('L') + 'Z';
const caixa = (x, y, w, h, cor, dentro = '') => `<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" fill="${cor}"/>${dentro}</g>`;
const linha = cor => `fill="none" stroke="${cor}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"`;
const ICO = {
  data: c => `<g ${linha(c)}><rect x="-20" y="-16" width="40" height="36" rx="5"/><path d="M-20 -4H20M-10 -23V-11M10 -23V-11"/></g>`,
  hora: c => `<g ${linha(c)}><circle r="20"/><path d="M0 -11V1L8 6"/></g>`,
  local: c => `<g ${linha(c)}><path d="M0 23C-13 7 -18 0 -18 -7A18 18 0 0 1 18 -7C18 0 13 7 0 23Z"/><circle cy="-7" r="6"/></g>`,
};

const card = pagina('#f8f0e3', '#e6d2b4', '#ffffff',
  `<defs><style>@font-face{font-family:Pincel;src:url(data:font/ttf;base64,${fs.readFileSync(path.join(__dirname, 'pincel.ttf')).toString('base64')})}</style>
  <filter id="verm"><feFlood flood-color="${verm}"/><feComposite in2="SourceAlpha" operator="in"/></filter>
  <filter id="recorte" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="6" result="d"/><feGaussianBlur in="d" stdDeviation="1.2"/><feComponentTransfer result="b"><feFuncA type="linear" slope="4" intercept="-1.5"/></feComponentTransfer><feFlood flood-color="#fffdf8"/><feComposite in2="b" operator="in" result="borda"/><feGaussianBlur in="b" stdDeviation="9"/><feOffset dx="8" dy="10"/><feComponentTransfer result="s"><feFuncA type="linear" slope=".32"/></feComponentTransfer><feMerge><feMergeNode in="s"/><feMergeNode in="borda"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>` +
  // papel amassado por cima das caixas
  `<defs><filter id="amassado" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".006 .011" numOctaves="5" seed="4" result="n"/><feDiffuseLighting in="n" surfaceScale="3.6" lighting-color="#fff" result="l"><feDistantLight azimuth="235" elevation="58"/></feDiffuseLighting><feComposite in="l" in2="SourceAlpha" operator="in" result="t"/><feBlend in="SourceGraphic" in2="t" mode="multiply" result="m"/><feComponentTransfer in="m"><feFuncR type="linear" slope="1.16"/><feFuncG type="linear" slope="1.16"/><feFuncB type="linear" slope="1.16"/></feComponentTransfer></filter></defs>` +
  // estrela chapada atrás das pessoas
  S(P(estrela(735, 780, 425, -8)), ouro, '#e07a00', 60, null, .7, .35) +
  // estrelas de glitter com rastro, caindo de trás do título
  `<defs><linearGradient id="rastro" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0a500" stop-opacity="0"/><stop offset="1" stop-color="#f0a500" stop-opacity=".75"/></linearGradient><filter id="borrao" x="-30%" y="-10%" width="160%" height="120%"><feGaussianBlur stdDeviation="3 6"/></filter></defs>` +
  `<g fill="url(#rastro)" filter="url(#borrao)"><path d="M140 430H160L150 620H122ZM176 400H200L206 610H170ZM222 440H236L250 620H226ZM976 420H986L984 555H966ZM1006 410H1018L1026 560H1008Z"/></g>` +
  SB(IMG('estrela', 190, 690, 160), 'sbl') + SB(IMG('estrela', 1000, 606, 90), 'sbl') +
  // título em caixas
  `<g filter="url(#sbl)"><g filter="url(#amassado)" transform="rotate(-2.5 540 280)">` +
    caixa(62, 74, 560, 62, vinho, tx(280, 46, 40, '#fff', 'CONVOCAÇÃO DA MILITÂNCIA DO PT', 'text-anchor="middle"')) +
    caixa(62, 136, 956, 126, verm, tx(478, 101, 106, '#fff', 'GRAVAÇÃO DO VÍDEO DE', 'text-anchor="middle" letter-spacing="-.004em"')) +
    caixa(110, 262, 880, 200, ouro, `<text x="440" y="174" text-anchor="middle" font-family="G75" font-weight="900" font-size="216" fill="${vinho}">ANO NOVO</text>`) + `</g></g>` +
  // pessoas
  `<g filter="url(#recorte)">${img('militantes', 722, 1078, 740)}</g>` +
  // convite
  `<g transform="translate(192 772) rotate(-5)" font-family="Pincel" text-anchor="middle"><text font-size="50" fill="${vinho}">Vem cantar</text><text y="50" font-size="50" fill="${vinho}">com a gente</text><text y="130" font-size="74" fill="${verm}">Sem Medo</text><text y="194" font-size="60" fill="${verm}">de Ser Feliz</text></g>` +
  // utilitários em caixas
  `<g filter="url(#sbl)"><g filter="url(#amassado)" transform="rotate(-2.5 540 1090)">` +
    caixa(80, 1116, 938, 92, vinho, `<g transform="translate(46 46)">${ICO.local(ouro)}</g>` + tx(86, 67, 60, '#fff', 'ASSOCIAÇÃO COMERCIAL') + `<path d="M640 20V72" stroke="#fff" stroke-width="2" opacity=".6"/><text font-family="Sora" font-weight="600" font-size="22" fill="#fff"><tspan x="662" y="40">Rua Sá e Albuquerque,</tspan><tspan x="662" y="68">467, Jaraguá</tspan></text>`) +
    caixa(-40, 1010, 830, 106, verm, `<g transform="translate(128 53) scale(1.15)">${ICO.data('#fff')}</g>` + tx(168, 77, 66, '#fff', 'SÁBADO, 26 DE DEZEMBRO')) +
    caixa(790, 1010, 340, 106, ouro, `<g transform="translate(50 53) scale(1.15)">${ICO.hora(vinho)}</g><text x="92" y="87" font-family="G75" font-weight="900" font-size="94" fill="${vinho}">15H</text>`) + `</g></g>` +
  // rodapé
  `<text x="62" y="1290" font-family="Pincel" font-size="46" fill="${vinho}">Venha de branco ou vermelho</text>` +
  `<image href="${logo}" x="850" y="1216" width="168" height="117" filter="url(#verm)"/>`);
(async () => { const br = await chromium.launch(), p = await br.newPage({ viewport: { width: 1080, height: 1350 } });
  await p.setContent(card); await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: path.join(__dirname, 'card-caixas.png') }); await br.close(); })();
