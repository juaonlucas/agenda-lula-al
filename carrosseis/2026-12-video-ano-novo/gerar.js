// Card da gravação do vídeo de Ano Novo (1080x1350). Uso: node gerar.js
// Reaproveita as fontes, os efeitos e o título 3D do carrossel ../2026-12-presentes/gerar.js
const fs = require('fs'), path = require('path');
const base = path.join(__dirname, '../2026-12-presentes');
const lib = fs.readFileSync(path.join(base, 'gerar.js'), 'utf8').split('const slides = [')[0];
const { chromium, C, TIT, IMG, S, P, G, T, pagina, BR, SB, DF, fita, bloco3d, luzes, logo, chao } =
  new Function('require', '__dirname', 'process', lib + ';return { chromium, C, TIT, IMG, S, P, G, T, pagina, BR, SB, DF, fita, bloco3d, luzes, logo, chao };')(require, base, process);
const img = (n, ...a) => IMG('../../2026-12-video-ano-novo/' + n, ...a);
const meio = (y, tam, cor, t, extra = '') => `<text x="540" y="${y}" text-anchor="middle" font-family="${TIT}" font-weight="900" font-size="${tam}" fill="${cor}" ${extra}>${t}</text>`;
const escuro = '#8f0712', fim = '#5a020a';
const degrade = [[0, 0], [.07, .06], [.14, .22], [.21, .5], [.27, .78], [.32, .94], [.36, 1]].map(([o, a]) => `<stop offset="${o}" stop-color="${escuro}" stop-opacity="${a}"/>`).join('');

const card = pagina(C.verm, C.vermE, '#ff6a3c',
  BR(600, 620, 560, '#ffc233', .85) + `<g transform="translate(0 -60)">${fita(-90, 90)}</g>` +
  // chamada
  G(540, 62, 1, 0, S(P('M-262 0H262Q276 0 276 14V56Q276 70 262 70H-262Q-276 70 -276 56V14Q-276 0 -262 0Z'), C.ouro, C.ouroE, 20, null, .8, .5) + T(0, 51, 46, C.tinta, 'CONVOCAÇÃO DA MILITÂNCIA')) +
  // título
  SB(`<g transform="translate(84 286) rotate(-4) skewX(-9)">${bloco3d(0, 0, 108, TIT, 'GRAVAÇÃO DO VÍDEO DE', '#7a0510', 8, -.008)}${bloco3d(6, 188, 246, 'G75', 'ANO NOVO', '#e09a00', 14)}</g>`, 'sbt') +
  // etiqueta
  `<path d="M176 470C164 494 194 514 186 540" fill="none" stroke="${C.ouro}" stroke-width="6" stroke-linecap="round"/>` +
  SB(G(186, 550, .84, -6, S(P('M-48 -48H48L150 45V250Q150 272 128 272H-128Q-150 272 -150 250V45Z'), C.creme, C.cremeE, 45) + `<circle r="17" fill="${C.verm}"/>` + T(0, 88, 54, C.verm, 'VEM CANTAR') + `<text x="0" y="168" font-family="G50" font-weight="900" font-size="80" letter-spacing=".025em" fill="${C.verm}" text-anchor="middle">SEM MEDO</text>` + T(0, 236, 58, C.verm, 'DE SER FELIZ'))) +
  // estrela e câmera
  SB(img('estrela-dourada', 1008, 872, 156), 'sbl') +
  SB(img('camera', 640, 898, 535), 'foto') +
  // base
  `<defs><linearGradient id="base" x1="0" y1="0" x2="0" y2="1">${degrade}<stop offset="1" stop-color="${fim}"/></linearGradient></defs><rect x="0" y="720" width="1080" height="630" fill="url(#base)"/>` +
  meio(1000, 114, C.ouro, 'SÁBADO 26/12 ÀS 15H') + meio(1104, 80, '#fff', 'ASSOCIAÇÃO COMERCIAL') +
  `<text x="540" y="1150" text-anchor="middle" font-family="Sora" font-weight="600" font-size="31" fill="#fff">Rua Sá e Albuquerque, 467, Jaraguá</text>` +
  `<image href="${logo}" x="80" y="1172" width="182" height="127"/>` +
  `<g transform="translate(1000 1236)"><rect x="-520" y="-32" width="520" height="64" rx="32" fill="none" stroke="#fff" stroke-width="3.5"/><text x="-260" y="15" text-anchor="middle" font-family="${TIT}" font-weight="900" font-size="39" fill="#fff">VENHA DE BRANCO OU VERMELHO</text></g>`);
(async () => { const br = await chromium.launch(), p = await br.newPage({ viewport: { width: 1080, height: 1350 } });
  await p.setContent(card); await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: path.join(__dirname, 'card.png') }); await br.close(); })();
