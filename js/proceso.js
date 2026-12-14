/* =========================================================
   "Tu proceso, pieza a pieza": sección animada con scroll.
   - Copy: js/proceso-config.js (único sitio con textos, en ES y EN).
   - Estilos: bloque 20 de style.css (".proc*").
   - Animación: anime.js 4.5.0 (vendor/anime.esm.min.js), cargado
     solo cuando la sección se acerca al viewport y solo si el
     usuario no pide reducir movimiento. Una timeline sincronizada
     con el scroll (onScroll) recorre las 4 escenas.
   - Sin anime (reduced motion o fallo de carga): las 4 escenas se
     pintan como bloques estáticos con el mismo contenido.
   ========================================================= */
import { procesoTexto } from './proceso-config.js';

// Idioma inicial: el mismo criterio que script.js (guardado o el del navegador).
// Después, script.js avisa de cada cambio con el evento "langchange".
function idiomaInicial() {
  try {
    const saved = localStorage.getItem('lang');
    if (saved === 'es' || saved === 'en') return saved;
  } catch (e) { /* sin localStorage: se decide por el navegador */ }
  const nav = (navigator.languages && navigator.languages[0]) || navigator.language || 'es';
  return /^(es|gl|ca|eu)\b/i.test(nav) ? 'es' : 'en';
}

let lang = idiomaInicial();
let C = procesoTexto(lang);

const ANIME_URL = new URL('../vendor/anime.esm.min.js', import.meta.url).href;
const MQ_MOBILE = window.matchMedia('(max-width: 767px)');
const MQ_REDUCE = window.matchMedia('(prefers-reduced-motion: reduce)');
const TIPOS = { script: 'script', ia: 'ia', persona: 'persona' };

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- Render ---------- */

function pieceHTML(tipo, i, texto) {
  const nombre = C.leyenda[tipo].nombre;
  return `<li class="proc-piece" data-type="${TIPOS[tipo]}">
      <span class="proc-piece-fill" aria-hidden="true"></span>
      <span class="proc-piece-body">
        <span class="proc-piece-num" aria-hidden="true">${i + 1}</span>
        <span class="proc-piece-label"><span class="proc-piece-text" data-i="${i}">${esc(texto)}</span></span>
        <span class="sr-only"> (${esc(nombre)})</span>
      </span>
    </li>`;
}

function piecesHTML(sector) {
  return C.piezas.map((t, i) => pieceHTML(t, i, C.sectores[sector].textos[i])).join('');
}

function legendHTML() {
  return `<ul class="proc-legend">${['script', 'ia', 'persona', 'formacion']
    .map((k) => `<li data-type="${k}"><span class="proc-swatch" aria-hidden="true"></span><span><strong>${esc(C.leyenda[k].nombre)}.</strong> <span class="proc-legend-desc">${esc(C.leyenda[k].texto)}</span></span></li>`)
    .join('')}</ul>`;
}

function counterHTML(valor, conNota) {
  const k = C.contador;
  return `<p class="proc-counter">
      <span class="proc-counter-label">${esc(k.etiqueta)}</span>
      <span class="proc-counter-value">≈<span class="proc-hours">${valor}</span><small>${esc(k.unidad)}</small></span>
      <span class="proc-counter-note"${conNota ? '' : ' hidden'}>${esc(k.nota)}</span>
    </p>`;
}

function ctaHTML(sector) {
  return `<div class="proc-cta">
      <a class="btn btn-large proc-cta-btn" href="${waHref(sector)}" target="_blank" rel="noopener noreferrer"><i class="fab fa-whatsapp" aria-hidden="true"></i> ${esc(C.cta.texto)}</a>
      <a class="proc-cta-alt" href="${esc(C.cta.alternativaHref)}">${esc(C.cta.alternativa)}</a>
    </div>`;
}

function waHref(sector) {
  const msg = C.cta.mensaje.replace('{sector}', C.sectores[sector].tab.toLowerCase());
  return `https://wa.me/${C.cta.telefono}?text=${encodeURIComponent(msg)}`;
}

function tabsHTML(sector) {
  return `<div class="proc-tabs" role="tablist" aria-label="${esc(C.tabsLabel)}">${Object.entries(C.sectores)
    .map(([k, s]) => {
      const on = k === sector;
      return `<button type="button" role="tab" class="proc-tab" id="proc-tab-${k}" data-sector="${k}" aria-selected="${on}" aria-controls="procPanel" tabindex="${on ? 0 : -1}">${esc(s.tab)}</button>`;
    })
    .join('')}</div>`;
}

function headHTML() {
  return `<div class="container proc-head">
      <h2 class="proc-title" id="procTitle">${esc(C.titulo)}<span class="dot">.</span></h2>
      <p class="proc-lead">${esc(C.entradilla)}</p>
    </div>`;
}

/* Leyenda integrada en la animación (escritorio): una etiqueta por grupo
   en la escena 3 y una clave compacta bajo la cinta en la escena 4. */
function groupsHTML() {
  return ['script', 'ia', 'persona']
    .map((k) => `<div class="proc-group" data-type="${k}"><p class="proc-group-in"><strong>${esc(C.leyenda[k].nombre)}</strong><span>${esc(C.leyenda[k].texto)}</span></p></div>`)
    .join('');
}

/* La cifra que vende, en el centro de la escena 4. */
function payoffHTML() {
  const k = C.contador;
  return `<div class="proc-payoff"><p class="proc-payoff-in">
      <span class="proc-payoff-nums"><s>${k.antes} h</s> <span aria-hidden="true">→</span> <strong>${k.despues} h</strong> <span class="proc-payoff-unit">${esc(k.unidadLarga)}</span></span>
      <span class="proc-payoff-note">${esc(k.nota)}</span>
    </p></div>`;
}

/* Barra de progreso de las 4 escenas: dice dónde estás y que hay que seguir bajando. */
function railHTML() {
  return `<div class="proc-rail" aria-hidden="true">
      <span class="proc-rail-bar"><span class="proc-rail-fill"></span></span>
    </div>`;
}

/* Versión animada: un escenario sticky con todas las capas. */
function renderAnimated(root, sector) {
  root.innerHTML = `${headHTML()}
    <div class="proc-scroll">
      <div class="proc-stage" data-scene="1">
        <div class="container proc-frame">
            <div class="proc-top">${tabsHTML(sector)}${counterHTML(C.contador.antes, false)}</div>
            ${railHTML()}
            <div class="proc-panel" id="procPanel" role="tabpanel" aria-labelledby="proc-tab-${sector}">
              <div class="proc-scenes">${C.escenas.map((t, i) => `<h3 class="proc-scene-title" data-i="${i}">${esc(t)}</h3>`).join('')}</div>
              <div class="proc-track-wrap">
                <ol class="proc-track">${piecesHTML(sector)}</ol>
                ${groupsHTML()}
                <span class="proc-halo"><span class="proc-halo-label"><strong>${esc(C.leyenda.formacion.nombre)}.</strong> ${esc(C.halo)}</span></span>
                ${payoffHTML()}
                <p class="proc-hint" aria-hidden="true">${esc(C.pistaScroll)} <i class="fas fa-arrow-down"></i></p>
              </div>
              <div class="proc-bottom">${legendHTML()}${ctaHTML(sector)}</div>
            </div>
        </div>
      </div>
    </div>`;
}

/* Versión estática (reduced motion / sin anime): 4 bloques. */
function renderStatic(root, sector) {
  const k = C.contador;
  const bloque = (i, estado, extra = '') => `<div class="proc-static-scene">
      <h3 class="proc-scene-title">${esc(C.escenas[i])}</h3>
      <ol class="proc-static-track ${estado}">${piecesHTML(sector)}</ol>${extra}
    </div>`;
  root.innerHTML = `${headHTML()}
    <div class="container proc-static">
        ${tabsHTML(sector)}
        <div class="proc-panel" id="procPanel" role="tabpanel" aria-labelledby="proc-tab-${sector}">
          ${bloque(0, 'is-grey', counterHTML(k.antes, false))}
          ${bloque(1, 'is-split')}
          ${bloque(2, 'is-colored', legendHTML())}
          ${bloque(3, 'is-compact', counterHTML(k.despues, true) + ctaHTML(sector))}
        </div>
    </div>`;
}

/* ---------- Pestañas ---------- */

function setupTabs(root, state) {
  const tablist = root.querySelector('[role="tablist"]');
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];
  const panel = root.querySelector('#procPanel');

  const select = (tab, focus) => {
    const sector = tab.dataset.sector;
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
    });
    if (focus) tab.focus();
    panel.setAttribute('aria-labelledby', tab.id);
    if (sector === state.sector) return;
    state.sector = sector;
    root.querySelectorAll('.proc-cta-btn').forEach((a) => { a.href = waHref(sector); });
    // Cambio suave de texto: fundido de la etiqueta (la geometría no cambia).
    const labels = root.querySelectorAll('.proc-piece-text');
    labels.forEach((l) => l.classList.add('is-swapping'));
    setTimeout(() => {
      labels.forEach((l) => {
        l.textContent = C.sectores[sector].textos[Number(l.dataset.i)];
        l.classList.remove('is-swapping');
      });
    }, MQ_REDUCE.matches ? 0 : 160);
  };

  tablist.addEventListener('click', (e) => {
    const tab = e.target.closest('[role="tab"]');
    if (tab) select(tab, false);
  });
  tablist.addEventListener('keydown', (e) => {
    const i = tabs.indexOf(document.activeElement);
    if (i < 0) return;
    let n = null;
    if (e.key === 'ArrowRight') n = (i + 1) % tabs.length;
    else if (e.key === 'ArrowLeft') n = (i - 1 + tabs.length) % tabs.length;
    else if (e.key === 'Home') n = 0;
    else if (e.key === 'End') n = tabs.length - 1;
    if (n === null) return;
    e.preventDefault();
    select(tabs[n], true);
  });
}

/* ---------- Geometría de las 4 escenas ----------
   Devuelve, para cada escena, el centro (x, y), giro y escala de cada
   pieza dentro de la pista, más la posición del halo de formación. */

const SPLIT_DY = [-0.35, 0.3, -0.15, 0.4, -0.3, 0.2, -0.4];
const SPLIT_R = [-2.5, 2, -1.5, 3, -2, 1.5, -3];

/* Alto que necesita el texto más largo de todos los sectores con el ancho dado,
   para que ninguna pieza corte su texto. */
function maxLabelHeight(wrap, textW) {
  const probe = document.createElement('span');
  probe.className = 'proc-piece-label';
  probe.style.cssText = `position:absolute;left:0;top:0;visibility:hidden;display:block;-webkit-line-clamp:unset;width:${textW}px;`;
  wrap.appendChild(probe);
  let max = 0;
  Object.values(C.sectores).forEach((s) => s.textos.forEach((t) => {
    probe.textContent = t;
    max = Math.max(max, probe.offsetHeight);
  }));
  probe.remove();
  return max;
}

function layouts(W, H, mobile, wrap) {
  const n = C.piezas.length;
  const human = C.piezas.indexOf('persona');
  const cx = W / 2;
  const cy = H / 2;
  const L = { strip: [], split: [], sorted: [], compact: [] };
  let pw, ph;

  if (!mobile) {
    pw = Math.min(170, Math.floor(W / n));
    // Alto = texto más largo + número + márgenes internos (~48px).
    ph = Math.max(112, maxLabelHeight(wrap, pw - 2 - 22.4) + 48);
    // 1. Cinta unida (se solapa 1px para que el borde sea uno solo).
    for (let i = 0; i < n; i++) L.strip.push({ x: cx + (i - (n - 1) / 2) * (pw - 1), y: cy, r: 0, s: 1 });
    // 2. Desmontada: repartida en el ancho, desplazada y algo girada.
    const step = (W - pw * 0.9) / (n - 1);
    for (let i = 0; i < n; i++) L.split.push({ x: pw * 0.45 + i * step, y: cy + SPLIT_DY[i] * ph, r: SPLIT_R[i], s: 0.9 });
    // 3. Ordenada: scripts a la izquierda, IA a la derecha, persona en el centro.
    // Las columnas de 3 se encogen si la pista es baja, para no pisar titular ni leyenda.
    // Se reserva arriba el hueco de las etiquetas de grupo (la leyenda integrada).
    const head = 58;
    const sc = Math.min(0.92, (H - 8 - head) / (3 * ph + 20));
    const rowStep = ph * sc + 10;
    const col = Math.min(W * 0.33, pw * 1.75);
    const my = cy + head / 2; // centro vertical de las columnas
    const sh = Math.min(1.1, sc * 1.2);
    const slots = { script: 0, ia: 0 };
    C.piezas.forEach((t) => {
      if (t === 'persona') { L.sorted.push({ x: cx, y: my, r: 0, s: sh }); return; }
      const k = slots[t]++;
      L.sorted.push({ x: t === 'script' ? cx - col : cx + col, y: my + (k - 1) * rowStep, r: 0, s: sc });
    });
    // Etiquetas de grupo: encima de cada columna y debajo de la persona.
    const colTop = my - rowStep - (ph * sc) / 2 - 12;
    L.groups = {
      script: { x: cx - col, y: colTop },
      ia: { x: cx + col, y: colTop },
      persona: { x: cx, y: my + (ph * sh) / 2 + 16 },
    };
  } else {
    pw = Math.min(W * 0.8, 360);
    ph = Math.max(34, Math.min(58, H / n - 6));
    const vstep = Math.min(ph + 6, (H - ph) / (n - 1)); // separación vertical que cabe en la pista
    for (let i = 0; i < n; i++) L.strip.push({ x: cx, y: cy + (i - (n - 1) / 2) * (ph - 1), r: 0, s: 1 });
    const side = (W - pw * 0.88) / 2;
    for (let i = 0; i < n; i++) L.split.push({ x: cx + (i % 2 ? side : -side), y: cy + (i - (n - 1) / 2) * vstep, r: SPLIT_R[i] * 0.6, s: 0.88 });
    // Columna agrupada: scripts arriba (a la izquierda), persona en medio, IA abajo (a la derecha).
    const order = [];
    ['script', 'persona', 'ia'].forEach((t) => C.piezas.forEach((p, i) => { if (p === t) order.push(i); }));
    const shift = (W - pw * 0.9) / 2;
    order.forEach((i, slot) => {
      const t = C.piezas[i];
      L.sorted[i] = {
        x: t === 'persona' ? cx : t === 'script' ? cx - shift : cx + shift,
        y: cy + (slot - (n - 1) / 2) * vstep,
        r: 0,
        s: t === 'persona' ? 1.02 : 0.9,
      };
    });
  }

  // 4. Remontada: cinta más corta en orden de proceso; solo la persona
  //    mantiene su tamaño. Las piezas se tocan (sumamos tamaños escalados).
  const cs = mobile ? 0.7 : 0.6;
  const sizes = C.piezas.map((t) => (t === 'persona' ? 1 : cs));
  const len = mobile ? ph : pw;
  // Hueco a los lados de la persona para que se vea el halo de formación.
  const room = mobile ? 8 : 14;
  const total = sizes.reduce((a, s) => a + s * len, 0) - (n - 1) + 2 * room;
  let acc = (mobile ? cy : cx) - total / 2;
  sizes.forEach((s, i) => {
    if (i === human) acc += room;
    const c = acc + (s * len) / 2;
    L.compact.push(mobile ? { x: cx, y: c, r: 0, s } : { x: c, y: cy, r: 0, s });
    acc += s * len - 1;
    if (i === human) acc += room;
  });

  L.halo = { sorted: L.sorted[human], compact: L.compact[human] };
  // Clave compacta bajo la cinta remontada (escena 4).
  // Cifra del ahorro bajo la cinta remontada (escena 4).
  L.payoff = mobile
    ? { x: cx, y: cy + (total - 2 * room) / 2 + room + 18 }
    : { x: cx, y: cy + ph / 2 + 34 };
  if (!L.groups) L.groups = { script: { x: 0, y: 0 }, ia: { x: 0, y: 0 }, persona: { x: 0, y: 0 } };
  return { L, pw, ph, human };
}

/* ---------- Timeline sincronizada con el scroll ---------- */

function buildTimeline(anime, root, prev) {
  const { createTimeline, onScroll, stagger, utils } = anime;
  if (prev) prev.revert();

  const stage = root.querySelector('.proc-stage');
  const scroll = root.querySelector('.proc-scroll');
  const wrap = root.querySelector('.proc-track-wrap');
  const pieces = [...root.querySelectorAll('.proc-piece')];
  const fills = pieces.map((p) => p.querySelector('.proc-piece-fill'));
  const bodies = pieces.filter((p) => p.dataset.type !== 'persona').map((p) => p.querySelector('.proc-piece-label'));
  const titles = [...root.querySelectorAll('.proc-scene-title')];
  const halo = root.querySelector('.proc-halo');
  const legend = root.querySelector('.proc-legend');
  const groups = [...root.querySelectorAll('.proc-group')];
  const payoff = root.querySelector('.proc-payoff');
  const cta = root.querySelector('.proc-cta');
  const hours = root.querySelector('.proc-hours');
  const mobile = MQ_MOBILE.matches;
  const fill = root.querySelector('.proc-rail-fill');

  // Altura de la barra de navegación fija: el escenario se pega justo debajo.
  const nav = document.querySelector('.navbar');
  root.style.setProperty('--proc-top', `${nav ? nav.offsetHeight : 0}px`);

  const { L, pw, ph, human } = layouts(wrap.clientWidth, wrap.clientHeight, mobile, wrap);
  wrap.style.setProperty('--pw', `${pw}px`);
  wrap.style.setProperty('--ph', `${ph}px`);

  const at = (key) => ({
    x: (_, i) => L[key][i].x - pw / 2,
    y: (_, i) => L[key][i].y - ph / 2,
    rotate: (_, i) => L[key][i].r,
    scale: (_, i) => L[key][i].s,
  });
  const haloAt = (p) => ({ x: p.x - pw / 2, y: p.y - ph / 2, scale: p.s });

  // Estado inicial (escena 1).
  const s0 = at('strip');
  utils.set(pieces, { x: s0.x, y: s0.y, rotate: 0, scale: 1 });
  utils.set(fills, { opacity: 0 });
  utils.set(bodies, { opacity: 1 });
  utils.set(titles, { opacity: 0, y: 12 });
  utils.set(titles[0], { opacity: 1, y: 0 });
  utils.set(halo, { ...haloAt(L.halo.sorted), opacity: 0 });
  utils.set(halo, { scale: L.halo.sorted.s * 0.85 });
  utils.set([legend, cta], { opacity: 0, y: 10 });
  groups.forEach((g) => { const p = L.groups[g.dataset.type]; utils.set(g, { x: p.x, y: p.y + 8, opacity: 0 }); });
  utils.set(payoff, { x: L.payoff.x, y: L.payoff.y + 10, opacity: 0 });
  hours.textContent = C.contador.antes;

  const counter = { h: C.contador.antes };
  const ends = [1350, 2750, 3900]; // fin de cada transición, para saber la escena actual
  const setScene = (t) => {
    const scene = t < 750 ? 1 : t < 2150 ? 2 : t < 3250 ? 3 : 4;
    if (stage.dataset.scene === String(scene)) return;
    stage.dataset.scene = String(scene);
    // Lo que aún no se ve no se puede enfocar.
    legend.inert = scene < 3;
    cta.inert = scene < 4;
  };
  legend.inert = true;
  cta.inert = true;

  const swap = (from, to) => [
    [titles[from], { opacity: 0, y: -12, duration: 300 }],
    [titles[to], { opacity: 1, y: 0, duration: 400 }],
  ];

  const tl = createTimeline({
    defaults: { ease: 'inOutQuad', duration: 600 },
    autoplay: onScroll({ target: scroll, enter: 'top top', leave: 'bottom bottom', sync: 0.6 }),
    onUpdate: (self) => {
      setScene(self.currentTime);
      // Barra de progreso: solo transform (scaleX).
      fill.style.transform = `scaleX(${self.progress.toFixed(4)})`;
      stage.classList.toggle('is-scrolled', self.progress > 0.02);
      // El contador se fija desde aquí: al volver hacia arriba no se queda a medias.
      const h = self.currentTime < 3300 ? C.contador.antes : Math.round(counter.h);
      if (hours.textContent !== String(h)) hours.textContent = h;
    },
  });

  const [a1, b1] = swap(0, 1);
  const [a2, b2] = swap(1, 2);
  const [a3, b3] = swap(2, 3);

  tl
    // Escena 1 → 2: la cinta se rompe.
    .add(a1[0], a1[1], 600)
    .add(b1[0], b1[1], 800)
    .add(pieces, { ...at('split'), duration: 650, ease: 'outQuart', delay: stagger(45) }, 650)
    // Escena 2 → 3: cada pieza a su sitio y se colorea.
    .add(a2[0], a2[1], 2000)
    .add(b2[0], b2[1], 2200)
    .add(pieces, { ...at('sorted'), duration: 700, ease: 'outQuart', delay: stagger(40) }, 2050)
    .add(fills, { opacity: 1, duration: 400, delay: stagger(40) }, 2250)
    .add(legend, { opacity: 1, y: 0, duration: 400 }, 2450)
    .add(groups, { opacity: 1, y: (el) => L.groups[el.dataset.type].y, duration: 400, delay: stagger(80) }, 2500)
    .add(halo, { opacity: 1, scale: L.halo.sorted.s, duration: 400 }, ends[1] - 300)
    // Escena 3 → 4: se vuelve a montar más corta; el contador baja.
    .add(a3[0], a3[1], 3100)
    .add(b3[0], b3[1], 3300)
    .add(pieces, { ...at('compact'), duration: 650, ease: 'outQuart', delay: stagger(30) }, 3150)
    .add(bodies, { opacity: 0, duration: 300 }, 3150)
    .add(groups, { opacity: 0, duration: 250 }, 3100)
    .add(payoff, { opacity: 1, y: L.payoff.y, duration: 450, ease: 'outCubic' }, 3450)
    .add(halo, { ...haloAt(L.halo.compact), duration: 650 }, 3300)
    .add(counter, {
      h: C.contador.despues,
      duration: 600,
      ease: 'outQuad',
    }, 3300)
    .add(cta, { opacity: 1, y: 0, duration: 400 }, 3500)
    // Pausa final antes de soltar el escenario.
    .add({ duration: 300 }, ends[2]);

  return tl;
}

/* ---------- Arranque ---------- */

export function initProceso(root) {
  if (!root) return;
  const state = { sector: C.sectorPorDefecto };

  const startStatic = () => {
    root.classList.remove('proc--anim');
    root.classList.add('proc--static');
    renderStatic(root, state.sector);
    setupTabs(root, state);
  };

  // Cambio de idioma: se vuelve a pintar con los textos nuevos, en el mismo sector.
  document.addEventListener('langchange', (e) => {
    const next = e.detail && e.detail.lang;
    if (!next || next === lang) return;
    lang = next;
    C = procesoTexto(lang);
    if (root.classList.contains('proc--static')) { startStatic(); return; }
    renderAnimated(root, state.sector);
    setupTabs(root, state);
    rebuildNow();
  });
  let rebuildNow = () => {};

  if (MQ_REDUCE.matches) { startStatic(); root.classList.add('is-ready'); return; }

  root.classList.add('proc--anim');
  renderAnimated(root, state.sector);
  setupTabs(root, state);
  root.classList.add('is-ready');

  let anime = null;
  let tl = null;
  const rebuild = () => {
    if (!anime) return;
    tl = buildTimeline(anime, root, tl);
    // ?procdebug en la URL expone la timeline para revisarla escena a escena.
    if (new URLSearchParams(location.search).has('procdebug')) window.__procTl = tl;
  };
  rebuildNow = rebuild;

  // Carga diferida: anime.js solo cuando la sección está a ~600px.
  const io = new IntersectionObserver((entries) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    io.disconnect();
    import(ANIME_URL)
      .then((mod) => { anime = mod; rebuild(); })
      .catch(() => startStatic());
  }, { rootMargin: '600px 0px' });
  io.observe(root);

  // Recalcular geometría cuando cambia el ancho de la sección: redimensionar
  // la ventana o volver a mostrarla tras cambiar de idioma (oculta = ancho 0).
  // Solo el ancho: la barra de iOS cambia el alto al hacer scroll.
  let raf = 0;
  let lastW = root.clientWidth;
  new ResizeObserver(([entry]) => {
    const w = Math.round(entry.contentRect.width);
    if (w === lastW) return;
    lastW = w;
    if (!w) return; // oculta: se recalcula al volver a verse
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(rebuild);
  }).observe(root);
  MQ_MOBILE.addEventListener('change', rebuild);
  MQ_REDUCE.addEventListener('change', (e) => {
    if (!e.matches) return;
    if (tl) tl.revert();
    tl = null;
    anime = null;
    startStatic();
  });
}

const mount = () => initProceso(document.querySelector('[data-proceso]'));
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
else mount();
