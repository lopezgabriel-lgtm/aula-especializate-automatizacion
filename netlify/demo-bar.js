/* =========================================================================
   demo-bar.js — Barra de la VERSIÓN DE PRUEBA (Netlify).
   Muestra que es una versión de prueba y ofrece "Reiniciar progreso" para
   volver a recorrer el aula como estudiante nuevo.
   ========================================================================= */
(function () {
  'use strict';
  function mount() {
    if (document.querySelector('[data-demo-bar]')) return;
    var css = document.createElement('style');
    css.textContent =
      '.demo-bar{position:fixed;left:50%;transform:translateX(-50%);bottom:14px;white-space:nowrap;z-index:9000;display:flex;align-items:center;gap:10px;' +
      'background:#0d2b3e;color:#fff;font:600 12.5px/1.2 system-ui,-apple-system,Segoe UI,sans-serif;' +
      'padding:8px 8px 8px 14px;border-radius:999px;box-shadow:0 6px 20px rgba(13,43,62,.25)}' +
      '.demo-bar b{color:#ffcd02;font-weight:800}' +
      '.demo-bar button{border:0;border-radius:999px;padding:7px 12px;background:#28c1a6;color:#0d2b3e;' +
      'font:inherit;font-weight:800;cursor:pointer}.demo-bar button:hover{filter:brightness(1.08)}' +
      '@media (max-width:620px){.demo-bar{bottom:8px;font-size:11.5px}.demo-bar .demo-tx-long{display:none}}';
    document.head.appendChild(css);

    var bar = document.createElement('div');
    bar.className = 'demo-bar'; bar.setAttribute('data-demo-bar', '');
    bar.innerHTML = '<span><b>Versión de prueba</b><span class="demo-tx-long"> · el progreso se guarda en este navegador</span></span>' +
      '<button type="button" data-demo-reset>Reiniciar progreso</button>';
    document.body.appendChild(bar);

    bar.querySelector('[data-demo-reset]').addEventListener('click', function () {
      if (!window.confirm('¿Reiniciar el progreso? Vas a empezar el recorrido desde cero.')) return;
      try { if (window.AulaProgressRepo && window.AulaProgressRepo.clear) window.AulaProgressRepo.clear(); } catch (e) {}
      try { if (window.AulaProgress) window.AulaProgress.reset(); } catch (e) {}
      try { if (window.AulaProgressRepo && window.AulaProgressRepo.clear) window.AulaProgressRepo.clear(); } catch (e) {}
      window.location.href = 'index.html';
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
