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

const CLA = { w: 600, base: 1016, x: 62, y: 33, lu: 353, prop: 387 / 353 };
// utilitários (data, hora, local, traje): blocos tipográficos sobrepostos, sem ícones
const vinho = '#4a0008';
const tarja = (x, y, w, h, fundo, cor, t, tam, giro = 0, r = 12) => SB(`<g transform="translate(${x} ${y}) rotate(${giro})"><rect width="${w}" height="${h}" rx="${r}" fill="${fundo}"/><text x="${w / 2}" y="${h / 2 + tam * .365}" text-anchor="middle" font-family="${TIT}" font-weight="900" font-size="${tam}" fill="${cor}">${t}</text></g>`, 'sbl');
const adesivo = (x, y, tam, t, cor, borda) => { const tx = (dy, extra) => `<text x="${x}" y="${y + dy}" font-family="G75" font-weight="900" font-size="${tam}" letter-spacing="-.005em" ${extra}>${t}</text>`;
  return [12, 9, 6, 3, 0].map(d => tx(d, `fill="${vinho}" stroke="${vinho}" stroke-width="${borda}" stroke-linejoin="round"`)).join('') + tx(0, `fill="${cor}"`); };

const card = pagina(C.verm, C.vermE, '#ff6a3c',
  BR(600, 620, 560, '#ffc233', .85) + `<g transform="translate(0 -60)">${fita(-90, 90)}</g>` +
  // chamada
  G(540, 54, .92, 0, S(P('M-262 0H262Q276 0 276 14V56Q276 70 262 70H-262Q-276 70 -276 56V14Q-276 0 -262 0Z'), C.ouro, C.ouroE, 20, null, .8, .5) + T(0, 51, 46, C.tinta, 'CONVOCAÇÃO DA MILITÂNCIA')) +
  // título
  SB(`<g transform="translate(84 264) rotate(-4) skewX(-9)">${bloco3d(0, 0, 108, TIT, 'GRAVAÇÃO DO VÍDEO DE', '#7a0510', 8, -.008)}${bloco3d(6, 188, 246, 'G75', 'ANO NOVO', '#e09a00', 14)}</g>`, 'sbt') +
  // estrelas
  SB(img('estrela-dourada', 972, 800, 160), 'sbl') +
  SB(`<g transform="translate(1080 0) scale(-1 1)">${img('estrela-dourada', 980, 930, 130)}</g>`, 'sbl') +
  // claquete flutuando, com o convite impresso nela (medidas na escala da imagem original, 480px)
  `<ellipse cx="560" cy="1022" rx="270" ry="20" fill="#2a0003" opacity=".7" filter="url(#mancha)"/>` +
  SB('<g transform="rotate(2 540 700)">' + img('claquete', 540, CLA.base, CLA.w) + `<g transform="translate(${540 - CLA.w / 2} ${CLA.base - CLA.w * CLA.prop}) scale(${CLA.w / CLA.lu}) translate(${-CLA.x} ${-CLA.y})" fill="#fff" text-anchor="middle" font-family="${TIT}" font-weight="900">` +
    `<text transform="translate(235 303) skewY(-3.7)" font-size="33">SEM MEDO DE SER FELIZ</text><text transform="translate(130 254.500) skewY(-4.6)" font-size="17.5" fill="${C.ouro}">VEM CANTAR</text></g></g>`, 'foto') +
  // base
  `<defs><filter id="mancha" x="-50%" y="-200%" width="200%" height="500%"><feGaussianBlur stdDeviation="22"/></filter><linearGradient id="base" x1="0" y1="0" x2="0" y2="1">${degrade}<stop offset="1" stop-color="${fim}"/></linearGradient></defs><rect x="0" y="925" width="1080" height="425" fill="url(#base)"/>` +
  // utilitários
  `<defs><linearGradient id="gOuro" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3c4"/><stop offset=".48" stop-color="#ffd84a"/><stop offset=".5" stop-color="#ffc40f"/><stop offset="1" stop-color="#ffae00"/></linearGradient><linearGradient id="gVerm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff3a2e"/><stop offset="1" stop-color="#c80d16"/></linearGradient></defs>` +
  SB(`<g transform="translate(0 0) rotate(-4 260 1130) skewX(0)"><g transform="translate(236 0) skewX(-9)">${adesivo(24, 1190, 166, '26/12', 'url(#gOuro)', 26)}</g></g>`) +
  tarja(70, 1030, 176, 54, '#fff', C.verm, 'SÁBADO', 44, -4) +
  tarja(330, 1180, 164, 62, 'url(#gVerm)', '#fff', 'ÀS 15H', 50, -4) +
  SB(`<rect x="530" y="1070" width="488" height="134" rx="26" fill="#fff"/>`) +
  tarja(546, 1036, 456, 70, 'url(#gVerm)', '#fff', 'ASSOCIAÇÃO COMERCIAL', 46, 0, 16) +
  `<text x="774" y="1149" text-anchor="middle" font-family="Sora" font-weight="600" font-size="24" fill="${C.tinta}">Rua Sá e Albuquerque, 467, Jaraguá</text>` +
  tarja(580, 1176, 388, 54, C.ouro, C.tinta, 'VENHA DE BRANCO OU VERMELHO', 30, 0, 25) +
  // rodapé
  `<image href="${logo}" x="468" y="1236" width="144" height="100"/>`);
(async () => { const br = await chromium.launch(), p = await br.newPage({ viewport: { width: 1080, height: 1350 } });
  await p.setContent(card); await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: path.join(__dirname, 'card.png') }); await br.close(); })();
