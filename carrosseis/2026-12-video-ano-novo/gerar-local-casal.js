// Versão do local com casal: foto da Associação Comercial, casal na frente, convite sobre área desfocada e
// acabamento final (bolsões de luz e desfoque nas extremidades). Uso: node gerar-local-casal.js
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
const frente = `<image href="${b64('local-frente-nitido.png', 'png')}" x="0" y="0" width="1080" height="${1100 / 2 * E}" preserveAspectRatio="none"/>`;
// letreiro da fachada refeito (a foto recebida veio com as letras embaralhadas)
const letreiro = `<g transform="translate(0 ${DY}) scale(${E}) translate(431.5 693.5) rotate(-26.3)"><rect x="-97" y="-9" width="194" height="17.5" fill="url(#friso)" filter="url(#suave)"/><text y="4.3" text-anchor="middle" textLength="178" font-family="Liberation Sans,Arial,sans-serif" font-weight="700" font-size="12" fill="#3d2a1c">ASSOCIAÇÃO COMMERCIAL</text></g>`;

const card = pagina('#0a86a8', '#0a86a8', '#0a86a8',
  `<defs><filter id="amassado" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".006 .011" numOctaves="5" seed="4" result="n"/><feDiffuseLighting in="n" surfaceScale="3.6" lighting-color="#fff" result="l"><feDistantLight azimuth="235" elevation="58"/></feDiffuseLighting><feComposite in="l" in2="SourceAlpha" operator="in" result="t"/><feBlend in="SourceGraphic" in2="t" mode="multiply" result="m"/><feComponentTransfer in="m"><feFuncR type="linear" slope="1.16"/><feFuncG type="linear" slope="1.16"/><feFuncB type="linear" slope="1.16"/></feComponentTransfer></filter></defs><defs>
  <filter id="tarja" x="-10%" y="-100%" width="120%" height="320%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="17"/><feOffset dx="10" dy="20"/><feColorMatrix values="0 0 0 0 .2  0 0 0 0 .05  0 0 0 0 .02  0 0 0 .5 0" result="a"/><feGaussianBlur in="SourceAlpha" stdDeviation="3"/><feOffset dx="2" dy="4"/><feColorMatrix values="0 0 0 0 .15  0 0 0 0 .03  0 0 0 0 .02  0 0 0 .45 0" result="b"/><feMerge><feMergeNode in="a"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <filter id="suave" x="-5%" y="-20%" width="110%" height="140%"><feGaussianBlur stdDeviation=".7"/></filter><filter id="perto" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="9"/></filter><filter id="medio" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="2.5"/></filter><filter id="nevoa" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="40"/></filter>
  <style>@font-face{font-family:Pincel;src:url(data:font/ttf;base64,${fs.readFileSync(path.join(__dirname, 'pincel.ttf')).toString('base64')})}</style><linearGradient id="friso" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e2bf92"/><stop offset="1" stop-color="#efd0a4"/></linearGradient>
  <linearGradient id="ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#016e8f"/><stop offset="1" stop-color="#016e8f"/></linearGradient>
  <linearGradient id="chao" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a0508" stop-opacity="0"/><stop offset=".45" stop-color="#2a0508" stop-opacity=".62"/><stop offset="1" stop-color="#1c0205" stop-opacity=".94"/></linearGradient>
  <filter id="cena" x="-20%" y="-15%" width="140%" height="130%" color-interpolation-filters="sRGB">
    <feComponentTransfer in="SourceGraphic" result="f"><feFuncR type="table" tableValues="0 .22 .53 .81 1"/><feFuncG type="table" tableValues="0 .2 .5 .77 .985"/><feFuncB type="table" tableValues="0 .19 .465 .72 .94"/></feComponentTransfer>
    <feOffset in="SourceAlpha" dx="7" dy="8" result="o"/><feGaussianBlur in="o" stdDeviation="6" result="ob"/><feComposite in="SourceAlpha" in2="ob" operator="out" result="borda"/><feFlood flood-color="#ffc877" flood-opacity=".3"/><feComposite in2="borda" operator="in" result="luz"/><feBlend in="luz" in2="f" mode="screen" result="fl"/><feComposite in="fl" in2="SourceAlpha" operator="in" result="p"/>
    <feGaussianBlur in="SourceAlpha" stdDeviation="30"/><feOffset dx="46" dy="30"/><feColorMatrix values="0 0 0 0 .26  0 0 0 0 .1  0 0 0 0 .03  0 0 0 .5 0" result="s1"/><feGaussianBlur in="SourceAlpha" stdDeviation="8"/><feOffset dx="12" dy="8"/><feColorMatrix values="0 0 0 0 .2  0 0 0 0 .07  0 0 0 0 .02  0 0 0 .34 0" result="s2"/>
    <feMerge><feMergeNode in="s1"/><feMergeNode in="s2"/><feMergeNode in="p"/></feMerge></filter>
  <linearGradient id="gData" x1="0" y1="0" x2="1" y2="0"><stop offset=".12" stop-color="#a80410"/><stop offset=".55" stop-color="#d8101b"/><stop offset="1" stop-color="#fb4a3c"/></linearGradient>
  <linearGradient id="gAno" x1="0" y1="0" x2="1" y2=".25"><stop offset="0" stop-color="#5a0008"/><stop offset=".55" stop-color="#8f0712"/><stop offset="1" stop-color="#cf1a22"/></linearGradient>
  <filter id="vidro" x="0" y="0" width="100%" height="100%"><feGaussianBlur stdDeviation="13"/></filter><filter id="pena" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="20"/></filter>
  <mask id="areaConvite" maskUnits="userSpaceOnUse" x="0" y="440" width="560" height="360"><rect x="14" y="528" width="400" height="176" rx="40" fill="#fff" transform="rotate(-5 214 616)" filter="url(#pena)"/></mask>
  <filter id="sombraTexto" x="-15%" y="-20%" width="135%" height="150%" color-interpolation-filters="sRGB"><feDropShadow dx="7" dy="11" stdDeviation="6" flood-color="#00222e" flood-opacity=".6"/></filter>
  <filter id="sombraPredio" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur in="SourceAlpha" stdDeviation="16"/><feOffset dy="-8"/><feColorMatrix values="0 0 0 0 .12  0 0 0 0 .03  0 0 0 0 .02  0 0 0 .55 0"/></filter><clipPath id="soTitulo"><path d="M110 212H990V462H110Z" transform="translate(0 30) rotate(-2.5 540 280)"/></clipPath></defs>` +
  foto('local-nitido.jpg', 'jpeg') + letreiro +
  // luz do sol no céu, à esquerda
  `<ellipse cx="60" cy="640" rx="420" ry="330" fill="#ffe2a8" opacity=".16" filter="url(#nevoa)"/>` +
  SB(IMG('estrela', 1026, 600, 66), 'sbl') .replace('sbl', 'medio') +
  // área desfocada e levemente escurecida atrás do convite
  `<g mask="url(#areaConvite)"><g filter="url(#vidro)">${foto('local-nitido.jpg', 'jpeg')}</g><rect y="440" width="560" height="360" fill="#003f55" opacity=".5"/></g>` +
  // título
  `<g transform="translate(0 -32) rotate(-2.5 540 280)">` +
    `<g transform="translate(0 62)"><g filter="url(#tarja)"><g filter="url(#amassado)">${caixa(110, 212, 880, 250, ouro, `<text x="440" y="209" text-anchor="middle" font-family="G75" font-weight="900" font-size="226" fill="url(#gAno)">ANO NOVO</text>`)}</g></g></g>` +
    `<g filter="url(#tarja)"><g filter="url(#amassado)">${caixa(62, 142, 956, 132, verm, tx(478, 110, 106, '#fff', 'GRAVAÇÃO DO VÍDEO DE', 'text-anchor="middle" letter-spacing="-.004em"'))}</g></g>` +
    `<g filter="url(#tarja)"><g filter="url(#amassado)">${caixa(62, 80, 560, 62, vinho, tx(280, 46, 40, '#fff', 'CONVOCAÇÃO DA MILITÂNCIA DO PT', 'text-anchor="middle"'))}</g></g></g>` +
  // prédio por cima do título, com sombra
  `<g clip-path="url(#soTitulo)"><g filter="url(#sombraPredio)">${frente}</g>${frente}</g>` +
  // convite
  `<g transform="translate(64 584) rotate(-5)" font-family="Pincel" filter="url(#sombraTexto)"><text font-size="47" letter-spacing="-.055em" fill="#fff">Vem cantar com a gente</text><g letter-spacing="-.065em" fill="#ffd21f"><text y="66" font-size="80">Sem Medo</text><text y="117" font-size="59">de Ser Feliz</text></g></g>` +
  // casal na frente do prédio
  `<g filter="url(#cena)">${img('casal', 768, 1130, 650)}</g>` +
  // chão escurecido para os utilitários
  `<rect y="960" width="1080" height="390" fill="url(#chao)"/>` +
  // utilitários em caixas
  `<g transform="translate(0 46) rotate(-2.5 540 1090)"><g filter="url(#tarja)"><g filter="url(#amassado)">` +
    caixa(144, 1112, 796, 76, '#fff4e0', `<g transform="translate(42 38) scale(.86)">${ICO.local(verm)}</g>` + tx(76, 55, 49, vinho, 'ASSOCIAÇÃO COMERCIAL') + `<path d="M530 17V59" stroke="${vinho}" stroke-width="2" opacity=".6"/><text font-family="Sora" font-weight="600" font-size="19.500" fill="${vinho}"><tspan x="548" y="33">Rua Sá e Albuquerque,</tspan><tspan x="548" y="57">467, Jaraguá</tspan></text>`) + `</g></g><g filter="url(#tarja)"><g filter="url(#amassado)">` +
    caixa(-40, 1026, 780, 86, 'url(#gData)', `<g transform="translate(172 43) scale(.95)">${ICO.data('#fff')}</g>` + tx(208, 63, 54, '#fff', 'SÁBADO, 26 DE DEZEMBRO')) +
    caixa(740, 1026, 390, 86, ouro, `<g transform="translate(48 43) scale(.95)">${ICO.hora(vinho)}</g><text x="84" y="70" font-family="G75" font-weight="900" font-size="75" fill="${vinho}">15H</text>`) + `</g></g></g>` +
  // rodapé
  `<text x="540" y="1302" text-anchor="middle" font-family="Pincel" font-size="46" letter-spacing="-.02em" fill="#fff" filter="url(#sombraTexto)">Venha de branco ou vermelho</text>` +
  `<image href="${logo}" x="878" y="1238" width="140" height="98"/>` +
  `<g filter="url(#perto)">${IMG('estrela', 1050, 150, 270)}</g>` +
  // preset
  `<defs><radialGradient id="pLuz" cx=".05" cy=".45" r=".85"><stop offset="0" stop-color="#ffd48a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd48a" stop-opacity="0"/></radialGradient><radialGradient id="pVin" cx=".46" cy=".46" r=".8"><stop offset=".55" stop-color="#1a0a14" stop-opacity="0"/><stop offset="1" stop-color="#1a0a14" stop-opacity=".45"/></radialGradient><filter id="graoFino" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="9"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope="0" intercept="1"/></feComponentTransfer></filter></defs>
  <rect width="1080" height="1350" fill="url(#pLuz)" style="mix-blend-mode:soft-light"/><rect width="1080" height="1350" fill="url(#pVin)" style="mix-blend-mode:multiply"/><rect width="1080" height="1350" filter="url(#graoFino)" opacity=".12" style="mix-blend-mode:overlay"/>`);
// Segunda passada, sobre a arte pronta: desfoque nas extremidades (longe dos textos) e bolsões de luz
const acabamento = arte => { const im = `<image href="data:image/png;base64,${arte}" width="1080" height="1350"/>`, el = (cx, cy, rx, ry) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/>`;
  return `<body style="margin:0"><svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350" style="display:block"><defs>
  <filter id="d" x="0" y="0" width="100%" height="100%"><feGaussianBlur stdDeviation="9" edgeMode="duplicate"/></filter><filter id="m" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="26"/></filter><filter id="l" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="55"/></filter>
  <mask id="borda"><g fill="#fff" filter="url(#m)">${el(0, 930, 105, 190)}${el(1090, 30, 95, 75)}${el(0, 0, 130, 50)}${el(1080, 860, 26, 170)}${el(0, 1330, 120, 70)}</g></mask></defs>
  ${im}<g mask="url(#borda)"><g filter="url(#d)">${im}</g></g>
  <g filter="url(#l)" style="mix-blend-mode:screen"><g fill="#ff9a3c">${`<ellipse cx="-20" cy="770" rx="115" ry="170" opacity=".55"/>`}<ellipse cx="1090" cy="560" rx="80" ry="150" opacity=".5"/></g><ellipse cx="1060" cy="-10" rx="190" ry="90" fill="#ffd08a" opacity=".5"/><ellipse cx="20" cy="1360" rx="200" ry="70" fill="#ff5a2a" opacity=".5"/></g></svg>`; };
(async () => { const br = await chromium.launch(), p = await br.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 2 });
  await p.setContent(card); await p.evaluate(() => document.fonts.ready); const arte = (await p.screenshot()).toString('base64');
  await p.setContent(acabamento(arte)); await p.waitForTimeout(300); await p.screenshot({ path: path.join(__dirname, 'card-local-casal.png') }); await br.close(); })();
