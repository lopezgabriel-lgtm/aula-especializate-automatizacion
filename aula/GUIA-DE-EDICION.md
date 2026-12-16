# Guía de edición del aula — Automatización de procesos

Todo el contenido del aula se edita en **un solo archivo: `aula/course.config.js`**.
Las pantallas se arman solas a partir de él. **No hay que editar HTML por módulo ni por unidad.**

> Regla de oro: para cambiar contenido, editás `course.config.js`. La lógica (desbloqueos, XP, insignias)
> vive en `progress.js` y normalmente **no se toca**.

---

## 0. Cargar un enlace (lo más habitual en esta etapa)
Hoy todos los materiales tienen `"url": ""` o `"youtubeId": ""` y se ven como **"Pendiente de carga"**.
Para incorporar un material, completá ese campo y listo: el aula lo muestra como disponible.

- **Videos de YouTube** (bienvenida, módulo, unidad): se carga solo el **ID**.
  En `https://www.youtube.com/watch?v=dQw4w9WgXcQ` el ID es `dQw4w9WgXcQ`.
- **Videos de resolución** (Sandbox / Nexo): se carga la URL completa (`https://youtu.be/...`); se abren en un popup.
- **Todo lo demás**: URL completa (Gamma, Drive, Sheets, Forms, Make...).

> Enlaces de Google Sheets/Docs/Drive en Sandbox y Nexo se ofrecen como **descarga directa**; los de Forms y Make
> se abren en una pestaña nueva.

## 1. Datos generales
```js
name: "Automatización de procesos",   // nombre del curso
nameHighlight: "procesos",            // palabra destacada en la portada y el sidebar
preview: true,                        // vista previa (ver punto 7)
subtitle: "...",                      // bajada que se ve en el Inicio
```

## 2. Inicio y bienvenida (`intro`)
Tres contenidos. **No cambies los `step`** (conectan con la lógica).
- `kind: "video"` → usa `youtubeId`. `kind: "pdf"` → usa `url`.
- `required: true` → hay que reproducir/abrir el recurso para poder marcarlo como completado.

## 3. Módulo
```js
{
  n: 1,                                   // NO cambiar
  title: "...", description: "...",
  href: "modulo.html?m=1",                // NO cambiar
  estimatedTime: "",                      // ej. "Aprox. 3 hs" (vacío = no se muestra)
  video: { youtubeId: "", duration: null },
  quizUrl: "",                            // cuestionario del módulo en Moodle
  objectives: [ ... ],                    // "¿Qué vas a aprender?" ([] = no se muestra)
  promptbook: { url: "", label: "Promptbook", description: "..." },
  units: [ ... ]
}
```

## 4. Unidad
```js
{
  n: 1, title: "...", description: "...",
  video: { youtubeId: "" },
  resources: [
    { id: "m1u1-material", category: "Material de estudio", type: "Presentación (Gamma)",
      label: "Presentación del tema", required: true, url: "",
      sandbox: { items: [ ...piezas... ] } },          // Sandbox: va DENTRO del material de estudio
    { id: "m1u1-doc", category: "Material complementario", type: "Documento PDF",
      label: "Material complementario", required: false, url: "" }
  ],
  nexo: {                                               // Proyecto Nexo (opcional por unidad)
    consigna: { url: "" },
    items: [ ...piezas... ]
  }
}
```
- `id`: **único y estable** (patrón `m<MÓDULO>u<UNIDAD>-<algo>`). Guarda el estado "realizado" del recurso.
- `category`: título del bloque. Varios recursos con la misma categoría se agrupan (ej. M5·U2 tiene dos complementarios).
- `required: true` = obligatorio para completar la unidad. Hoy solo el **Material de estudio** lo es.

### Piezas de Sandbox y Proyecto Nexo
```js
{ role: "recurso",  label: "Lista de cursos", type: "Planilla", url: "" }
{ role: "video",    label: "Video de resolución", type: "Video", url: "" }
{ role: "goldcopy", label: "Gold copy", type: "Escenario de Make", url: "" }
```
- `role` define el grupo; siempre se muestran en este orden: **Recursos → Video de resolución → Gold copy**.
- Se pueden poner **varias piezas del mismo rol** (ej. M3·U1 tiene tres gold copies).
- Las piezas son accesos secundarios: no suman XP ni cuentan para completar la unidad.
- Si una unidad no tiene Sandbox o Nexo, se borra el `sandbox` o el `nexo` y el bloque desaparece.

## 5. Evaluación final y certificación (`final`)
`quizUrl` (cuestionario final en Moodle) y `certUrl` (certificado). Mientras estén vacíos, la pantalla muestra
"pendiente de carga".

## 6. Cuestionarios y Moodle
Los cuestionarios se rinden en **Moodle** (el estudiante ya entra logueado por LTI). El aula **no conoce la nota**:
el estudiante marca el cuestionario como realizado para registrar su avance. Se aprueba con 7 o más.

## 7. Modo vista previa
- `preview: true` → lo pendiente (sin enlace) **no bloquea**: se puede recorrer el aula completa.
- `preview: false` → reglas reales: hay que abrir lo obligatorio, reproducir los videos de bienvenida y entrar
  a cada cuestionario. **Pasarlo a `false` recién cuando estén todos los enlaces cargados.**

## 8. XP e insignias
- XP: inicio 50 c/u · unidad 80 · cuestionario 40 · evaluación final 500 → **1650 XP**. Se configuran en
  `progress.js` (`UNIT_XP`, `MQUIZ_XP`, `INTRO_XP`, `FINAL_XP`); el total se calcula solo.
- Insignias: `ACHIEVEMENTS` en `progress.js` (nombre, imagen, hito y texto del modal).

## 9. Checklist antes de publicar
- [ ] Videos: bienvenida, 5 módulos y 10 unidades con `youtubeId`.
- [ ] Programa del curso, materiales de estudio, complementarios y Promptbooks con `url`.
- [ ] Sandbox y Proyecto Nexo: consigna y piezas con `url`.
- [ ] `quizUrl` de los 5 módulos, `final.quizUrl` y `final.certUrl`.
- [ ] Títulos marcados como `PENDIENTE DE VALIDACIÓN` revisados.
- [ ] `preview: false`.
- [ ] Recorrido completo probado (`npm start` + `/dev/launch`).
