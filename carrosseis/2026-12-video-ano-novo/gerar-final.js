// Versão final: caixas + profundidade (luz, sombra, desfoque) e tratamento de cor único por cima. Uso: node gerar-final.js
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

// folha de coqueiro, usada só como sombra desfocada na parede
const folha = (x, y, s, g) => `<g transform="translate(${x} ${y}) rotate(${g}) scale(${s})"><path d="M0 0Q260 -60 560 40" fill="none" stroke="#000" stroke-width="9"/>` + Array.from({ length: 19 }, (_, i) => { const t = (i + 1) / 20, px = 560 * t, py = -120 * t * (1 - t) + 40 * t * t, c = 250 * Math.sin(Math.PI * (.18 + t * .72)); return [1, -1].map(l => `<path d="M${px} ${py}q${c * .35} ${l * c * .28} ${c * .62} ${l * c * .8}q${-c * .42} ${-l * c * .3} ${-c * .62 - 16} ${-l * c * .8}Z"/>`).join(''); }).join('') + '</g>';
const card = pagina('#f8f0e3', '#e6d2b4', '#ffffff',
  `<defs><style>@font-face{font-family:Pincel;src:url(data:font/ttf;base64,${fs.readFileSync(path.join(__dirname, 'pincel.ttf')).toString('base64')})}</style>
  <filter id="verm"><feFlood flood-color="${verm}"/><feComposite in2="SourceAlpha" operator="in"/></filter>
  <filter id="recorte" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="6" result="d"/><feGaussianBlur in="d" stdDeviation="1.2"/><feComponentTransfer result="b"><feFuncA type="linear" slope="4" intercept="-1.5"/></feComponentTransfer><feFlood flood-color="#fffdf8"/><feComposite in2="b" operator="in" result="borda"/><feGaussianBlur in="b" stdDeviation="9"/><feOffset dx="8" dy="10"/><feComponentTransfer result="s"><feFuncA type="linear" slope=".32"/></feComponentTransfer><feMerge><feMergeNode in="s"/><feMergeNode in="borda"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>` +
  // papel amassado por cima das caixas
  `<defs><filter id="amassado" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".006 .011" numOctaves="5" seed="4" result="n"/><feDiffuseLighting in="n" surfaceScale="3.6" lighting-color="#fff" result="l"><feDistantLight azimuth="235" elevation="58"/></feDiffuseLighting><feComposite in="l" in2="SourceAlpha" operator="in" result="t"/><feBlend in="SourceGraphic" in2="t" mode="multiply" result="m"/><feComponentTransfer in="m"><feFuncR type="linear" slope="1.16"/><feFuncG type="linear" slope="1.16"/><feFuncB type="linear" slope="1.16"/></feComponentTransfer></filter></defs>` +
  // parede clara com luz vindo da esquerda e sombra de coqueiro fora de foco
  `<defs><linearGradient id="parede" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset=".45" stop-color="#f6e8d2"/><stop offset="1" stop-color="#ead2ae"/></linearGradient><radialGradient id="halo"><stop offset="0" stop-color="#fff6df"/><stop offset=".55" stop-color="#ffe3ad" stop-opacity=".65"/><stop offset="1" stop-color="#ffe3ad" stop-opacity="0"/></radialGradient>
  <filter id="longe" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7"/></filter><filter id="perto" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="9"/></filter><filter id="medio" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="3.5"/></filter>
  <filter id="cena" x="-20%" y="-15%" width="140%" height="130%" color-interpolation-filters="sRGB">
    <feComponentTransfer in="SourceGraphic" result="f"><feFuncR type="table" tableValues="0 .22 .53 .81 1"/><feFuncG type="table" tableValues="0 .2 .5 .77 .985"/><feFuncB type="table" tableValues="0 .19 .465 .72 .94"/></feComponentTransfer>
    <feOffset in="SourceAlpha" dx="7" dy="8" result="o"/><feGaussianBlur in="o" stdDeviation="6" result="ob"/><feComposite in="SourceAlpha" in2="ob" operator="out" result="borda"/><feFlood flood-color="#ffc877" flood-opacity=".3"/><feComposite in2="borda" operator="in" result="luz"/><feBlend in="luz" in2="f" mode="screen" result="fl"/><feComposite in="fl" in2="SourceAlpha" operator="in" result="p"/>
    <feGaussianBlur in="SourceAlpha" stdDeviation="30"/><feOffset dx="46" dy="30"/><feColorMatrix values="0 0 0 0 .26  0 0 0 0 .1  0 0 0 0 .03  0 0 0 .5 0" result="s1"/><feGaussianBlur in="SourceAlpha" stdDeviation="8"/><feOffset dx="12" dy="8"/><feColorMatrix values="0 0 0 0 .2  0 0 0 0 .07  0 0 0 0 .02  0 0 0 .34 0" result="s2"/>
    <feMerge><feMergeNode in="s1"/><feMergeNode in="s2"/><feMergeNode in="p"/></feMerge></filter>
  <filter id="tarja" x="-10%" y="-100%" width="120%" height="320%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="17"/><feOffset dx="10" dy="20"/><feColorMatrix values="0 0 0 0 .2  0 0 0 0 .05  0 0 0 0 .02  0 0 0 .5 0" result="a"/><feGaussianBlur in="SourceAlpha" stdDeviation="3"/><feOffset dx="2" dy="4"/><feColorMatrix values="0 0 0 0 .15  0 0 0 0 .03  0 0 0 0 .02  0 0 0 .45 0" result="b"/><feMerge><feMergeNode in="a"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
  <rect width="1080" height="1350" fill="url(#parede)"/><ellipse cx="640" cy="640" rx="620" ry="470" fill="url(#halo)"/>
  <g filter="url(#longe)" fill="#6b3a14" opacity=".11">${folha(-90, 560, 1.15, 12)}${folha(-60, 1010, .95, -22)}${folha(1150, 470, 1, 165)}${folha(1140, 1330, .9, 196)}</g>` +
  // estrelas de glitter com rastro, caindo de trás do título
  `<defs><linearGradient id="rastro" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0a500" stop-opacity="0"/><stop offset="1" stop-color="#f0a500" stop-opacity=".75"/></linearGradient><filter id="borrao" x="-30%" y="-10%" width="160%" height="120%"><feGaussianBlur stdDeviation="3 6"/></filter></defs>` +
  `<g fill="url(#rastro)" filter="url(#borrao)"><path d="M140 430H160L150 620H122ZM176 400H200L206 610H170ZM222 440H236L250 620H226ZM976 420H986L984 555H966ZM1006 410H1018L1026 560H1008Z"/></g>` +
  SB(IMG('estrela', 190, 690, 160), 'sbl') + `<g filter="url(#medio)" opacity=".92">${IMG('estrela', 1010, 600, 70)}</g>` +
  // título em caixas (a de cima projeta sombra na de baixo)
  `<g transform="rotate(-2.5 540 280)">` +
    `<g filter="url(#tarja)"><g filter="url(#amassado)">${caixa(110, 256, 880, 206, ouro, `<text x="440" y="180" text-anchor="middle" font-family="G75" font-weight="900" font-size="216" fill="${vinho}">ANO NOVO</text>`)}</g></g>` +
    `<g filter="url(#tarja)"><g filter="url(#amassado)">${caixa(62, 132, 956, 132, verm, tx(478, 110, 106, '#fff', 'GRAVAÇÃO DO VÍDEO DE', 'text-anchor="middle" letter-spacing="-.004em"'))}</g></g>` +
    `<g filter="url(#tarja)"><g filter="url(#amassado)">${caixa(62, 70, 560, 62, vinho, tx(280, 46, 40, '#fff', 'CONVOCAÇÃO DA MILITÂNCIA DO PT', 'text-anchor="middle"'))}</g></g></g>` +
  // pessoas
  `<g filter="url(#cena)">${img('militantes', 746, 1078, 740)}</g>` +
  // convite
  `<g transform="translate(202 778) rotate(-5)" font-family="Pincel" text-anchor="middle"><g font-size="66" letter-spacing="-.055em" fill="${vinho}"><text>Vem cantar</text><text y="48">com a gente</text></g><g letter-spacing="-.065em" fill="${verm}"><text y="136" font-size="92">Sem Medo</text><text y="200" font-size="75">de Ser Feliz</text></g></g>` +
  // utilitários em caixas
  `<g transform="rotate(-2.5 540 1090)"><g filter="url(#tarja)"><g filter="url(#amassado)">` +
    caixa(80, 1116, 938, 92, vinho, `<g transform="translate(46 46)">${ICO.local(ouro)}</g>` + tx(86, 67, 60, '#fff', 'ASSOCIAÇÃO COMERCIAL') + `<path d="M640 20V72" stroke="#fff" stroke-width="2" opacity=".6"/><text font-family="Sora" font-weight="600" font-size="22" fill="#fff"><tspan x="662" y="40">Rua Sá e Albuquerque,</tspan><tspan x="662" y="68">467, Jaraguá</tspan></text>`) + `</g></g><g filter="url(#tarja)"><g filter="url(#amassado)">` +
    caixa(-40, 1010, 830, 106, verm, `<g transform="translate(128 53) scale(1.15)">${ICO.data('#fff')}</g>` + tx(168, 77, 66, '#fff', 'SÁBADO, 26 DE DEZEMBRO')) +
    caixa(790, 1010, 340, 106, ouro, `<g transform="translate(50 53) scale(1.15)">${ICO.hora(vinho)}</g><text x="92" y="87" font-family="G75" font-weight="900" font-size="94" fill="${vinho}">15H</text>`) + `</g></g></g>` +
  // rodapé
  `<text x="62" y="1290" font-family="Pincel" font-size="46" fill="${vinho}">Venha de branco ou vermelho</text>` +
  `<image href="${logo}" x="850" y="1216" width="168" height="117" filter="url(#verm)"/>` +
  // estrela em primeiro plano, fora de foco
  `<g filter="url(#perto)">${IMG('estrela', 1050, 150, 270)}</g>` +
  // preset: luz quente, sombra nos cantos, névoa de luz e grão fino sobre tudo
  `<defs><radialGradient id="pLuz" cx=".12" cy=".3" r=".8"><stop offset="0" stop-color="#ffe0a3" stop-opacity=".75"/><stop offset="1" stop-color="#ffe0a3" stop-opacity="0"/></radialGradient><radialGradient id="pVin" cx=".46" cy=".44" r=".78"><stop offset=".55" stop-color="#4a1206" stop-opacity="0"/><stop offset="1" stop-color="#4a1206" stop-opacity=".26"/></radialGradient><linearGradient id="pFeixe" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffb257" stop-opacity=".5"/><stop offset="1" stop-color="#ffb257" stop-opacity="0"/></linearGradient><filter id="graoFino" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="9"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope="0" intercept="1"/></feComponentTransfer></filter></defs>
  <rect width="1080" height="1350" fill="url(#pLuz)" style="mix-blend-mode:soft-light"/><rect width="1080" height="1350" fill="url(#pVin)" style="mix-blend-mode:multiply"/>
  <g style="mix-blend-mode:screen" filter="url(#longe)"><path d="M-60 380L-60 760L560 1010L640 900Z" fill="url(#pFeixe)" opacity=".55"/></g>
  <rect width="1080" height="1350" filter="url(#graoFino)" opacity=".13" style="mix-blend-mode:overlay"/>`);
(async () => { const br = await chromium.launch(), p = await br.newPage({ viewport: { width: 1080, height: 1350 } });
  await p.setContent(card); await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: path.join(__dirname, 'card-final.png') }); await br.close(); })();
