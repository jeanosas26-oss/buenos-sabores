// 31/12/2026: último pan de miga x100. La web y la tienda miran el stock de JEANO Gestión: cuando se vende en la caja, las Promo Miga pasan solas a "agotada".
(() => {
  const PAN = '5d24b1c9', FIN = 'Promo Miga: agotada. ¡Gracias a todos los que la eligieron!';
  let agotada = false;
  const pintar = () => {
    if (!agotada) return;
    const av = document.getElementById('ultima-miga'); if (av && av.textContent !== FIN) av.textContent = FIN;
    document.querySelectorAll('.promo-card img[alt^="Promo Miga"], .pc img[alt^="Promo Miga"]').forEach(i => { const c = i.closest('.promo-card, .pc'); if (c && c.style.display !== 'none') c.style.display = 'none'; });
    document.querySelectorAll('.fx .cta').forEach(a => { if (a.style.display !== 'none') a.style.display = 'none'; });
  };
  window.migaStock = productos => {
    const p = (productos || []).find(x => String(x.id || '').startsWith(PAN)); if (!p) return;
    agotada = !(Number(p.sto) >= 1); // con medio paquete no alcanza para una promo entera
    pintar();
    if (agotada) new MutationObserver(pintar).observe(document.body, { childList: true, subtree: true });
  };
})();
