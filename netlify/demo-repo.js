/* =========================================================================
   demo-repo.js — Repositorio de progreso SOLO PARA LA VERSIÓN DE PRUEBA (Netlify).

   Reemplaza a aula-client/progress.repository.js, que necesita el gateway
   (sesión LTI + /api/progress). Acá no hay servidor: el progreso se guarda en
   el localStorage del navegador de quien prueba.

   - Mismo contrato que usa progress.js: ready / loadLocal / saveLocal.
   - Cada navegador (y cada ventana de incógnito) tiene su propio progreso.
   - NO usar en producción: el aula real persiste en el backend.
   ========================================================================= */
(function () {
  'use strict';
  var KEY = 'aula-automatizacion-demo:progress';
  var memory = null;

  function loadLocal() {
    try { var v = window.localStorage.getItem(KEY); return v != null ? v : memory; }
    catch (e) { return memory; }
  }
  function saveLocal(str) {
    memory = str;
    try { window.localStorage.setItem(KEY, str); } catch (e) { /* sin storage: queda en memoria */ }
  }
  function clear() {
    memory = null;
    try { window.localStorage.removeItem(KEY); } catch (e) {}
  }

  window.AulaProgressRepo = {
    mode: 'demo',
    ready: Promise.resolve(),
    loadLocal: loadLocal,
    saveLocal: saveLocal,
    loadRemote: function () { return Promise.resolve(null); },
    saveRemote: function () { return Promise.resolve(); },
    flush: function () {},
    resync: function () {},
    status: function () { return 'ok'; },
    clear: clear
  };
})();
