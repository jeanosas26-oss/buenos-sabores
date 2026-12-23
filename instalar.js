// Instalar la tienda como app en el celular (22/12/2026). Android/PC: botón que instala directo.
// Chrome habilita la instalación recién tras un toque y unos 30 s de uso: se espera ese aviso, sin mandar al menú de los tres puntos.
// Si se abrió dentro de otra app (Instagram, Facebook, lector de QR) u otro navegador: botón que abre Chrome directo.
// iPhone, o navegador de Instagram/Facebook: muestra los pasos. Si ya está instalada, no aparece nada.
(function () {
  'use strict';
  const instalada = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  if (instalada) return;
  const ua = navigator.userAgent, ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const redes = /Instagram|FBAN|FBAV|TikTok|musical_ly|BytedanceWebview|Snapchat|Pinterest|WhatsApp|; wv\)/i.test(ua);
  const android = /Android/.test(ua), samsung = /SamsungBrowser/.test(ua);
  const chrome = android && /Chrome\//.test(ua) && !redes && !/SamsungBrowser|EdgA|OPR\/|Firefox|MiuiBrowser|HuaweiBrowser|YaBrowser|DuckDuckGo|UCBrowser/.test(ua);
  const URL_APP = 'https://jeanosas26-oss.github.io/buenos-sabores/tienda.html?app=1';
  const EN_CHROME = 'intent://jeanosas26-oss.github.io/buenos-sabores/tienda.html?app=1#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=' + encodeURIComponent(URL_APP + '&b=1') + ';end';
  const ESPERA = 45; let falta = 0, reloj = null, rendido = false, tocado = false;
  const pedida = new URLSearchParams(location.search).has('app');
  let ev = null, esperando = null;
  const hero = document.querySelector('.hero'); if (!hero) return;
  const css = document.createElement('style');
  css.textContent = '.inst{display:flex;align-items:center;gap:12px;margin-top:16px;padding:12px;background:var(--card);border:1px solid var(--line);border-radius:var(--r)}'
    + '.inst img{width:48px;height:48px;border-radius:12px;flex:none}.inst span{flex:1;font-size:14px;color:var(--mut)}.inst b{display:block;font-size:16px;color:var(--ink)}'
    + '.inst .btn{width:auto;height:44px;padding:0 16px;flex:none}.inst-p{margin:0 0 16px;padding-left:20px}.inst-p li{margin-bottom:12px}'
    + '#instBody p{margin:0 0 16px}#instBody .btn+.btn{margin-top:12px}#instBody a.btn{display:flex;align-items:center;justify-content:center;text-decoration:none}'
    + '.inst-b{height:8px;border-radius:8px;background:var(--line);overflow:hidden;margin:0 0 16px}.inst-b i{display:block;height:100%;width:0;background:var(--grn);transition:width 1s linear}';
  document.head.appendChild(css);
  const box = document.createElement('div'); box.className = 'inst';
  box.innerHTML = '<img src="icon-192.png" alt=""><span><b>Llevá Buenos Sabores en el celu</b>Gratis y casi no ocupa lugar</span><button class="btn g" type="button" id="bInst">Instalar</button>';
  hero.appendChild(box);
  const hoja = document.createElement('section');
  hoja.className = 'sheet mid'; hoja.id = 'instalar'; hoja.setAttribute('role', 'dialog'); hoja.setAttribute('aria-label', 'Instalar la app');
  hoja.innerHTML = '<div class="sh-h"><h2>Instalar la app</h2><button class="ib" data-close aria-label="Cerrar">✕</button></div><div class="sh-b" id="instBody"></div>';
  document.body.appendChild(hoja);
  const abrir = () => { document.querySelectorAll('.sheet.on').forEach(s => s.classList.remove('on')); hoja.classList.add('on'); document.getElementById('ov').classList.add('on'); };
  const cerrar = () => { hoja.classList.remove('on'); document.getElementById('ov').classList.remove('on'); };
  function dibujar() {
    const c = document.getElementById('instBody');
    if (ev) {
      c.innerHTML = '<p>Te queda el ícono de Buenos Sabores en la pantalla, con los precios al día para hacer tu pedido.</p><button class="btn g" type="button" id="bInst2">Instalar ahora</button>';
      document.getElementById('bInst2').onclick = instalar; return;
    }
    const seguir = '<button class="btn o" type="button" data-close>Seguir sin instalar</button>';
    if (android && !chrome && !/[?&]b=1/.test(location.search)) {
      c.innerHTML = '<p>Para instalarla hay que abrirla en Chrome. Tocá el botón y se abre sola.</p><a class="btn g" id="bChrome" href="' + EN_CHROME + '">Abrir en Chrome</a>' + seguir; return;
    }
    if (chrome && !tocado) { // el toque también le hace falta a Chrome para habilitarla
      c.innerHTML = '<p>Te queda el ícono de Buenos Sabores en la pantalla, con los precios al día para hacer tu pedido.</p><button class="btn g" type="button" id="bInst2">Instalar ahora</button>' + seguir;
      document.getElementById('bInst2').onclick = instalar; return;
    }
    if (chrome && !rendido) { // el navegador todavía no dio permiso: se espera, con el botón listo apenas llega
      c.innerHTML = '<p><b>Preparando la instalación.</b> Tarda menos de un minuto. Quedate en esta pantalla: cuando esté lista aparece el botón <b>Instalar ahora</b>.</p><div class="inst-b"><i id="instBar"></i></div>' + seguir;
      if (!reloj) { falta = ESPERA; reloj = setInterval(() => {
        falta--; const b = document.getElementById('instBar'); if (b) b.style.width = Math.round((ESPERA - falta) / ESPERA * 100) + '%';
        if (ev || falta <= 0) { clearInterval(reloj); reloj = null; if (!ev) { rendido = true; if (hoja.classList.contains('on')) dibujar(); } }
      }, 1000); }
      return;
    }
    const pasos = ios ? (redes ? ['Tocá los tres puntos o la brújula de esta pantalla y elegí <b>Abrir en Safari</b> o <b>Abrir en el navegador</b>.'] : []).concat(['Tocá el botón <b>Compartir</b> del navegador (el cuadrado con la flecha para arriba).', 'Elegí <b>Agregar a inicio</b>.', 'Tocá <b>Agregar</b>.'])
      : samsung ? ['Tocá las <b>tres rayitas</b> de abajo a la derecha.', 'Elegí <b>Añadir página a</b>.', 'Tocá <b>Pantalla de inicio</b> y confirmá.']
        : ['Fijate si ya tenés el ícono de Buenos Sabores en el celular: si está, ya la instalaste.', 'Si no está, tocá los tres puntos que están <b>al lado de la dirección de la página</b>, arriba a la derecha.', 'Elegí <b>Agregar a la pantalla principal</b> y después <b>Instalar</b>.'];
    c.innerHTML = '<ol class="inst-p">' + pasos.map(p => '<li>' + p + '</li>').join('') + '</ol>' + seguir;
  }
  async function instalar() {
    tocado = true;
    if (!ev) { dibujar(); abrir(); return; }
    const e = ev; ev = null; cerrar();
    try { e.prompt(); const r = await e.userChoice; if (r && r.outcome === 'accepted') box.remove(); } catch (x) { dibujar(); abrir(); }
  }
  document.getElementById('bInst').onclick = instalar;
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); ev = e; if (hoja.classList.contains('on') || esperando) { clearTimeout(esperando); esperando = null; dibujar(); abrir(); } });
  addEventListener('appinstalled', () => { cerrar(); box.remove(); });
  // Llegó por el QR o el enlace de la app: se abre solo (en Android espera un momento a que el celular ofrezca instalar)
  if (pedida) esperando = setTimeout(() => { esperando = null; dibujar(); abrir(); }, 700);
})();
