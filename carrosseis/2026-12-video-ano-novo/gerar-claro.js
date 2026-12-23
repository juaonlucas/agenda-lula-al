// Versão clara do card (a partir do conceito enviado pelo cliente): papel, foto recortada e pincel. Uso: node gerar-claro.js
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
const rasgo = d => { seme = 11; return `M${1100} ${868 + d}` + irreg(1100, 868 + d, 588 + d, 926 + d, 9, 9) + irreg(588 + d, 926 + d, 556 + d, 1370, 9, 9) + 'L1100 1370Z'; };
const pincel = () => { seme = 5; const c = 'M0 8' + irreg(0, 8, 452, -4, 10, 5) + irreg(452, -4, 462, 92, 7, 26) + irreg(462, 92, 4, 100, 10, 5) + irreg(4, 100, 0, 8, 7, 26) + 'Z';
  return `<path d="${c}" fill="${verm}"/>`; };

const card = pagina('#f8f0e3', '#e6d2b4', '#ffffff',
  `<defs><style>@font-face{font-family:Pincel;src:url(data:font/ttf;base64,${fs.readFileSync(path.join(__dirname, 'pincel.ttf')).toString('base64')})}</style>
  <filter id="verm"><feFlood flood-color="${verm}"/><feComposite in2="SourceAlpha" operator="in"/></filter>
  <filter id="recorte" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="6" result="d"/><feGaussianBlur in="d" stdDeviation="1.2"/><feComponentTransfer result="b"><feFuncA type="linear" slope="4" intercept="-1.5"/></feComponentTransfer><feFlood flood-color="#fffdf8"/><feComposite in2="b" operator="in" result="borda"/><feGaussianBlur in="b" stdDeviation="9"/><feOffset dx="8" dy="10"/><feComponentTransfer result="s"><feFuncA type="linear" slope=".32"/></feComponentTransfer><feMerge><feMergeNode in="s"/><feMergeNode in="borda"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>` +
  // estrela chapada atrás das pessoas
  S(P(estrela(345, 1020, 440, -8)), ouro, '#e07a00', 60, null, .7, .35) +
  // logo e chamada
  `<image href="${logo}" x="454" y="34" width="172" height="120" filter="url(#verm)"/>` +
  tx(540, 204, 46, vinho, 'CONVOCAÇÃO DA MILITÂNCIA DO PT', 'text-anchor="middle" letter-spacing=".02em"') +
  // título
  `<g transform="translate(86 366) rotate(-3) skewX(-9)">${bloco(0, 0, 110, TIT, 'GRAVAÇÃO DO VÍDEO DE', verm, vinho, 6, -.008)}${bloco(4, 186, 246, 'G75', 'ANO NOVO', ouro, verm, 13, -.004)}</g>` +
  // pessoas
  `<g filter="url(#recorte)">${img('militantes', 304, 1362, 624)}</g>` +
  // convite
  `<text x="600" y="664" font-family="Pincel" font-size="48" fill="${vinho}" transform="rotate(-3 604 664)">Vem cantar com a gente</text>` +
  `<g transform="translate(586 694) rotate(-3) scale(.92 .96)">${pincel()}<text x="230" y="66" text-anchor="middle" font-family="Pincel" font-size="52" fill="#fff">Sem Medo de Ser Feliz</text></g>` +
  // papel vermelho com os utilitários
  `<g filter="url(#sbl)"><path d="${rasgo(-8)}" fill="#fffaf0"/></g>` + S(P(rasgo(4)), verm, '#8f0712', 60, null, .8, .3) +
  tx(628, 1000, 56, '#fff', 'SÁBADO') + tx(628, 1101, 111, ouro, '26/12', 'letter-spacing="-.01em"') +
  `<g transform="translate(880 946) rotate(4) scale(.94)"><rect width="148" height="150" fill="${papel}"/>${tx(74, 50, 40, verm, 'ÀS', 'text-anchor="middle"')}${tx(74, 132, 92, verm, '15H', 'text-anchor="middle"')}</g>` +
  tx(628, 1172, 44, '#fff', 'ASSOCIAÇÃO COMERCIAL') +
  `<text font-family="Sora" font-weight="600" font-size="21.5" fill="#fff"><tspan x="628" y="1207">Rua Sá e Albuquerque, 467, Jaraguá</tspan></text>` +
  `<path d="M628 1238H1018" stroke="#fff" stroke-width="2.500" opacity=".6"/>` +
  `<text x="628" y="1287" font-family="Pincel" font-size="38" fill="${ouro}">Venha de branco ou vermelho</text>`);
(async () => { const br = await chromium.launch(), p = await br.newPage({ viewport: { width: 1080, height: 1350 } });
  await p.setContent(card); await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: path.join(__dirname, 'card-claro.png') }); await br.close(); })();
