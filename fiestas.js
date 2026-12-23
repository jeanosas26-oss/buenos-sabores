/* Cuenta regresiva de Navidad y Año Nuevo (web y tienda de Buenos Sabores). Se dibuja en <div id="fiestas"></div>.
   El 25/12 y el 1/1 muestra el saludo; desde el 2/1/2027 no aparece más. Hora de Argentina siempre. */
(function () {
  const box = document.getElementById('fiestas');
  if (!box) return;
  const NAV = Date.parse('2026-12-25T00:00:00-03:00'), ANO = Date.parse('2027-01-01T00:00:00-03:00'), FIN = Date.parse('2027-01-02T00:00:00-03:00');
  const DIA = 864e5;
  if (Date.now() >= FIN) { box.remove(); return; }
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const css = document.createElement('style');
  css.textContent = `
#fiestas{position:relative;z-index:1;width:100%;max-width:760px;margin:1.1rem auto 1.4rem;display:grid;gap:10px;font-family:inherit;text-align:center}
.fx{position:relative;overflow:hidden;border-radius:20px;color:#fff;padding:44px 16px 18px;isolation:isolate}
.fx.nav{background:linear-gradient(135deg,#b3121d 0%,#d9202b 42%,#0f7a3c 100%)}
.fx.ano{background:linear-gradient(135deg,#06263f 0%,#0b5d74 50%,#e0592a 100%)}
.fx canvas{position:absolute;inset:0;width:100%;height:100%;z-index:-1}
.fx .luces{position:absolute;top:0;left:0;width:100%;height:36px}
.fx .luces circle{animation:fxl 1.6s infinite}
.fx .luces circle:nth-of-type(4n+1){fill:#ffd21f}.fx .luces circle:nth-of-type(4n+2){fill:#3ff08a;animation-delay:.4s}
.fx .luces circle:nth-of-type(4n+3){fill:#5cc8ff;animation-delay:.8s}.fx .luces circle:nth-of-type(4n){fill:#ff8a3c;animation-delay:1.2s}
@keyframes fxl{0%,100%{opacity:1}50%{opacity:.3}}
.fx .tit{margin:0 0 12px;font-size:clamp(1.25rem,5.2vw,1.9rem);line-height:1.15;font-weight:800;color:#fff;text-shadow:0 2px 8px rgba(0,0,0,.35)}
.fx .nums{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;max-width:480px;margin:0 auto}
.fx .n{background:#fff;border-radius:14px;padding:9px 2px 8px;box-shadow:0 5px 0 rgba(0,0,0,.24)}
.fx .n b{display:block;font-size:clamp(1.75rem,9vw,2.9rem);line-height:1;font-weight:800;font-variant-numeric:tabular-nums}
.fx .n small{display:block;margin-top:4px;font-size:.74rem;font-weight:700;color:#4a4540}
.fx .n:nth-child(1) b{color:#c8202a}.fx .n:nth-child(2) b{color:#0f7a3c}.fx .n:nth-child(3) b{color:#d9610a}.fx .n:nth-child(4) b{color:#0b6b9c}
.fx .n b.pop{animation:fxp .32s ease-out}
@keyframes fxp{0%{transform:scale(1.22)}100%{transform:scale(1)}}
.fx .cta{display:inline-block;margin-top:16px;padding:11px 20px;border-radius:99px;background:#ffd21f;color:#3a1500;font-weight:800;font-size:.98rem;text-decoration:none;box-shadow:0 4px 0 rgba(0,0,0,.24)}
.fx .cta:focus-visible{outline:3px solid #fff;outline-offset:2px}
.fx.chica{padding:13px 16px;display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:4px 12px;font-weight:700;font-size:1rem}
.fx.chica b{font-size:1.2rem;color:#ffd21f;font-variant-numeric:tabular-nums}
@media (prefers-reduced-motion:reduce){.fx *{animation:none!important}}`;
  document.head.appendChild(css);

  const luces = () => {
    let c = '', d = 'M0 6';
    for (let i = 0; i < 12; i++) { const x = i * 60; d += ` Q${x + 30} 30 ${x + 60} 6`; c += `<circle cx="${x + 15}" cy="17" r="5.5"/><circle cx="${x + 45}" cy="17" r="5.5"/>`; }
    return `<svg class="luces" viewBox="0 0 720 36" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><path d="${d}" fill="none" stroke="rgba(0,0,0,.45)" stroke-width="2"/>${c}</svg>`;
  };
  const cta = () => (document.getElementById('promos') ? '#promos' : 'index.html#promos');
  const grande = (cls, tit, conNumeros, link) => `<section class="fx ${cls}"><canvas aria-hidden="true"></canvas>${luces()}<p class="tit">${tit}</p>
    ${conNumeros ? `<div class="nums" role="timer" aria-live="off">${['días', 'horas', 'minutos', 'segundos'].map(t => `<div class="n"><b>0</b><small>${t}</small></div>`).join('')}</div>` : ''}
    ${link ? `<a class="cta" href="${cta()}">Reservá tu Promo Miga: 50% de seña</a>` : ''}</section>`;

  let fase = '', meta = 0, celdas = [], chica = null;
  function armar(now) {
    const f = now < NAV ? 'previa' : now < NAV + DIA ? 'navidad' : now < ANO ? 'ano' : now < FIN ? 'nuevo' : 'fin';
    if (f === fase) return;
    fase = f;
    if (f === 'fin') { box.remove(); return; }
    if (f === 'previa') { meta = NAV; box.innerHTML = grande('nav', '¡Falta poquito para Navidad!', true, true) + '<section class="fx ano chica"><span>Para recibir el 2027 faltan</span><b></b></section>'; }
    if (f === 'navidad') { meta = ANO; box.innerHTML = grande('nav', '¡Feliz Navidad, Corralitos!', false, false) + grande('ano', '¡Ya se viene el 2027!', true, true); }
    if (f === 'ano') { meta = ANO; box.innerHTML = grande('ano', '¡Ya se viene el 2027!', true, true); }
    if (f === 'nuevo') { meta = 0; box.innerHTML = grande('ano', '¡Feliz 2027! Gracias por elegirnos', false, false); }
    celdas = [...box.querySelectorAll('.n b')];
    chica = box.querySelector('.chica b');
    box.querySelectorAll('canvas').forEach(fuegos);
  }
  const partes = ms => { const s = Math.max(0, Math.floor(ms / 1000)); return [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60]; };
  function tic() {
    const now = Date.now();
    armar(now);
    if (fase === 'fin') return clearInterval(reloj);
    if (meta) partes(meta - now).forEach((v, i) => {
      const el = celdas[i], t = i ? String(v).padStart(2, '0') : String(v);
      if (el && el.textContent !== t) { el.textContent = t; el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); }
    });
    if (chica) { const p = partes(ANO - now); chica.textContent = `${p[0]} días y ${p[1]} h`; }
  }

  // Fuegos artificiales de fondo: livianos, y frenados si no se ven
  function fuegos(cv) {
    if (quieto) return;
    const g = cv.getContext('2d'), col = ['#ffd21f', '#3ff08a', '#5cc8ff', '#ff8a3c', '#ffffff'];
    let w = 0, h = 0, ps = [], ult = 0, prox = 0, visible = true;
    const medir = () => { w = cv.width = cv.clientWidth; h = cv.height = cv.clientHeight; };
    medir(); addEventListener('resize', medir);
    if ('IntersectionObserver' in window) new IntersectionObserver(e => { visible = e[0].isIntersecting; if (visible) requestAnimationFrame(paso); }).observe(cv);
    function paso(t) {
      if (!visible || !cv.isConnected) return;
      requestAnimationFrame(paso);
      if (t - ult < 32) return;
      ult = t;
      if (t > prox) {
        prox = t + 700 + Math.random() * 700;
        const x = Math.random() * w, y = 20 + Math.random() * h * .7, c = col[Math.floor(Math.random() * col.length)];
        for (let i = 0; i < 26; i++) { const a = i / 26 * 6.283, v = 1.3 + Math.random() * 1.9; ps.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 1, c }); }
      }
      g.clearRect(0, 0, w, h);
      ps = ps.filter(p => p.l > 0);
      for (const p of ps) { p.x += p.vx; p.y += p.vy; p.vy += .035; p.l -= .022; g.globalAlpha = Math.max(0, p.l) * .85; g.fillStyle = p.c; g.beginPath(); g.arc(p.x, p.y, 2.3, 0, 6.283); g.fill(); }
      g.globalAlpha = 1;
    }
    requestAnimationFrame(paso);
  }
  const reloj = setInterval(tic, 1000);
  tic();
})();
