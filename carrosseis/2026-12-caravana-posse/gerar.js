// Card de instruções da Caravana da Posse (1080x1350). Uso: CONTATOS='Nome|telefone;Nome|telefone' SAIDA=arquivo.png node gerar.js
// Os telefones entram só na hora de gerar: este repositório é público. base.jpg: imagem ilustrativa criada com IA, enviada pelo cliente.
const fs = require('fs'), path = require('path');
const base = path.join(__dirname, '../2026-12-presentes');
const lib = fs.readFileSync(path.join(base, 'gerar.js'), 'utf8').split('const slides = [')[0];
const { chromium, TIT, FACES, logo } = new Function('require', '__dirname', 'process', lib + ';return { chromium, TIT, FACES, logo };')(require, base, process);
const contatos = (process.env.CONTATOS || 'Nome|(00) 00000-0000;Nome|(00) 00000-0000').split(';').map(c => c.split('|'));
const foto = 'data:image/jpeg;base64,' + fs.readFileSync(path.join(__dirname, 'base.jpg')).toString('base64');
const tarja = (x, y, w, h, fundo, dentro) => `<g transform="translate(${x} ${y})" filter="url(#sb)"><rect width="${w}" height="${h}" fill="${fundo}"/><rect width="${w}" height="${h}" filter="url(#papel)" opacity=".4" style="mix-blend-mode:soft-light"/>${dentro}</g>`;
const tx = (x, y, tam, cor, t, f = TIT, extra = '') => `<text x="${x}" y="${y}" font-family="${f}" font-weight="900" font-size="${tam}" fill="${cor}" ${extra}>${t}</text>`;
const so = (x, y, tam, cor, t, w = 600) => `<text x="${x}" y="${y}" font-family="Sora" font-weight="${w}" font-size="${tam}" fill="${cor}">${t}</text>`;
const m = 'text-anchor="middle"', am = '#ffd21f', vinho = '#6d030b';
// ícones de linha, todos na mesma grade de 24 e no mesmo traço
const IC = {
  documento: '<rect x="2" y="4.5" width="20" height="15" rx="2.2"/><circle cx="8" cy="10.3" r="2.1"/><path d="M4.8 16c.5-1.7 1.7-2.5 3.2-2.5s2.7.8 3.2 2.5M14.5 9.5h4.3M14.5 13.5h3.2"/>',
  onibus: '<rect x="4" y="2.8" width="16" height="15.6" rx="2.6"/><path d="M4 12h16M7.5 18.4v2.4M16.5 18.4v2.4M1.7 7.5v3.2M22.3 7.5v3.2M7.7 15.2h.9M15.4 15.2h.9M9.5 5.6h5"/>',
  volta: '<path d="M17 2l4 4-4 4M3 11v-1a4 4 0 0 1 4-4h14M7 22l-4-4 4-4M21 13v1a4 4 0 0 1-4 4H3"/>',
  pode: '<circle cx="12" cy="12" r="10.3"/><path d="M7.2 12.4l3.3 3.3 6.4-7"/>',
  proibido: '<circle cx="12" cy="12" r="10.3"/><path d="M4.8 4.8l14.4 14.4"/><rect x="6.8" y="9.2" width="10.4" height="7.6" rx="1.2"/><path d="M9.8 9.2V7.3h4.4v1.9"/>' };
const icone = (n, x, y, tam) => `<g transform="translate(${x} ${y}) scale(${tam / 24})" fill="none" stroke="${am}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${IC[n]}</g>`;
const item = (x, ic, t, a, b = '') => icone(ic, x, 984, 54) + tx(x + 68, 1008, 34, '#fff', t) + so(x + 68, 1034, 20.5, '#ffe9dc', a) + (b ? so(x + 68, 1057, 20.5, '#ffe9dc', b) : '');
const mao = `@font-face{font-family:Mao;src:url(data:font/woff;base64,${fs.readFileSync(path.join(__dirname, 'manuscrita.woff')).toString('base64')})}`;
// linha orgânica que entra no A e sai do s: [x, y, espessura], curva suave com largura variável
const ENTRA = [[-60, 268, 7], [0, 296, 8], [58, 317, 8.5], [120, 321, 8], [170, 309, 6.8], [195, 291, 6], [190, 273, 5.8], [173, 270, 6], [159, 283, 7], [162, 304, 8.2], [188, 318, 8.6], [235, 317, 8], [300, 303, 6.6], [355, 303, 7], [405, 312, 8.2], [440, 309, 8.6], [456, 303.5, 8], [468, 297, 7]];
const SAI = [[941, 294.5, 7.5], [950, 285.5, 8.2], [968, 269, 8], [993, 256, 6.8], [1024, 253, 6.5], [1060, 263, 7.5], [1120, 292, 8.5]];
const linha = (P) => {
  const cr = (a, b, c, d, t) => .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3);
  const pts = [];
  for (let i = 0; i < P.length - 1; i++) for (let k = 0; k < 24; k++) {
    const q = [P[Math.max(i - 1, 0)], P[i], P[i + 1], P[Math.min(i + 2, P.length - 1)]];
    pts.push([0, 1, 2].map((j) => cr(q[0][j], q[1][j], q[2][j], q[3][j], k / 24)));
  }
  pts.push(P[P.length - 1]);
  // um círculo por ponto + quadriláteros entre eles: sem falhas nem no laço
  let d = '';
  pts.forEach(([x, y, w], i) => {
    const R = w / 2; d += `M${(x - R).toFixed(2)} ${y.toFixed(2)}a${R} ${R} 0 1 1 ${w} 0a${R} ${R} 0 1 1 ${-w} 0Z`;
    if (!i) return;
    const [a, b, v] = pts[i - 1], L = Math.hypot(x - a, y - b) || 1, nx = -(y - b) / L, ny = (x - a) / L;
    d += `M${a + nx * v / 2} ${b + ny * v / 2}L${a - nx * v / 2} ${b - ny * v / 2}L${x - nx * R} ${y - ny * R}L${x + nx * R} ${y + ny * R}Z`;
  });
  return d;
};
const passo = contatos.length > 2 ? 262 : 385;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350" viewBox="0 0 1080 1350"><defs><style>${FACES}${mao}</style>
  <linearGradient id="v" x1="0" x2="1"><stop offset="0" stop-color="#c50d16"/><stop offset="1" stop-color="#ee2a2c"/></linearGradient>
  <linearGradient id="o" x1="0" x2="1"><stop offset="0" stop-color="#ffc400"/><stop offset="1" stop-color="#ffdb2e"/></linearGradient>
  <linearGradient id="tl" gradientUnits="userSpaceOnUse" x1="30" y1="150" x2="830" y2="20"><stop offset="0" stop-color="#6d030b"/><stop offset=".5" stop-color="#b30a14"/><stop offset="1" stop-color="#f0202a"/></linearGradient>
  <linearGradient id="to" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#ffa800"/><stop offset=".5" stop-color="#ffcc12"/><stop offset="1" stop-color="#ffe65a"/></linearGradient>
  <linearGradient id="tv" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a3060f"/><stop offset="1" stop-color="#f4333a"/></linearGradient>
  <linearGradient id="az" gradientUnits="userSpaceOnUse" x1="30" y1="0" x2="345" y2="0"><stop offset="0" stop-color="#00cfc4"/><stop offset=".5" stop-color="#0098f0"/><stop offset="1" stop-color="#0044ff"/></linearGradient>
  <linearGradient id="ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a4f8f" stop-opacity=".45"/><stop offset="1" stop-color="#0a4f8f" stop-opacity="0"/></linearGradient>
  <linearGradient id="chao" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6d030b" stop-opacity="0"/><stop offset=".12" stop-color="#6d030b" stop-opacity=".45"/><stop offset=".26" stop-color="#6d030b" stop-opacity=".97"/><stop offset=".32" stop-color="#6d030b"/><stop offset="1" stop-color="#50020a"/></linearGradient>
  <filter id="sb" x="-10%" y="-30%" width="120%" height="180%"><feDropShadow dy="8" stdDeviation="8" flood-color="#200003" flood-opacity=".42"/></filter>
  <filter id="sm" filterUnits="userSpaceOnUse" x="-60" y="180" width="1200" height="220"><feDropShadow dy="4" stdDeviation="5" flood-color="#0b2a4a" flood-opacity=".9"/></filter>
  <filter id="papel" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency=".018 .035" numOctaves="4" seed="3"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncR type="linear" slope="2.4" intercept="-.7"/><feFuncG type="linear" slope="2.4" intercept="-.7"/><feFuncB type="linear" slope="2.4" intercept="-.7"/><feFuncA type="linear" slope="0" intercept="1"/></feComponentTransfer></filter></defs>
  <rect width="1080" height="1350" fill="#5a020a"/>
  <image href="${foto}" x="0" y="-114" width="1080" height="1350"/>
  <rect width="1080" height="330" fill="url(#ceu)"/>
  <rect y="748" width="1080" height="602" fill="url(#chao)"/>
  <g transform="translate(75.6 -4) scale(.86) rotate(-2.6 540 160)">
    ${tarja(120, 122, 860, 158, 'url(#to)', tx(430, 136, 158, 'url(#tl)', 'POSSE DO LULA', 'G75', m + ' textLength="800" lengthAdjust="spacingAndGlyphs"'))}
    ${tarja(84, 26, 480, 108, 'url(#tv)', tx(240, 92, 106, '#fff', 'CARAVANA', TIT, m))}
    ${tarja(552, 34, 372, 92, '#fff', tx(186, 80, 92, 'url(#az)', 'ALAGOAS', TIT, m))}
  </g>
  <g filter="url(#sm)" fill="#fff">
    <g transform="translate(75.6 -4) scale(.86) rotate(-2.6 540 160)"><text x="1004" y="381" text-anchor="end" font-family="Mao" font-size="112">em Brasília</text></g>
    <path d="${linha(ENTRA)}"/><path d="${linha(SAI)}"/>
  </g>
  <g transform="translate(0 -38) rotate(-2.6 540 870)">
    ${tarja(-40, 822, 800, 82, 'url(#v)', tx(110, 62, 57, '#fff', 'SAÍDA: DOMINGO, 3 DE JANEIRO', TIT, 'textLength="650" lengthAdjust="spacingAndGlyphs"'))}
    ${tarja(760, 822, 380, 82, 'url(#o)', tx(150, 67, 72, '#8f0710', '10H', 'G75', m))}
    ${tarja(110, 904, 800, 56, '#fff3da', tx(26, 43, 41, vinho, 'SEDE DO PT ALAGOAS') + `<rect x="350" y="12" width="2" height="32" fill="${vinho}" opacity=".5"/>` + so(368, 37, 23, vinho, 'R. França Morel, 63, Centro, Maceió'))}
  </g>
  <g transform="translate(0 -32)">
  ${item(70, 'documento', 'DOCUMENTO COM FOTO', 'Leve o original.')}
  ${item(450, 'onibus', 'NO EMBARQUE', 'Chegue antes das 10h.', 'Use o cinto.')}
  ${item(772, 'volta', 'BATE E VOLTA', 'Posse dia 5/1', 'e retorno.')}
  <rect x="70" y="1070" width="940" height="88" fill="none" stroke="${am}" stroke-width="3"/>
  <rect x="446" y="1082" width="2" height="64" fill="${am}" opacity=".55"/>
  ${icone('pode', 84, 1091, 46)}${tx(142, 1102, 27.5, am, 'PODE LEVAR LANCHE E ÁGUA')}
  ${so(142, 1126, 18.5, '#fff', 'Lanche em saco transparente,')}${so(142, 1148, 18.5, '#fff', 'água em garrafa transparente.')}
  ${icone('proibido', 462, 1091, 46)}${tx(520, 1103, 30, am, 'NÃO ENTRAM NA ESPLANADA')}
  ${so(520, 1126, 18.5, '#fff', 'Mala, cooler, bandeira, mastro, spray, bebida')}${so(520, 1148, 18.5, '#fff', 'alcoólica, garrafa térmica, de vidro ou metal.')}
  <rect x="68.5" y="1157" width="943" height="35" fill="${am}"/>
  ${tx(540, 1184.5, 28, '#6d030b', 'CUSTOS DURANTE A VIAGEM: POR CONTA DE CADA PASSAGEIRO(A)', TIT, m)}
  </g>
  <g>${tarja(-10, 1172, 1100, 60, '#fff3da', tx(80, 46, 42, vinho, 'REUNIÃO VIRTUAL') + `<rect x="358" y="12" width="2" height="38" fill="${vinho}" opacity=".5"/>` + tx(378, 46, 42, '#d3101a', 'QUARTA, 30 DE DEZEMBRO') + `<rect x="886" width="214" height="60" fill="url(#v)"/>` + tx(980, 50, 54, '#fff', '18H', 'G75', m))}</g>
  ${so(70, 1260, 21, am, 'Informações pelo WhatsApp', 800)}
  ${contatos.map(([n, t], i) => so(70 + i * passo, 1289, 20, '#fff', n) + tx(70 + i * passo, 1325, contatos.length > 2 ? 35 : 39, '#fff', t)).join('')}
  <image href="${logo}" x="862" y="1236" width="148" height="103"/>
</svg>`;
(async () => { const br = await chromium.launch(), p = await br.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 2 });
  await p.setContent('<body style="margin:0">' + svg); await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: process.env.SAIDA || path.join(__dirname, 'card.png') }); await br.close(); })();
