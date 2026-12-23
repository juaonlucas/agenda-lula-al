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
const tr = `fill="none" stroke="${C.verm}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"`;
const ICO = {
  data: `<g ${tr}><rect x="-20" y="-16" width="40" height="36" rx="6"/><path d="M-20 -4H20M-10 -23V-11M10 -23V-11"/></g>`,
  hora: `<g ${tr}><circle r="21"/><path d="M0 -12V1L9 7"/></g>`,
  local: `<g ${tr}><path d="M0 23C-13 7 -18 0 -18 -7A18 18 0 0 1 18 -7C18 0 13 7 0 23Z"/><circle cy="-7" r="6"/></g>`,
};
const quadro = (x, w, ico, rot, valor, linhas) => SB(`<g transform="translate(${x} 1046)"><rect width="${w}" height="138" rx="22" fill="${C.creme}"/>` +
  `<g transform="translate(${valor ? 43 : 46} ${valor ? 38 : 69}) scale(${valor ? .8 : 1})">${ico}</g>` +
  (valor ? `<text x="72" y="51" font-family="${TIT}" font-weight="900" font-size="37" fill="${C.verm}">${rot}</text><text x="24" y="122" font-family="${TIT}" font-weight="900" font-size="68" fill="${C.tinta}">${valor}</text>`
    : `<text x="84" y="54" font-family="${TIT}" font-weight="900" font-size="41" fill="${C.verm}">${rot}</text>` + linhas.map((l, i) => `<text x="84" y="${88 + i * 32}" font-family="Sora" font-weight="600" font-size="26" fill="${C.tinta}">${l}</text>`).join('')) + '</g>');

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
  // quadros de informação
  quadro(62, 226, ICO.data, 'SÁBADO', '26/12') + quadro(304, 226, ICO.hora, 'HORÁRIO', '15H') +
  quadro(546, 472, ICO.local, 'ASSOCIAÇÃO COMERCIAL', null, ['Rua Sá e Albuquerque,', '467, Jaraguá']) +
  // rodapé
  `<image href="${logo}" x="62" y="1202" width="166" height="116"/>` +
  `<g transform="translate(1018 1260)"><rect x="-500" y="-32" width="500" height="64" rx="32" fill="none" stroke="#fff" stroke-width="3"/><text x="-250" y="14" text-anchor="middle" font-family="${TIT}" font-weight="900" font-size="38" fill="#fff">VENHA DE BRANCO OU VERMELHO</text></g>`);
(async () => { const br = await chromium.launch(), p = await br.newPage({ viewport: { width: 1080, height: 1350 } });
  await p.setContent(card); await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: path.join(__dirname, 'card.png') }); await br.close(); })();
