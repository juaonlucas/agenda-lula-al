// Card do pronunciamento de Natal do presidente Lula: feed (1080x1350) e Stories (1080x1920). Uso: node gerar.js
// Foto: Ricardo Stuckert/PR, pronunciamento de Natal de 2025, via Agência Gov (reprodução livre citando a fonte). Sem alteração na pessoa.
const fs = require('fs'), path = require('path');
const base = path.join(__dirname, '../2026-12-presentes');
const lib = fs.readFileSync(path.join(base, 'gerar.js'), 'utf8').split('const slides = [')[0];
const { chromium, TIT, FACES, logo } = new Function('require', '__dirname', 'process', lib + ';return { chromium, TIT, FACES, logo };')(require, base, process);
const foto = 'data:image/jpeg;base64,' + fs.readFileSync(path.join(__dirname, 'foto-stuckert-pr.jpg')).toString('base64');
const tarja = (x, y, w, h, fundo, dentro) => `<g transform="translate(${x} ${y})" filter="url(#sb)"><rect width="${w}" height="${h}" fill="${fundo}"/><rect width="${w}" height="${h}" filter="url(#papel)" opacity=".5" style="mix-blend-mode:soft-light"/>${dentro}</g>`;
const tx = (x, y, tam, cor, t, f = TIT, extra = '') => `<text x="${x}" y="${y}" font-family="${f}" font-weight="900" font-size="${tam}" fill="${cor}" ${extra}>${t}</text>`;
const m = 'text-anchor="middle"';
function card(H, k, fx, fy, ty, ly) {
  const hf = 2377 * k;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="${H}" viewBox="0 0 1080 ${H}"><defs><style>${FACES}</style>
  <linearGradient id="v" x1="0" x2="1"><stop offset="0" stop-color="#c50d16"/><stop offset="1" stop-color="#ee2a2c"/></linearGradient>
  <linearGradient id="o" x1="0" x2="1"><stop offset="0" stop-color="#ffc400"/><stop offset="1" stop-color="#ffdb2e"/></linearGradient>
  <linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a020a" stop-opacity="0"/><stop offset=".45" stop-color="#5a020a" stop-opacity=".3"/><stop offset=".75" stop-color="#5a020a" stop-opacity=".88"/><stop offset=".93" stop-color="#4a0008"/><stop offset="1" stop-color="#3a0006"/></linearGradient>
  <filter id="sb" x="-10%" y="-30%" width="120%" height="180%"><feDropShadow dy="9" stdDeviation="9" flood-color="#200003" flood-opacity=".5"/></filter>
  <linearGradient id="gt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a0006"/><stop offset=".25" stop-color="#3a0006" stop-opacity=".8"/><stop offset=".6" stop-color="#3a0006" stop-opacity=".25"/><stop offset="1" stop-color="#3a0006" stop-opacity="0"/></linearGradient><filter id="papel" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency=".018 .035" numOctaves="4" seed="3"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncR type="linear" slope="2.4" intercept="-.7"/><feFuncG type="linear" slope="2.4" intercept="-.7"/><feFuncB type="linear" slope="2.4" intercept="-.7"/><feFuncA type="linear" slope="0" intercept="1"/></feComponentTransfer></filter></defs>
  <rect width="1080" height="${H}" fill="#3a0006"/>
  <image href="${foto}" x="${fx}" y="${fy}" width="${3600 * k}" height="${hf}"/>
  ${fy > 0 ? `<rect y="${fy - 1}" width="1080" height="300" fill="url(#gt)"/>` : ''}
  <rect y="${fy + hf - 420}" width="1080" height="421" fill="url(#b)"/>
  <g transform="translate(0 ${ty}) rotate(-2.6 540 200)">
    ${tarja(234, 104, 612, 168, 'url(#o)', tx(306, 144, 166, '#8f0710', 'DE NATAL', 'G75', m))}
    ${tarja(176, 0, 728, 116, 'url(#v)', tx(364, 95, 104, '#fff', 'PRONUNCIAMENTO', TIT, m))}
    ${tarja(176, -56, 330, 60, '#5a020a', tx(165, 45, 44, '#fff', 'PRESIDENTE LULA', TIT, m))}
    ${tarja(-60, 288, 752, 92, 'url(#v)', tx(406, 71, 70, '#fff', 'HOJE, 24 DE DEZEMBRO', TIT, m))}
    ${tarja(692, 288, 460, 92, '#fff3da', tx(194, 75, 80, '#8f0710', '20H30', 'G75', m))}
  </g>
  <text x="80" y="${ly + 62}" font-family="Sora" font-weight="600" font-size="31" fill="#fff">Assista em rede nacional<tspan x="80" dy="42" font-weight="800" fill="#ffd21f">de rádio e televisão</tspan></text>
  <image href="${logo}" x="838" y="${ly}" width="172" height="120"/>
  <text x="${H > 1500 ? 80 : 1062}" y="${H > 1500 ? ly + 148 : 30}" ${H > 1500 ? '' : 'text-anchor="end"'} font-family="Sora" font-weight="600" font-size="17" fill="#fff" style="text-shadow:0 0 5px #000,0 1px 3px #000">Foto: Ricardo Stuckert/PR</text></svg>`;
}
(async () => { const br = await chromium.launch();
  await Promise.all([['feed', 1350, card(1350, .47, -255, -50, 826, 1206)], ['stories', 1920, card(1920, .565, -416, 150, 1172, 1590)]].map(async ([n, h, svg]) => {
    const p = await br.newPage({ viewport: { width: 1080, height: h }, deviceScaleFactor: 2 });
    await p.setContent('<body style="margin:0">' + svg); await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(__dirname, n + '.png') }); }));
  await br.close(); })();
