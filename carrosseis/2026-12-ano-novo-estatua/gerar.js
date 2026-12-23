// Card "Ano Novo" com estátua cantora: fundo vermelho, título gigante em degradê, estátua na frente e
// "Sem Medo de Ser Feliz" em estilo adesivo. Uso: node gerar.js
const fs = require('fs'), path = require('path');
const base = path.join(__dirname, '../2026-12-presentes');
const lib = fs.readFileSync(path.join(base, 'gerar.js'), 'utf8').split('const slides = [')[0];
const { chromium, TIT, IMG, pagina, logo } =
  new Function('require', '__dirname', 'process', lib + ';return { chromium, TIT, IMG, pagina, logo };')(require, base, process);
const img = (n, ...a) => IMG('../../2026-12-ano-novo-estatua/' + n, ...a);
const vinho = '#5e0309';
// texto ajustado a uma largura exata
const T = (x, y, w, tam, fonte, cor, t, extra = '') => `<text x="${x}" y="${y}" font-family="${fonte}" font-weight="900" font-size="${tam}" fill="${cor}" textLength="${w}" lengthAdjust="spacingAndGlyphs" ${extra}>${t}</text>`;
const g = (t, d) => `<g transform="${t}">${d}</g>`;
// adesivo: contorno grosso com sombra + rosto em degradê + brilho em cima
const adesivo = (x, y, w, tam, cor, t) => T(x, y, w, tam, 'G75', cor, t);
const linhas = cor => adesivo(0, 0, 372, 134, cor[0], 'SEM MEDO') + adesivo(24, 122, 520, 134, cor[1], 'DE SER FELIZ');

const arte = pagina('#e0121d', '#8f0411', '#ff4a35', `<defs>
  <style>@font-face{font-family:Pincel;src:url(data:font/ttf;base64,${fs.readFileSync(path.join(__dirname, 'pincel.ttf')).toString('base64')})}</style>
  <linearGradient id="gTit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3a0"/><stop offset=".45" stop-color="#ffd21f"/><stop offset="1" stop-color="#ff9d0a"/></linearGradient>
  <linearGradient id="gA" x1="0" y1="0" x2="0" y2="1"><stop offset=".2" stop-color="#fff"/><stop offset="1" stop-color="#ffd9c9"/></linearGradient>
  <linearGradient id="gB" x1="0" y1="0" x2="0" y2="1"><stop offset=".2" stop-color="#ffe75a"/><stop offset="1" stop-color="#ffa90f"/></linearGradient>
  <linearGradient id="gMold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffb08f"/><stop offset=".5" stop-color="#ff6a55" stop-opacity=".45"/><stop offset="1" stop-color="#ffb08f"/></linearGradient>
  <radialGradient id="halo"><stop offset="0" stop-color="#ff7a52" stop-opacity=".85"/><stop offset="1" stop-color="#ff7a52" stop-opacity="0"/></radialGradient>
  <filter id="estatua" x="-25%" y="-15%" width="160%" height="140%" color-interpolation-filters="sRGB"><feComponentTransfer in="SourceGraphic" result="c"><feFuncR type="table" tableValues=".26 .62 .87 1 1"/><feFuncG type="table" tableValues="0 .13 .4 .7 .95"/><feFuncB type="table" tableValues=".03 .1 .29 .55 .84"/></feComponentTransfer>
    <feGaussianBlur in="SourceAlpha" stdDeviation="26"/><feOffset dx="26" dy="26"/><feColorMatrix values="0 0 0 0 .25  0 0 0 0 0  0 0 0 0 .02  0 0 0 .7 0" result="s"/><feMerge><feMergeNode in="s"/><feMergeNode in="c"/></feMerge></filter>
  <filter id="copia" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feComponentTransfer result="c"><feFuncR type="table" tableValues=".3 .62 .84 .95 1"/><feFuncG type="table" tableValues="0 .12 .32 .52 .7"/><feFuncB type="table" tableValues=".03 .1 .26 .43 .58"/></feComponentTransfer><feGaussianBlur stdDeviation="1.2"/></filter>
  <filter id="solta" x="-40%" y="-40%" width="200%" height="200%"><feDropShadow dx="18" dy="28" stdDeviation="18" flood-color="#3a0006" flood-opacity=".55"/></filter>
  <filter id="longe" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="4"/></filter><filter id="perto" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="10"/></filter>
  <filter id="tit" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="14" stdDeviation="14" flood-color="#4a0008" flood-opacity=".45"/></filter>
  <filter id="grao" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="5"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope="0" intercept="1"/></feComponentTransfer></filter>
  <radialGradient id="vin" cx=".5" cy=".45" r=".8"><stop offset=".55" stop-color="#3a0008" stop-opacity="0"/><stop offset="1" stop-color="#3a0008" stop-opacity=".6"/></radialGradient></defs>` +
  // letras gigantes quase invisíveis no fundo
  `<g opacity=".07" fill="#3a0008">${T(-60, 640, 1200, 760, 'G50', '#3a0008', '2027')}${T(-60, 1330, 1200, 760, 'G50', '#3a0008', '2027')}</g>` +
  `<ellipse cx="540" cy="640" rx="520" ry="430" fill="url(#halo)"/>` +
  // moldura fina, aberta para a logo
  `<path d="M420 1262H146A46 46 0 0 1 100 1216V104A46 46 0 0 1 146 58H934A46 46 0 0 1 980 104V1216A46 46 0 0 1 934 1262H660" fill="none" stroke="url(#gMold)" stroke-width="2.5"/>` +
  // título
  `<g filter="url(#tit)">${T(150, 160, 780, 74, 'G125', '#fff', 'GRAVAÇÃO DO VÍDEO DE')}${g('translate(150 470) scale(1 1.12)', T(0, 0, 780, 340, 'G50', 'url(#gTit)', 'ANO NOVO'))}</g>` +
  // cópias e estátua principal
  `<g filter="url(#copia)">${img('estatua', 300, 1000, 290)}${g('translate(1080 0) scale(-1 1)', img('estatua', 300, 1000, 290))}</g>` +
  `<g filter="url(#estatua)">${img('estatua', 545, 1070, 500)}</g>` +
  // chamada pequena
  `<g filter="url(#tit)">${T(150, 545, 204, 54, TIT, '#fff', 'EI, SIMBORA')}${T(150, 597, 204, 54, 'G75', '#ffd21f', 'CANTAR?')}</g>` +
  // adesivo
  `<g transform="translate(236 902) rotate(-6) skewX(-8)"><g filter="url(#solta)" stroke="${vinho}" stroke-width="44" stroke-linejoin="round">${linhas([vinho, vinho])}</g>${linhas(['url(#gA)', 'url(#gB)'])}</g>` +
  // utilitários
  `<g filter="url(#tit)"><rect x="170" y="1052" width="560" height="74" fill="#fff"/><rect x="730" y="1052" width="180" height="74" fill="#ffc81f"/></g>` +
  T(194, 1110, 512, 56, TIT, '#c50d18', 'SÁBADO, 26 DE DEZEMBRO') + T(756, 1112, 128, 62, 'G75', vinho, '15H') +
  `<text x="540" y="1168" text-anchor="middle" font-family="Sora" font-size="24" fill="#fff"><tspan font-weight="800">Associação Comercial</tspan><tspan font-weight="600"> · Rua Sá e Albuquerque, 467, Jaraguá</tspan></text>` +
  `<text x="540" y="1216" text-anchor="middle" font-family="Pincel" font-size="40" letter-spacing="-.02em" fill="#ffe27a">Venha de branco ou vermelho</text>` +
  `<image href="${logo}" x="460" y="1226" width="160" height="112"/>` +
  // objetos em planos diferentes
  `<g filter="url(#solta)">${g('rotate(-14 30 90)', img('nota', 30, 160, 160))}${g('rotate(16 1010 1010)', img('nota', 1030, 1010, 150))}</g>` +
  `<g filter="url(#solta)">${img('estrela-dourada', 1010, 330, 150)}</g>` +
  `<g filter="url(#longe)">${img('estrela-dourada', 52, 700, 74)}</g>` +
  `<g filter="url(#perto)">${g('rotate(20 0 1290)', img('nota', 0, 1420, 250))}</g>` +
  // acabamento
  `<rect width="1080" height="1350" fill="url(#vin)" style="mix-blend-mode:multiply"/><rect width="1080" height="1350" filter="url(#grao)" opacity=".1" style="mix-blend-mode:overlay"/>`);
(async () => { const br = await chromium.launch(), p = await br.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 2 });
  await p.setContent(arte); await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: path.join(__dirname, 'card.png') }); await br.close(); })();
