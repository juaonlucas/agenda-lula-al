// Card de instruções da Caravana da Posse (1080x1350). Uso: CONTATOS='Nome|telefone;Nome|telefone' SAIDA=arquivo.png node gerar.js
// Os telefones entram só na hora de gerar: este repositório é público. onibus.png: ônibus em 3D com a foto oficial (Ricardo Stuckert/PR) plotada.
const fs = require('fs'), path = require('path');
const base = path.join(__dirname, '../2026-12-presentes');
const lib = fs.readFileSync(path.join(base, 'gerar.js'), 'utf8').split('const slides = [')[0];
const { chromium, TIT, FACES, logo } = new Function('require', '__dirname', 'process', lib + ';return { chromium, TIT, FACES, logo };')(require, base, process);
const contatos = (process.env.CONTATOS || 'Nome|(00) 00000-0000;Nome|(00) 00000-0000').split(';').map(c => c.split('|'));
const onibus = 'data:image/png;base64,' + fs.readFileSync(path.join(__dirname, 'onibus.png')).toString('base64');
const tarja = (x, y, w, h, fundo, dentro) => `<g transform="translate(${x} ${y})" filter="url(#sb)"><rect width="${w}" height="${h}" fill="${fundo}"/><rect width="${w}" height="${h}" filter="url(#papel)" opacity=".4" style="mix-blend-mode:soft-light"/>${dentro}</g>`;
const tx = (x, y, tam, cor, t, f = TIT, extra = '') => `<text x="${x}" y="${y}" font-family="${f}" font-weight="900" font-size="${tam}" fill="${cor}" ${extra}>${t}</text>`;
const so = (x, y, tam, cor, t, w = 600) => `<text x="${x}" y="${y}" font-family="Sora" font-weight="${w}" font-size="${tam}" fill="${cor}">${t}</text>`;
const m = 'text-anchor="middle"', am = '#ffd21f', vinho = '#6d030b';
const item = (x, y, t, a, b = '') => `<rect x="${x}" y="${y - 22}" width="7" height="${b ? 88 : 58}" fill="${am}"/>` + tx(x + 22, y + 4, 35, '#fff', t) + so(x + 22, y + 34, 20.5, '#ffe9dc', a) + (b ? so(x + 22, y + 61, 20.5, '#ffe9dc', b) : '');
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350" viewBox="0 0 1080 1350"><defs><style>${FACES}</style>
  <linearGradient id="v" x1="0" x2="1"><stop offset="0" stop-color="#c50d16"/><stop offset="1" stop-color="#ee2a2c"/></linearGradient>
  <linearGradient id="o" x1="0" x2="1"><stop offset="0" stop-color="#ffc400"/><stop offset="1" stop-color="#ffdb2e"/></linearGradient>
  <linearGradient id="ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b7fc0"/><stop offset=".6" stop-color="#4fbfe3"/><stop offset="1" stop-color="#ffe3a6"/></linearGradient>
  <radialGradient id="sol"><stop offset="0" stop-color="#fff3c4"/><stop offset=".4" stop-color="#ffd87a" stop-opacity=".6"/><stop offset="1" stop-color="#ffd87a" stop-opacity="0"/></radialGradient>
  <linearGradient id="chao" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a8242a"/><stop offset=".2" stop-color="#850812"/><stop offset="1" stop-color="#5a020a"/></linearGradient>
  <filter id="sb" x="-10%" y="-30%" width="120%" height="180%"><feDropShadow dy="8" stdDeviation="8" flood-color="#200003" flood-opacity=".42"/></filter>
  <filter id="papel" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency=".018 .035" numOctaves="4" seed="3"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncR type="linear" slope="2.4" intercept="-.7"/><feFuncG type="linear" slope="2.4" intercept="-.7"/><feFuncB type="linear" slope="2.4" intercept="-.7"/><feFuncA type="linear" slope="0" intercept="1"/></feComponentTransfer></filter></defs>
  <rect width="1080" height="640" fill="url(#ceu)"/><circle cx="800" cy="500" r="420" fill="url(#sol)"/>
  <rect y="600" width="1080" height="750" fill="url(#chao)"/>
  <g transform="rotate(-2.6 540 160)">
    ${tarja(120, 122, 860, 158, 'url(#o)', tx(430, 136, 158, '#8f0710', 'POSSE DO LULA', 'G75', m + ' textLength="800" lengthAdjust="spacingAndGlyphs"'))}
    ${tarja(70, 22, 660, 112, 'url(#v)', tx(330, 92, 102, '#fff', 'CARAVANA ALAGOAS', TIT, m + ' textLength="610" lengthAdjust="spacingAndGlyphs"'))}
    ${tarja(716, 62, 290, 64, '#5a020a', tx(145, 47, 41, '#fff', 'BRASÍLIA, 5/1', TIT, m))}
  </g>
  <image href="${onibus}" x="-10" y="262" width="1100" height="572"/>
  <g transform="rotate(-2.6 540 800)">
    ${tarja(-40, 742, 800, 88, 'url(#v)', tx(110, 66, 60, '#fff', 'SAÍDA: DOMINGO, 3 DE JANEIRO', TIT, 'textLength="660" lengthAdjust="spacingAndGlyphs"'))}
    ${tarja(760, 742, 380, 88, 'url(#o)', tx(150, 71, 76, '#8f0710', '10H', 'G75', m))}
    ${tarja(110, 830, 800, 62, '#fff3da', tx(26, 46, 42, vinho, 'SEDE DO PT ALAGOAS') + `<rect x="354" y="14" width="2" height="34" fill="${vinho}" opacity=".5"/>` + so(370, 40, 23, vinho, 'R. França Morel, 63, Centro, Maceió'))}
  </g>
  ${item(70, 948, 'DOCUMENTO COM FOTO', 'Leve o original. Sem ele,', 'não dá para embarcar.')}
  ${item(70, 1056, 'CRIANÇA OU ADOLESCENTE', 'Leve o documento. Sem os pais,', 'precisa de autorização de viagem.')}
  ${item(560, 948, 'NO EMBARQUE', 'Chegue antes das 10h. Mala com nome', 'e telefone e cinto sempre afivelado.')}
  ${item(560, 1056, 'NÃO ENTRAM NA ESPLANADA', 'Garrafas, cooler, mastro de bandeira', 'e bebida alcoólica.')}
  <g>${tarja(-10, 1148, 1100, 74, '#fff3da', tx(80, 52, 43, vinho, 'REUNIÃO VIRTUAL') + `<rect x="362" y="16" width="2" height="42" fill="${vinho}" opacity=".5"/>` + tx(382, 52, 43, '#d3101a', 'SEGUNDA, 28 DE DEZEMBRO') + `<rect x="886" width="214" height="74" fill="url(#v)"/>` + tx(980, 57, 58, '#fff', '18H', 'G75', m))}</g>
  ${so(70, 1256, 22, am, 'Informações pelo WhatsApp', 800)}
  ${contatos.map(([n, t], i) => so(70 + i * 385, 1286, 21, '#fff', n) + tx(70 + i * 385, 1326, 40, '#fff', t)).join('')}
  <image href="${logo}" x="862" y="1232" width="148" height="103"/>
  <text transform="translate(1070 700) rotate(-90)" font-family="Sora" font-weight="600" font-size="13" fill="#fff" opacity=".9">Foto: Ricardo Stuckert/PR</text></svg>`;
(async () => { const br = await chromium.launch(), p = await br.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 2 });
  await p.setContent('<body style="margin:0">' + svg); await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: process.env.SAIDA || path.join(__dirname, 'card.png') }); await br.close(); })();
