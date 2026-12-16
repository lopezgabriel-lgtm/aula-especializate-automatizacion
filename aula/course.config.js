/* =========================================================================
   course.config.js — Automatización de procesos (especIAlizate)
   -------------------------------------------------------------------------
   Fuente única de contenido del aula. Las pantallas se arman solas a partir
   de este archivo (ver GUIA-DE-EDICION.md).

   ESTADO: estructura completa SIN enlaces. Todos los campos `url` y `youtubeId`
   vacíos ("") se muestran en el aula como "Pendiente de carga". Para incorporar
   un material, solo hay que completar su `url` (o `youtubeId` en los videos).

   preview: true  -> MODO VISTA PREVIA. Un recurso obligatorio, un cuestionario
                     o un video de la bienvenida SIN enlace no bloquea el avance,
                     para poder recorrer el aula completa.
   preview: false -> reglas reales: lo obligatorio hay que abrirlo. Pasar a false
                     recién cuando estén cargados todos los enlaces.
   ========================================================================= */
window.COURSE_CONFIG = {
  "name": "Automatización de procesos",
  "nameHighlight": "procesos",
  "slug": "automatizacion",
  "preview": true,
  "logo": "img/especializate-logo-blanco.png",
  "subtitle": "Diagnosticá y diseñá procesos, creá flujos sin código e integrá la IA en tus automatizaciones.",
  "links": {
    "rutas": "inicio.html",
    "progreso": "progreso.html",
    "badges": "badges.html"
  },

  /* ---------------------------------------------------------------------
     INICIO Y BIENVENIDA (3 contenidos; no cambiar los `step`)
     --------------------------------------------------------------------- */
  "intro": {
    "label": "Inicio y bienvenida",
    "href": "inicio.html",
    "eyebrow": "Bienvenida",
    "title": "Inicio y bienvenida",
    "description": "Antes de comenzar, conocé especIAlizate, el programa del curso y una introducción al recorrido. Al completar estos tres contenidos se habilita el Módulo 1.",
    "resources": [
      {
        "step": "intro.especializate",
        "required": true,
        "label": "Sobre especIAlizate",
        "kind": "video",
        "youtubeId": "ftVvmn23PqE",
        "description": "Mirá este video para conocer qué es especIAlizate y cómo está organizado el recorrido."
      },
      {
        "step": "intro.introduccion",
        "required": true,
        "label": "Introducción al curso",
        "kind": "video",
        "youtubeId": "",
        "description": "En este video vas a conocer la propuesta del curso y cómo se organiza el recorrido."
      },
      {
        "step": "intro.programa",
        "required": true,
        "label": "Programa del curso",
        "kind": "pdf",
        "url": "",
        "description": "Consultá el programa para conocer la propuesta formativa, los objetivos y la modalidad de cursada."
      }
    ]
  },

  /* ---------------------------------------------------------------------
     MÓDULOS
     Cada unidad tiene:
       resources : Material de estudio (obligatorio) y Material complementario.
                   El Sandbox va dentro del Material de estudio (la consigna
                   está en la presentación).
       nexo      : Proyecto Nexo (actividad progresiva, opcional).
     Piezas de Sandbox / Nexo: role = "recurso" | "video" | "goldcopy".
     --------------------------------------------------------------------- */
  "modules": [
    {
      "n": 1,
      "title": "Introducción a la automatización y la inteligencia artificial",
      "description": "En este módulo vas a conocer los fundamentos de la automatización de procesos y la inteligencia artificial. Vas a aprender a identificar oportunidades de mejora en tareas cotidianas, analizar procesos, evaluar qué conviene automatizar y utilizar la IA como asistente para fundamentar decisiones sin perder el criterio humano.",
      "href": "modulo.html?m=1",
      "estimatedTime": "",
      "video": { "youtubeId": "", "duration": null },
      "quizUrl": "",
      "objectives": [
        "Transformación digital y automatización.",
        "Conceptos fundamentales de inteligencia artificial generativa.",
        "Casos de uso en distintos sectores productivos.",
        "Identificación de tareas repetitivas y oportunidades de mejora.",
        "Análisis preliminar de procesos con IA.",
        "Uso de IA para la detección de oportunidades de automatización.",
        "Diagnóstico de un proceso susceptible de mejora."
      ],
      "promptbook": {
        "url": "",
        "label": "Promptbook",
        "description": "Prompts útiles para acompañarte en las prácticas de este módulo."
      },
      "units": [
        {
          "n": 1,
          "title": "Automatización e IA aplicada a procesos",
          "description": "Vas a conocer cómo funcionan las automatizaciones y de qué manera se complementan con la inteligencia artificial. Vas a aprender a observar tareas cotidianas como procesos, identificar sus pasos, reconocer actividades repetitivas y detectar oportunidades de mejora, utilizando la IA como asistente de análisis.",
          "video": { "youtubeId": "" },
          "resources": [
            {
              "id": "m1u1-material", "category": "Material de estudio", "type": "Presentación (Gamma)",
              "label": "Presentación del tema", "required": true, "url": "",
              "sandbox": { "items": [
                { "role": "goldcopy", "label": "Gold copy", "type": "PDF", "url": "" }
              ] }
            },
            { "id": "m1u1-doc", "category": "Material complementario", "type": "Documento PDF",
              "label": "Material complementario", "required": false, "url": "" }
          ],
          "nexo": {
            "consigna": { "url": "" },
            "items": [
              { "role": "goldcopy", "label": "Gold copy", "type": "PDF", "url": "" }
            ]
          }
        },
        {
          "n": 2,
          "title": "De la oportunidad a la decisión",
          "description": "Vas a aprender a evaluar y comparar oportunidades de automatización para decidir por dónde conviene empezar. Vas a analizar criterios como frecuencia, repetitividad, previsibilidad, información disponible, excepciones y beneficios esperados, utilizando la IA como apoyo para revisar y fundamentar tus decisiones.",
          "video": { "youtubeId": "" },
          "resources": [
            {
              "id": "m1u2-material", "category": "Material de estudio", "type": "Presentación (Gamma)",
              "label": "Presentación del tema", "required": true, "url": "",
              "sandbox": { "items": [
                { "role": "goldcopy", "label": "Gold copy", "type": "PDF", "url": "" }
              ] }
            },
            { "id": "m1u2-doc", "category": "Material complementario", "type": "Documento PDF",
              "label": "Material complementario", "required": false, "url": "" }
          ],
          "nexo": {
            "consigna": { "url": "" },
            "items": [
              { "role": "goldcopy", "label": "Gold copy", "type": "PDF", "url": "" }
            ]
          }
        }
      ]
    },
    {
      "n": 2,
      "title": "Pensamiento de procesos y diseño de flujos",
      "description": "En este módulo vas a aprender a transformar procesos en flujos de automatización. Vas a identificar sus componentes, organizar las acciones en una secuencia lógica e incorporar los datos, las variables y las decisiones necesarias para representar distintos recorridos y resultados.",
      "href": "modulo.html?m=2",
      "estimatedTime": "",
      "video": { "youtubeId": "", "duration": null },
      "quizUrl": "",
      "objectives": [
        "Eventos disparadores.",
        "Acciones y resultados.",
        "Variables y datos.",
        "Condiciones y lógica básica.",
        "Diseño visual de procesos.",
        "Asistencia de la IA en la descomposición de procesos.",
        "Identificación de entradas, salidas y decisiones con IA.",
        "Diseño lógico de una automatización."
      ],
      "promptbook": {
        "url": "",
        "label": "Promptbook",
        "description": "Prompts útiles para acompañarte en las prácticas de este módulo."
      },
      "units": [
        {
          "n": 1,
          "title": "Del proceso al flujo de automatización",
          "description": "Vas a aprender a transformar la descripción de un proceso en un flujo de trabajo claro y ordenado. Vas a identificar disparadores, acciones y resultados, representar secuencias mediante diagramas y utilizar la IA como asistente para diseñar y revisar los recorridos.",
          "video": { "youtubeId": "" },
          "resources": [
            {
              "id": "m2u1-material", "category": "Material de estudio", "type": "Presentación (Gamma)",
              "label": "Presentación del tema", "required": true, "url": "",
              "sandbox": { "items": [
                { "role": "goldcopy", "label": "Gold copy", "type": "PDF", "url": "" }
              ] }
            },
            { "id": "m2u1-doc", "category": "Material complementario", "type": "Documento PDF",
              "label": "Material complementario", "required": false, "url": "" }
          ],
          "nexo": {
            "consigna": { "url": "" },
            "items": [
              { "role": "goldcopy", "label": "Gold copy", "type": "PDF", "url": "" }
            ]
          }
        },
        {
          "n": 2,
          "title": "Datos, variables y decisiones",
          "description": "Vas a aprender a identificar y organizar la información que necesita un flujo para funcionar. Vas a trabajar con datos de entrada y salida, variables y condiciones, incorporando decisiones y recorridos alternativos para que el proceso pueda responder a distintas situaciones.",
          "video": { "youtubeId": "" },
          "resources": [
            {
              "id": "m2u2-material", "category": "Material de estudio", "type": "Presentación (Gamma)",
              "label": "Presentación del tema", "required": true, "url": "",
              "sandbox": { "items": [
                { "role": "recurso",  "label": "Solicitud de materiales", "type": "Planilla", "url": "" },
                { "role": "goldcopy", "label": "Gold copy", "type": "PDF", "url": "" }
              ] }
            },
            { "id": "m2u2-doc", "category": "Material complementario", "type": "Documento PDF",
              "label": "Material complementario", "required": false, "url": "" }
          ],
          "nexo": {
            "consigna": { "url": "" },
            "items": [
              { "role": "recurso",  "label": "Expediente Nexo", "type": "PDF", "url": "" },
              { "role": "goldcopy", "label": "Gold copy", "type": "PDF", "url": "" }
            ]
          }
        }
      ]
    },
    {
      "n": 3,
      "title": "Implementación de automatizaciones sin código",
      "description": "En este módulo vas a llevar a la práctica los procesos y flujos diseñados previamente. Vas a aprender a capturar y organizar información con Google Forms y Sheets, conectar aplicaciones mediante Make y configurar automatizaciones que transfieran datos y ejecuten acciones de manera automática.",
      "href": "modulo.html?m=3",
      "estimatedTime": "",
      "video": { "youtubeId": "", "duration": null },
      "quizUrl": "",
      "objectives": [
        "Captura de datos mediante formularios.",
        "Organización de información en planillas.",
        "Automatización de tareas recurrentes.",
        "Conexión entre aplicaciones.",
        "Asistencia de IA en configuración y validación de flujos.",
        "Primera automatización funcional."
      ],
      "promptbook": {
        "url": "",
        "label": "Promptbook",
        "description": "Prompts útiles para acompañarte en las prácticas de este módulo."
      },
      "units": [
        {
          "n": 1,
          "title": "Captura y organización de información",
          "description": "Vas a aprender a diseñar mecanismos para capturar y organizar información de manera estructurada. Vas a trabajar con Google Forms y Google Sheets, definir campos, tipos de datos y respuestas obligatorias, y utilizar la IA como asistente para revisar y mejorar las estructuras de captura.",
          "video": { "youtubeId": "" },
          "resources": [
            {
              "id": "m3u1-material", "category": "Material de estudio", "type": "Presentación (Gamma)",
              "label": "Presentación del tema", "required": true, "url": "",
              "sandbox": { "items": [
                { "role": "video",    "label": "Video de resolución", "type": "Video", "url": "" },
                { "role": "goldcopy", "label": "Gold copy", "type": "PDF", "url": "" },
                { "role": "goldcopy", "label": "Gold copy", "type": "Planilla", "url": "" },
                { "role": "goldcopy", "label": "Gold copy", "type": "Formulario", "url": "" }
              ] }
            },
            { "id": "m3u1-doc", "category": "Material complementario", "type": "Documento PDF",
              "label": "Material complementario", "required": false, "url": "" }
          ],
          "nexo": {
            "consigna": { "url": "" },
            "items": [
              { "role": "recurso",  "label": "Planilla actual", "type": "Planilla", "url": "" },
              { "role": "recurso",  "label": "Formulario", "type": "Formulario", "url": "" },
              { "role": "video",    "label": "Video de resolución", "type": "Video", "url": "" },
              { "role": "goldcopy", "label": "Gold copy", "type": "PDF", "url": "" },
              { "role": "goldcopy", "label": "Gold copy", "type": "Formulario", "url": "" },
              { "role": "goldcopy", "label": "Gold copy (respuestas)", "type": "Planilla", "url": "" }
            ]
          }
        },
        {
          "n": 2,
          "title": "Conexión de aplicaciones y automatización",
          "description": "Vas a aprender a conectar distintas aplicaciones mediante Make para automatizar el intercambio de información. Vas a trabajar con escenarios, módulos, disparadores, acciones y mapeo de datos, realizando pruebas y corrigiendo errores para construir una primera automatización funcional.",
          "video": { "youtubeId": "" },
          "resources": [
            {
              "id": "m3u2-material", "category": "Material de estudio", "type": "Presentación (Gamma)",
              "label": "Presentación del tema", "required": true, "url": "",
              "sandbox": { "items": [
                { "role": "recurso",  "label": "Formulario", "type": "Formulario", "url": "" },
                { "role": "recurso",  "label": "Lista de cursos", "type": "Planilla", "url": "" },
                { "role": "video",    "label": "Video de resolución", "type": "Video", "url": "" },
                { "role": "goldcopy", "label": "Gold copy", "type": "Planilla", "url": "" },
                { "role": "goldcopy", "label": "Gold copy", "type": "Escenario de Make", "url": "" }
              ] }
            },
            { "id": "m3u2-doc", "category": "Material complementario", "type": "Documento PDF",
              "label": "Material complementario", "required": false, "url": "" }
          ],
          "nexo": {
            "consigna": { "url": "" },
            "items": [
              { "role": "recurso",  "label": "Formulario", "type": "Formulario", "url": "" },
              { "role": "recurso",  "label": "Respuestas de la unidad anterior", "type": "Planilla", "url": "" },
              { "role": "recurso",  "label": "Matriz de casos de uso", "type": "Planilla", "url": "" },
              { "role": "video",    "label": "Video de resolución", "type": "Video", "url": "" },
              { "role": "goldcopy", "label": "Gold copy", "type": "Escenario de Make", "url": "" }
            ]
          }
        }
      ]
    },
    {
      "n": 4,
      "title": "Integración de inteligencia artificial en procesos",
      "description": "En este módulo vas a incorporar la inteligencia artificial como parte activa de tus automatizaciones. Vas a aprender a interpretar textos, clasificar solicitudes, extraer información relevante y utilizar esos datos para establecer condiciones, tomar decisiones y dirigir cada caso hacia el recorrido correspondiente.",
      "href": "modulo.html?m=4",
      "estimatedTime": "",
      "video": { "youtubeId": "", "duration": null },
      "quizUrl": "",
      "objectives": [
        "Clasificación automática de información.",
        "Extracción de datos relevantes.",
        "Generación, transformación y resumen de textos.",
        "Toma de decisiones y derivación dentro de flujos.",
        "Automatización de comunicaciones.",
        "Integración de IA en flujos de trabajo."
      ],
      "promptbook": {
        "url": "",
        "label": "Promptbook",
        "description": "Prompts útiles para acompañarte en las prácticas de este módulo."
      },
      "units": [
        {
          "n": 1,
          "title": "Clasificación y extracción de información con IA",
          "description": "Vas a aprender a utilizar la IA para transformar textos libres en información estructurada. Vas a trabajar con la clasificación de solicitudes, la extracción de datos relevantes y el diseño de instrucciones (prompts) para obtener respuestas organizadas en formatos que puedan integrarse y utilizarse dentro de una automatización.",
          "video": { "youtubeId": "" },
          "resources": [
            {
              "id": "m4u1-material", "category": "Material de estudio", "type": "Presentación (Gamma)",
              "label": "Presentación del tema", "required": true, "url": "",
              "sandbox": { "items": [
                { "role": "recurso",  "label": "Clasificación y extracción", "type": "Planilla", "url": "" },
                { "role": "video",    "label": "Video de resolución", "type": "Video", "url": "" },
                { "role": "goldcopy", "label": "Gold copy", "type": "Planilla", "url": "" },
                { "role": "goldcopy", "label": "Gold copy", "type": "Escenario de Make", "url": "" }
              ] }
            },
            { "id": "m4u1-doc", "category": "Material complementario", "type": "Documento PDF",
              "label": "Material complementario", "required": false, "url": "" }
          ],
          "nexo": {
            "consigna": { "url": "" },
            "items": [
              { "role": "video",    "label": "Video de resolución", "type": "Video", "url": "" },
              { "role": "goldcopy", "label": "Gold copy", "type": "Escenario de Make", "url": "" }
            ]
          }
        },
        {
          /* PENDIENTE DE VALIDACIÓN: el título no coincide con la descripción
             (ver M5·U1 y M5·U2). Se usa el título de la planilla hasta confirmarlo. */
          "n": 2,
          "title": "Generación de resultados y comunicaciones automáticas",
          "description": "Vas a aprender a utilizar la información procesada por la IA para tomar decisiones dentro de un flujo. Vas a trabajar con reglas de negocio, filtros y routers en Make para establecer condiciones, crear recorridos alternativos y derivar automáticamente cada solicitud según sus características.",
          "video": { "youtubeId": "" },
          "resources": [
            {
              "id": "m4u2-material", "category": "Material de estudio", "type": "Presentación (Gamma)",
              "label": "Presentación del tema", "required": true, "url": "",
              "sandbox": { "items": [
                { "role": "recurso",  "label": "Solicitudes de huéspedes", "type": "Planilla", "url": "" },
                { "role": "video",    "label": "Video de resolución", "type": "Video", "url": "" },
                { "role": "goldcopy", "label": "Gold copy", "type": "Planilla", "url": "" },
                { "role": "goldcopy", "label": "Gold copy", "type": "Escenario de Make", "url": "" }
              ] }
            },
            { "id": "m4u2-doc", "category": "Material complementario", "type": "Documento PDF",
              "label": "Material complementario", "required": false, "url": "" }
          ],
          "nexo": {
            "consigna": { "url": "" },
            "items": [
              { "role": "video",    "label": "Video de resolución", "type": "Video", "url": "" },
              { "role": "goldcopy", "label": "Gold copy", "type": "Escenario de Make", "url": "" }
            ]
          }
        }
      ]
    },
    {
      "n": 5,
      "title": "Proyecto integrador y construcción de portfolio",
      "description": "En este módulo vas a completar y validar tu proyecto de automatización. Vas a incorporar la generación de respuestas personalizadas con IA y el envío automático de comunicaciones, probar el funcionamiento integral del flujo, corregir errores y documentar la solución para presentarla como parte de tu portfolio.",
      "href": "modulo.html?m=5",
      "estimatedTime": "",
      "video": { "youtubeId": "", "duration": null },
      "quizUrl": "",
      "objectives": [
        "Desarrollo del proyecto final.",
        "Validación y pruebas.",
        "Documentación básica.",
        "Comunicación de resultados.",
        "Construcción de evidencias para portfolio.",
        "Asistencia de la IA en documentación de proyectos.",
        "Generación de materiales de presentación con IA.",
        "Uso de la IA para la optimización de entregables.",
        "Proyecto funcional aplicable a contextos laborales reales.",
        "Evidencia de competencias para portfolio e inserción laboral."
      ],
      "promptbook": {
        "url": "",
        "label": "Promptbook",
        "description": "Prompts útiles para acompañarte en las prácticas de este módulo."
      },
      "units": [
        {
          /* PENDIENTE DE VALIDACIÓN: en el listado del módulo figura como
             "Generación de respuestas y comunicaciones automáticas", que es lo
             que describe el texto. Se usa el título del bloque de la unidad. */
          "n": 1,
          "title": "Prueba, validación y mejora",
          "description": "Vas a aprender a generar respuestas personalizadas mediante IA utilizando la información disponible en cada proceso. Vas a trabajar con instrucciones, adaptación del contenido al contexto e integración con Gmail para automatizar el envío de comunicaciones, identificando qué casos pueden resolverse automáticamente y cuáles requieren intervención humana.",
          "video": { "youtubeId": "" },
          "resources": [
            {
              "id": "m5u1-material", "category": "Material de estudio", "type": "Presentación (Gamma)",
              "label": "Presentación del tema", "required": true, "url": "",
              "sandbox": { "items": [
                { "role": "recurso",  "label": "Consultas coworking", "type": "Planilla", "url": "" },
                { "role": "video",    "label": "Video de resolución", "type": "Video", "url": "" },
                { "role": "goldcopy", "label": "Gold copy", "type": "Escenario de Make", "url": "" }
              ] }
            },
            { "id": "m5u1-doc", "category": "Material complementario", "type": "Documento PDF",
              "label": "Material complementario", "required": false, "url": "" }
          ],
          "nexo": {
            "consigna": { "url": "" },
            "items": [
              { "role": "video",    "label": "Video de resolución", "type": "Video", "url": "" },
              { "role": "goldcopy", "label": "Gold copy", "type": "Escenario de Make", "url": "" }
            ]
          }
        },
        {
          "n": 2,
          "title": "Proyecto final y portfolio",
          "description": "Vas a aprender a integrar y validar una automatización como un sistema completo. Vas a realizar pruebas con distintos escenarios, comparar resultados esperados y obtenidos, identificar errores y oportunidades de mejora, y documentar el proyecto para comunicar el proceso, la solución y las competencias desarrolladas en un portfolio.",
          "video": { "youtubeId": "" },
          "resources": [
            {
              "id": "m5u2-material", "category": "Material de estudio", "type": "Presentación (Gamma)",
              "label": "Presentación del tema", "required": true, "url": "",
              "sandbox": { "items": [
                { "role": "goldcopy", "label": "Gold copy", "type": "Documento", "url": "" }
              ] }
            },
            { "id": "m5u2-doc", "category": "Material complementario", "type": "Documento PDF",
              "label": "Material complementario", "required": false, "url": "" },
            { "id": "m5u2-plantilla", "category": "Material complementario", "type": "Documento PDF",
              "label": "Plantilla de proyecto de automatización", "required": false, "url": "" }
          ],
          "nexo": {
            "consigna": { "url": "" },
            "items": [
              { "role": "goldcopy", "label": "Gold copy", "type": "Documento", "url": "" }
            ]
          }
        }
      ]
    }
  ],

  /* ---------------------------------------------------------------------
     EVALUACIÓN FINAL Y CERTIFICACIÓN (se rinden/validan en Moodle)
     --------------------------------------------------------------------- */
  "final": {
    "label": "Evaluación final",
    "href": "final.html",
    "description": "La evaluación final integra todo el recorrido. Se habilita al completar los cinco módulos; se rinde y se aprueba en Moodle, donde también se valida la disponibilidad de tu certificación.",
    "quizUrl": "",
    "certUrl": ""
  }
};
