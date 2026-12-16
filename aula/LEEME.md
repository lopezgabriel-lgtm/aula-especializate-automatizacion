# Aula virtual — Automatización de procesos (especIAlizate)

Aula gamificada con **avance secuencial**, **XP**, **insignias** y progreso guardado en el servidor (sin `localStorage`).
La interfaz es **data-driven**: el contenido vive en un único archivo (`course.config.js`) y las pantallas se
arman solas a partir de él.

> **¿Vas a cargar enlaces, videos o cambiar textos?** Mirá **`GUIA-DE-EDICION.md`**.

---

## Cómo se entra al aula
- **`index.html`**: portada / puente desde Moodle. Su botón lleva a `inicio.html`.
- **`inicio.html`**: entrada real del aula. Bienvenida y los 3 contenidos iniciales.

## Estructura del proyecto (carpeta plana, sin build)
```
index.html          <- portada (Moodle) -> entra a inicio.html
inicio.html         <- Inicio y bienvenida (3 contenidos iniciales)
modulo.html         <- Introducción de módulo   (plantilla única, lee ?m=N)
unidad.html         <- Pantalla de unidad        (plantilla única, lee ?m=N&u=K)
cuestionario.html   <- Cierre del módulo (cuestionario en Moodle, ?m=N)
final.html          <- Evaluación final + certificación
progreso.html       <- Mi progreso
badges.html         <- Mis logros (insignias)

course.config.js    <- * CONTENIDO DEL CURSO (fuente única, editable)
progress.js         <- lógica de avance/XP/insignias (no tocar salvo necesidad)
shell.js            <- sidebar + header
screens.js          <- render de las pantallas
tour.js             <- ayuda guiada / product tour
aula.css            <- estilos compartidos
img/                <- logos, insignias y recursos gráficos
```

## Cómo está armado el recorrido
```
Inicio y bienvenida            (3 contenidos: 50 XP c/u = 150)
  |- Módulo N (1 a 5)          (se abre al completar el módulo anterior)
  |    |- Introducción         (video + "¿Qué vas a aprender?" + Promptbook)
  |    |- Unidad 1 y 2         (video + material de estudio + complementario
  |    |                        + Sandbox + Proyecto Nexo; 80 XP c/u)
  |    |- Cuestionario         (cierre del módulo, en Moodle; 40 XP)
  |- Evaluación final          (se abre con los 5 módulos completos; 500 XP)
       |- Certificación        (se activa al marcar la evaluación final)
```

| Componente de unidad | Obligatorio | Qué es |
|---|---|---|
| Material de estudio | Sí | Presentación del tema (Gamma). Incluye la consigna del Sandbox. |
| Material complementario | No | Documento de apoyo (PDF). |
| Sandbox | No | Actividad práctica puntual: recursos, video de resolución y gold copy. |
| Proyecto Nexo | No | Actividad progresiva que atraviesa todo el curso: consigna, recursos, video y gold copy. |

## XP y total
- 3 contenidos iniciales × **50 XP** = 150.
- Por módulo: 2 unidades × **80 XP** + cuestionario **40 XP** = **200 XP** → × 5 = 1000.
- Evaluación final: **500 XP**.
- **Total: 1650 XP** (el porcentaje del header se calcula sobre este total).

## Reglas de desbloqueo (secuencial)
1. Los 3 contenidos iniciales están disponibles desde el arranque; completarlos abre el **Módulo 1**.
2. Dentro de un módulo, las **unidades se abren en orden**.
3. El **cuestionario del módulo** se habilita al completar las unidades.
4. Un módulo queda **completo** con sus unidades + cuestionario; recién ahí se abre el siguiente.
5. Con los **5 módulos** completos se abre la **Evaluación final**.
6. Al marcar la evaluación final se activa la **Certificación** (100 % / 1650 XP).

## Modo vista previa (`preview` en `course.config.js`)
Mientras los enlaces no estén cargados, todo material sin `url` (o video sin `youtubeId`) se muestra como
**"Pendiente de carga"**. Con `preview: true`, lo pendiente **no bloquea** el avance, así se puede recorrer el aula
completa. Con `preview: false` rigen las reglas reales: **no publicar con `false` mientras falten enlaces**, porque
el estudiante no podría avanzar.

## Insignias
| Insignia | Se obtiene al... | Imagen |
|---|---|---|
| **Iniciante** | completar los 3 contenidos iniciales | `img/insignia-iniciante.png` |
| **Explorador de procesos** | completar el **Módulo 1** | `img/insignia-explorador.png` |
| **Diseñador de flujos** | completar el **Módulo 2** | `img/insignia-disenador.png` |
| **Integrador** | completar el **Módulo 4** | `img/insignia-integrador.png` |
| **Automatizador** | completar el **Módulo 5** | `img/insignia-automatizador.png` |

Al desbloquear una insignia aparece un modal (una sola vez). La lógica está en `progress.js` (`ACHIEVEMENTS`).

## Ayuda guiada (product tour)
`tour.js` muestra recorridos la **primera vez** en cada pantalla, reabribles con el botón **"?"**. Recorridos:
**inicio**, **modulo**, **unidad**, **sandbox**, **nexo** y **cuestionario**. Los textos se editan en `STEPS`.

## Cómo probar / reiniciar
Ver el README del proyecto (`npm start` + `DEV_FAKE_LAUNCH=true` → `/dev/launch`). Desde la consola del navegador:
```js
AulaProgress.reset(); location.reload();   // borra el progreso y reinicia el tour
AulaTour.reset();                          // reinicia solo el tour
```
