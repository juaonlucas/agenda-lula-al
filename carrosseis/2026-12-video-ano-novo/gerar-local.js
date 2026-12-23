// Versão do local: foto da Associação Comercial, com o título passando por trás do telhado. Uso: node gerar-local.js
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

// foto na escala do card (1086x1448 -> 1080 de largura)
const b64 = (n, t) => `data:image/${t};base64,${fs.readFileSync(path.join(__dirname, n)).toString('base64')}`;
const E = 1080 / 1086, DY = 0, foto = (n, t) => `<image href="${b64(n, t)}" x="0" y="${DY}" width="1080" height="1440"/>`;
// letreiro da fachada refeito (a foto recebida veio com as letras embaralhadas)
const letreiro = `<g transform="translate(0 ${DY}) scale(${E}) translate(431.5 693.5) rotate(-26.3)"><rect x="-97" y="-9" width="194" height="17.5" fill="url(#friso)" filter="url(#suave)"/><text y="4.3" text-anchor="middle" textLength="178" font-family="Liberation Sans,Arial,sans-serif" font-weight="700" font-size="12" fill="#3d2a1c">ASSOCIAÇÃO COMMERCIAL</text></g>`;

const card = pagina('#0a86a8', '#0a86a8', '#0a86a8',
  `<defs><filter id="amassado" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".006 .011" numOctaves="5" seed="4" result="n"/><feDiffuseLighting in="n" surfaceScale="3.6" lighting-color="#fff" result="l"><feDistantLight azimuth="235" elevation="58"/></feDiffuseLighting><feComposite in="l" in2="SourceAlpha" operator="in" result="t"/><feBlend in="SourceGraphic" in2="t" mode="multiply" result="m"/><feComponentTransfer in="m"><feFuncR type="linear" slope="1.16"/><feFuncG type="linear" slope="1.16"/><feFuncB type="linear" slope="1.16"/></feComponentTransfer></filter></defs><defs>
  <filter id="tarja" x="-10%" y="-100%" width="120%" height="320%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="17"/><feOffset dx="10" dy="20"/><feColorMatrix values="0 0 0 0 .2  0 0 0 0 .05  0 0 0 0 .02  0 0 0 .5 0" result="a"/><feGaussianBlur in="SourceAlpha" stdDeviation="3"/><feOffset dx="2" dy="4"/><feColorMatrix values="0 0 0 0 .15  0 0 0 0 .03  0 0 0 0 .02  0 0 0 .45 0" result="b"/><feMerge><feMergeNode in="a"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <filter id="suave" x="-5%" y="-20%" width="110%" height="140%"><feGaussianBlur stdDeviation=".7"/></filter><filter id="perto" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="9"/></filter><filter id="medio" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="2.5"/></filter><filter id="nevoa" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="40"/></filter>
  <style>@font-face{font-family:Pincel;src:url(data:font/ttf;base64,${fs.readFileSync(path.join(__dirname, 'pincel.ttf')).toString('base64')})}</style><linearGradient id="friso" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d3b189"/><stop offset="1" stop-color="#dcbd97"/></linearGradient>
  <linearGradient id="ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#016e8f"/><stop offset="1" stop-color="#016e8f"/></linearGradient>
  <linearGradient id="chao" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a0508" stop-opacity="0"/><stop offset=".45" stop-color="#2a0508" stop-opacity=".62"/><stop offset="1" stop-color="#1c0205" stop-opacity=".94"/></linearGradient>
  <filter id="sombraPredio" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur in="SourceAlpha" stdDeviation="16"/><feOffset dy="-8"/><feColorMatrix values="0 0 0 0 .12  0 0 0 0 .03  0 0 0 0 .02  0 0 0 .55 0"/></filter><clipPath id="soTitulo"><path d="M110 212H990V462H110Z" transform="translate(0 30) rotate(-2.5 540 280)"/></clipPath></defs>` +
  foto('local.jpg', 'jpeg') + letreiro +
  // luz do sol no céu, à esquerda
  `<ellipse cx="60" cy="640" rx="420" ry="330" fill="#ffe2a8" opacity=".16" filter="url(#nevoa)"/>` +
  SB(IMG('estrela', 1026, 600, 66), 'sbl') .replace('sbl', 'medio') +
  // título
  `<g transform="translate(0 -32) rotate(-2.5 540 280)">` +
    `<g transform="translate(0 62)"><g filter="url(#tarja)"><g filter="url(#amassado)">${caixa(110, 212, 880, 250, ouro, `<text x="440" y="209" text-anchor="middle" font-family="G75" font-weight="900" font-size="226" fill="${vinho}">ANO NOVO</text>`)}</g></g></g>` +
    `<g filter="url(#tarja)"><g filter="url(#amassado)">${caixa(62, 142, 956, 132, verm, tx(478, 110, 106, '#fff', 'GRAVAÇÃO DO VÍDEO DE', 'text-anchor="middle" letter-spacing="-.004em"'))}</g></g>` +
    `<g filter="url(#tarja)"><g filter="url(#amassado)">${caixa(62, 80, 560, 62, vinho, tx(280, 46, 40, '#fff', 'CONVOCAÇÃO DA MILITÂNCIA DO PT', 'text-anchor="middle"'))}</g></g></g>` +
  // prédio por cima do título, com sombra
  `<g clip-path="url(#soTitulo)"><g filter="url(#sombraPredio)">${foto('local-frente.png', 'png')}</g></g>` + foto('local-frente.png', 'png') + letreiro +
  // convite
  `<g transform="translate(64 584) rotate(-5)" font-family="Pincel" filter="url(#sbl)"><text font-size="47" letter-spacing="-.055em" fill="#fff">Vem cantar com a gente</text><g letter-spacing="-.065em" fill="#ffd21f"><text y="66" font-size="80">Sem Medo</text><text y="117" font-size="59">de Ser Feliz</text></g></g>` +
  // chão escurecido para os utilitários
  `<rect y="960" width="1080" height="390" fill="url(#chao)"/>` +
  // utilitários em caixas
  `<g transform="translate(0 46) rotate(-2.5 540 1090)"><g filter="url(#tarja)"><g filter="url(#amassado)">` +
    caixa(80, 1116, 938, 92, '#fff4e0', `<g transform="translate(46 46)">${ICO.local(verm)}</g>` + tx(86, 67, 60, vinho, 'ASSOCIAÇÃO COMERCIAL') + `<path d="M640 20V72" stroke="${vinho}" stroke-width="2" opacity=".6"/><text font-family="Sora" font-weight="600" font-size="22" fill="${vinho}"><tspan x="662" y="40">Rua Sá e Albuquerque,</tspan><tspan x="662" y="68">467, Jaraguá</tspan></text>`) + `</g></g><g filter="url(#tarja)"><g filter="url(#amassado)">` +
    caixa(-40, 1010, 830, 106, verm, `<g transform="translate(128 53) scale(1.15)">${ICO.data('#fff')}</g>` + tx(168, 77, 66, '#fff', 'SÁBADO, 26 DE DEZEMBRO')) +
    caixa(790, 1010, 340, 106, ouro, `<g transform="translate(50 53) scale(1.15)">${ICO.hora(vinho)}</g><text x="92" y="87" font-family="G75" font-weight="900" font-size="94" fill="${vinho}">15H</text>`) + `</g></g></g>` +
  // rodapé
  `<text x="62" y="1312" font-family="Pincel" font-size="46" letter-spacing="-.02em" fill="#fff">Venha de branco ou vermelho</text>` +
  `<image href="${logo}" x="878" y="1238" width="140" height="98"/>` +
  `<g filter="url(#perto)">${IMG('estrela', 1050, 150, 270)}</g>` +
  // preset
  `<defs><radialGradient id="pLuz" cx=".05" cy=".45" r=".85"><stop offset="0" stop-color="#ffd48a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd48a" stop-opacity="0"/></radialGradient><radialGradient id="pVin" cx=".46" cy=".46" r=".8"><stop offset=".55" stop-color="#1a0a14" stop-opacity="0"/><stop offset="1" stop-color="#1a0a14" stop-opacity=".45"/></radialGradient><filter id="graoFino" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="9"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope="0" intercept="1"/></feComponentTransfer></filter></defs>
  <rect width="1080" height="1350" fill="url(#pLuz)" style="mix-blend-mode:soft-light"/><rect width="1080" height="1350" fill="url(#pVin)" style="mix-blend-mode:multiply"/><rect width="1080" height="1350" filter="url(#graoFino)" opacity=".12" style="mix-blend-mode:overlay"/>`);
(async () => { const br = await chromium.launch(), p = await br.newPage({ viewport: { width: 1080, height: 1350 } });
  await p.setContent(card); await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: path.join(__dirname, 'card-local.png') }); await br.close(); })();
