/*
 * Radar de Mercado Turístico
 * Copyright © 2026 Sebastián E. Portillo. Todos los derechos reservados sobre el código.
 * Los textos, cuestionarios y metodología tienen el alcance indicado en LICENSE-CONTENT.md.
 */

(function () {
  const DEFAULT_SURVEY_TEMPLATE = {
  "version": 7,
  "segment": {
    "slug": "agencias-viajes",
    "name": "Agencias de viajes",
    "shortName": "Agencias de viajes",
    "publicPath": "index.html?segmento=agencias-viajes"
  },
  "page": {
    "appName": "Radar de Mercado Turístico",
    "documentTitle": "Agencias de viajes",
    "metaDescription": "Diagnóstico comercial, operativo y tecnológico para agencias de viajes y agentes independientes.",
    "navAdminLabel": "Panel admin",
    "eyebrow": "Investigación de mercado · agencias de viajes",
    "heroTitle": "¿Qué está frenando hoy el crecimiento de tu agencia?",
    "heroLead": "Buscamos detectar problemas reales en captación, cotización, seguimiento, venta, operación y postventa.",
    "badges": [
      "4–6 minutos",
      "Respuestas confidenciales",
      "Enfoque práctico"
    ],
    "briefTitle": "Qué buscamos entender",
    "briefText": "Qué problemas pesan más, cuál resolverías primero, qué tipo de solución tendría sentido y qué tan viable sería avanzar.",
    "briefFootnote": "No es una encuesta de satisfacción. Buscamos comprender prioridades reales y alternativas que podrían generar una mejora concreta.",
    "footerLeft": "Radar de Mercado Turístico",
    "footerRight": "Investigación aplicada · Agencias de viajes.",
    "submitTitle": "Enviar respuesta",
    "submitHelp": "Las respuestas se analizarán de forma agregada y confidencial.",
    "submitButton": "Enviar relevamiento",
    "successMessage": "Respuesta registrada. Gracias por compartir información concreta sobre la operación.",
    "notFoundTitle": "Cuestionario no disponible",
    "notFoundText": "El enlace puede ser incorrecto o la subweb todavía no está publicada.",
    "directoryTitle": "Elegí el relevamiento que querés responder",
    "directoryText": "Cada subweb contiene preguntas específicas para un perfil del ecosistema turístico.",
    "privacyText": "Las respuestas se analizarán de forma agregada y confidencial para identificar problemas y prioridades del sector.",
    "successTitle": "Respuesta registrada"
  },
  "theme": {
    "accent": "#2f4a60",
    "background": "#f5f7fa"
  },
  "sections": [
    {
      "id": "profile",
      "title": "Perfil de la organización",
      "description": "Lo mínimo necesario para contextualizar la respuesta.",
      "active": true,
      "questions": [
        {
          "id": "organization_name",
          "type": "short_text",
          "label": "Nombre de la organización o actividad",
          "help": "",
          "placeholder": "Opcional",
          "required": false,
          "active": true,
          "showInTable": true,
          "dataRole": "primary_name"
        },
        {
          "id": "organization_subtype",
          "type": "single_select",
          "label": "Tipo de organización",
          "help": "",
          "placeholder": "",
          "required": true,
          "active": true,
          "showInTable": true,
          "dataRole": "",
          "options": [
            {
              "id": "agencia_de_viajes",
              "label": "AGENCIA DE VIAJES",
              "help": "",
              "active": true
            },
            {
              "id": "agente_de_viajes_independiente",
              "label": "Agente de viajes independiente",
              "help": "",
              "active": true
            }
          ],
          "firstOption": "Seleccionar..."
        },
        {
          "id": "region_city",
          "type": "short_text",
          "label": "Ciudad / provincia / país",
          "help": "",
          "placeholder": "Ej. Rosario, Santa Fe, Argentina",
          "required": true,
          "active": true,
          "showInTable": false,
          "dataRole": ""
        },
        {
          "id": "respondent_role",
          "type": "short_text",
          "label": "Cargo o función de quien responde",
          "help": "",
          "placeholder": "Ej. dueño/a, gerente comercial, responsable operativo",
          "required": true,
          "active": true,
          "showInTable": false,
          "dataRole": ""
        }
      ]
    },
    {
      "id": "problems",
      "title": "Problemas prioritarios",
      "description": "Elegí los que más pesan hoy.",
      "active": true,
      "questions": [
        {
          "id": "top_problems",
          "type": "multi_select",
          "label": "¿Cuáles son hoy los principales problemas o frenos?",
          "help": "Elegí hasta 4. Después vamos a profundizar en el más importante.",
          "placeholder": "",
          "required": true,
          "active": true,
          "showInTable": true,
          "dataRole": "",
          "options": [
            {
              "id": "generar_consultas_de_calidad",
              "label": "Generar consultas de calidad",
              "help": "",
              "active": true
            },
            {
              "id": "responder_y_calificar_consultas_a_tiempo",
              "label": "Responder y calificar consultas a tiempo",
              "help": "",
              "active": true
            },
            {
              "id": "cotizar_con_rapidez",
              "label": "Cotizar con rapidez",
              "help": "",
              "active": true
            },
            {
              "id": "hacer_seguimiento_sin_perder_oportunidades",
              "label": "Hacer seguimiento sin perder oportunidades",
              "help": "",
              "active": true
            },
            {
              "id": "convertir_consultas_en_ventas",
              "label": "Convertir consultas en ventas",
              "help": "",
              "active": true
            },
            {
              "id": "comparar_proveedores_tarifas_y_condiciones",
              "label": "Comparar proveedores, tarifas y condiciones",
              "help": "",
              "active": true
            },
            {
              "id": "controlar_margenes_y_rentabilidad",
              "label": "Controlar márgenes y rentabilidad",
              "help": "",
              "active": true
            },
            {
              "id": "gestionar_reservas_documentacion_y_pagos",
              "label": "Gestionar reservas, documentación y pagos",
              "help": "",
              "active": true
            },
            {
              "id": "coordinar_cambios_reclamos_o_emergencias",
              "label": "Coordinar cambios, reclamos o emergencias",
              "help": "",
              "active": true
            },
            {
              "id": "fidelizar_y_generar_recompra",
              "label": "Fidelizar y generar recompra",
              "help": "",
              "active": true
            },
            {
              "id": "ordenar_whatsapp_email_y_canales_comerciales",
              "label": "Ordenar WhatsApp, email y canales comerciales",
              "help": "",
              "active": true
            },
            {
              "id": "medir_ventas_conversion_y_rendimiento",
              "label": "Medir ventas, conversión y rendimiento",
              "help": "",
              "active": true
            }
          ],
          "maxSelections": 4,
          "allowOther": true,
          "otherLabel": "Otro",
          "otherPlaceholder": "Describilo en pocas palabras"
        }
      ]
    },
    {
      "id": "main_problem",
      "title": "El problema que resolverías primero",
      "description": "Cómo se enfrenta hoy y qué resultado necesitás lograr.",
      "active": true,
      "questions": [
        {
          "id": "critical_problem",
          "type": "long_text",
          "label": "Si pudieras resolver un solo problema en los próximos meses, ¿cuál elegirías?",
          "help": "Pensá en el que más afecta los resultados, el tiempo de trabajo o la calidad.",
          "placeholder": "Describilo con tus palabras y de forma concreta.",
          "required": true,
          "active": true,
          "showInTable": true,
          "dataRole": ""
        },
        {
          "id": "current_workaround",
          "type": "long_text",
          "label": "¿Cómo lo están resolviendo hoy?",
          "help": "",
          "placeholder": "Contá brevemente qué hacen para salir del paso.",
          "required": false,
          "active": true,
          "showInTable": false,
          "dataRole": ""
        },
        {
          "id": "needed_outcomes",
          "type": "multi_select",
          "label": "¿Qué necesitarías poder hacer mejor para que ese problema deje de pesar?",
          "help": "Elegí hasta 3 resultados concretos.",
          "placeholder": "",
          "required": true,
          "active": true,
          "showInTable": true,
          "dataRole": "",
          "options": [
            {
              "id": "generar_consultas_de_mejor_calidad",
              "label": "Generar consultas de mejor calidad",
              "help": "",
              "active": true
            },
            {
              "id": "responder_y_calificar_consultas_mas_rapido",
              "label": "Responder y calificar consultas más rápido",
              "help": "",
              "active": true
            },
            {
              "id": "cotizar_sin_rehacer_trabajo_ni_perder_tiempo",
              "label": "Cotizar sin rehacer trabajo ni perder tiempo",
              "help": "",
              "active": true
            },
            {
              "id": "hacer_seguimiento_sin_perder_oportunidades",
              "label": "Hacer seguimiento sin perder oportunidades",
              "help": "",
              "active": true
            },
            {
              "id": "convertir_mas_consultas_en_ventas",
              "label": "Convertir más consultas en ventas",
              "help": "",
              "active": true
            },
            {
              "id": "ordenar_reservas_pagos_y_documentacion",
              "label": "Ordenar reservas, pagos y documentación",
              "help": "",
              "active": true
            },
            {
              "id": "reducir_errores_y_reclamos",
              "label": "Reducir errores y reclamos",
              "help": "",
              "active": true
            },
            {
              "id": "lograr_mas_recompra_y_recomendacion",
              "label": "Lograr más recompra y recomendación",
              "help": "",
              "active": true
            }
          ],
          "maxSelections": 3,
          "allowOther": true,
          "otherLabel": "Otro resultado",
          "otherPlaceholder": "Describilo en pocas palabras"
        },
        {
          "id": "success_signal",
          "type": "long_text",
          "label": "¿Qué tendría que cambiar para decir «esto mejoró de verdad»?",
          "help": "",
          "placeholder": "Una señal concreta: menos demoras, más previsibilidad, mejores resultados, menos reclamos u otra.",
          "required": true,
          "active": true,
          "showInTable": false,
          "dataRole": ""
        }
      ]
    },
    {
      "id": "priority",
      "title": "Urgencia e impacto",
      "description": "Dos datos rápidos para distinguir una molestia de una prioridad real.",
      "active": true,
      "questions": [
        {
          "id": "urgency",
          "type": "scale",
          "label": "¿Qué tan urgente es resolverlo?",
          "help": "",
          "placeholder": "",
          "required": true,
          "active": true,
          "showInTable": true,
          "dataRole": "",
          "min": 1,
          "max": 5,
          "scaleMin": 1,
          "scaleMax": 5,
          "minLabel": "Puede esperar",
          "maxLabel": "Requiere atención inmediata"
        },
        {
          "id": "impact",
          "type": "scale",
          "label": "Si se resolviera, ¿cuánto mejoraría los resultados o el funcionamiento de la actividad?",
          "help": "",
          "placeholder": "",
          "required": true,
          "active": true,
          "showInTable": true,
          "dataRole": "",
          "min": 1,
          "max": 5,
          "scaleMin": 1,
          "scaleMax": 5,
          "minLabel": "Mejoraría poco",
          "maxLabel": "Mejoraría muchísimo"
        }
      ]
    },
    {
      "id": "solutions",
      "title": "Soluciones que tendrían sentido",
      "description": "Qué tipo de apoyo podría ser útil y qué tan viable sería avanzar.",
      "active": true,
      "questions": [
        {
          "id": "desired_solutions",
          "type": "multi_select",
          "label": "¿Qué tipo de apoyo o solución tendría más sentido para abordar el problema principal?",
          "help": "Elegí hasta 4. No implica una decisión; buscamos entender qué enfoques resultan más útiles.",
          "placeholder": "",
          "required": true,
          "active": true,
          "showInTable": true,
          "dataRole": "",
          "options": [
            {
              "id": "diagnostico_y_ordenamiento_comercial",
              "label": "Diagnóstico y ordenamiento del proceso comercial",
              "help": "Revisar captación, respuesta, cotización, seguimiento y cierre.",
              "active": true
            },
            {
              "id": "sistema_consultas_seguimiento_crm",
              "label": "Sistema para ordenar consultas y seguimiento",
              "help": "Centralizar oportunidades, tareas y conversaciones sin perder contactos.",
              "active": true
            },
            {
              "id": "cotizador_y_comparador_proveedores",
              "label": "Cotizador y comparador de proveedores",
              "help": "Agilizar tarifas, alternativas, márgenes y presentación de propuestas.",
              "active": true
            },
            {
              "id": "automatizacion_reservas_pagos_documentacion",
              "label": "Automatización de reservas, pagos y documentación",
              "help": "Reducir tareas manuales, errores y demoras administrativas.",
              "active": true
            },
            {
              "id": "tablero_ventas_margenes",
              "label": "Tablero de ventas, conversión y márgenes",
              "help": "Contar con indicadores claros para decidir y corregir desvíos.",
              "active": true
            },
            {
              "id": "captacion_y_marketing_digital",
              "label": "Captación y marketing digital",
              "help": "Generar consultas de mejor calidad y medir qué canales funcionan.",
              "active": true
            },
            {
              "id": "fidelizacion_y_postventa",
              "label": "Fidelización y postventa",
              "help": "Mejorar recompra, recomendaciones y comunicación después del viaje.",
              "active": true
            },
            {
              "id": "integracion_whatsapp_email_canales",
              "label": "Integración de WhatsApp, email y otros canales",
              "help": "Unificar la atención y evitar información dispersa.",
              "active": true
            },
            {
              "id": "capacitacion_comercial_operativa",
              "label": "Capacitación comercial y operativa",
              "help": "Mejorar criterios, procesos y desempeño del equipo.",
              "active": true
            }
          ],
          "maxSelections": 4,
          "allowOther": true,
          "otherLabel": "Otra alternativa",
          "otherPlaceholder": "Describila en pocas palabras"
        },
        {
          "id": "willingness_to_invest",
          "type": "single_select",
          "label": "Si una solución concreta resolviera el problema principal, ¿qué tan viable sería destinar presupuesto?",
          "help": "Respondé según la situación actual, aunque la decisión dependa de otra persona.",
          "placeholder": "",
          "required": true,
          "active": true,
          "showInTable": true,
          "dataRole": "",
          "options": [
            {
              "id": "presupuesto_disponible",
              "label": "Sí, ya existe presupuesto o podría activarse",
              "help": "La organización podría avanzar si encuentra una alternativa adecuada.",
              "active": true
            },
            {
              "id": "viable_si_demuestra_impacto",
              "label": "Sería viable si demuestra un impacto claro",
              "help": "La decisión dependería de resultados esperados y una justificación concreta.",
              "active": true
            },
            {
              "id": "requiere_aprobacion",
              "label": "Podría evaluarse, pero requiere aprobación o reasignación",
              "help": "Depende de otras personas, áreas o instancias de decisión.",
              "active": true
            },
            {
              "id": "requiere_financiamiento_alianza",
              "label": "Solo sería posible mediante financiamiento, subsidio o alianza",
              "help": "Necesitaría una fuente externa o un esquema compartido.",
              "active": true
            },
            {
              "id": "hoy_no_viable",
              "label": "Hoy no sería viable destinar presupuesto",
              "help": "El problema existe, pero no hay capacidad de inversión en este momento.",
              "active": true
            },
            {
              "id": "no_sabe_no_decide",
              "label": "No lo sé o no participo de esa decisión",
              "help": "La persona que responde no define presupuesto o todavía no puede estimarlo.",
              "active": true
            }
          ],
          "firstOption": "Seleccionar..."
        },
        {
          "id": "budget_range",
          "type": "single_select",
          "label": "¿Qué rango de inversión inicial consideraría razonable?",
          "help": "Pensando en una primera implementación o proyecto de alcance acotado. Valores en USD o equivalente.",
          "placeholder": "",
          "required": true,
          "active": true,
          "showInTable": true,
          "dataRole": "",
          "options": [
            {
              "id": "hasta_usd_500",
              "label": "Hasta USD 500",
              "help": "",
              "active": true
            },
            {
              "id": "usd_500_1500",
              "label": "USD 500–1.500",
              "help": "",
              "active": true
            },
            {
              "id": "usd_1500_3000",
              "label": "USD 1.500–3.000",
              "help": "",
              "active": true
            },
            {
              "id": "usd_3000_7000",
              "label": "USD 3.000–7.000",
              "help": "",
              "active": true
            },
            {
              "id": "usd_7000_15000",
              "label": "USD 7.000–15.000",
              "help": "",
              "active": true
            },
            {
              "id": "mas_usd_15000",
              "label": "Más de USD 15.000",
              "help": "",
              "active": true
            },
            {
              "id": "depende_alcance",
              "label": "Dependería del alcance",
              "help": "",
              "active": true
            },
            {
              "id": "prefiere_no_responder",
              "label": "Prefiero no responder o no lo sé",
              "help": "",
              "active": true
            }
          ],
          "firstOption": "Seleccionar..."
        },
        {
          "id": "buying_timeline",
          "type": "single_select",
          "label": "Si se priorizara, ¿en qué plazo tendría sentido empezar?",
          "help": "Una estimación general es suficiente.",
          "placeholder": "",
          "required": true,
          "active": true,
          "showInTable": true,
          "dataRole": "",
          "options": [
            {
              "id": "proximas_4_semanas",
              "label": "En las próximas 4 semanas",
              "help": "",
              "active": true
            },
            {
              "id": "1_3_meses",
              "label": "En 1–3 meses",
              "help": "",
              "active": true
            },
            {
              "id": "3_6_meses",
              "label": "En 3–6 meses",
              "help": "",
              "active": true
            },
            {
              "id": "6_12_meses",
              "label": "En 6–12 meses",
              "help": "",
              "active": true
            },
            {
              "id": "sin_plazo_definido",
              "label": "No hay un plazo definido",
              "help": "",
              "active": true
            },
            {
              "id": "no_esta_previsto",
              "label": "No está previsto por ahora",
              "help": "",
              "active": true
            },
            {
              "id": "no_sabe_depende_otro",
              "label": "No lo sé o depende de otra persona",
              "help": "",
              "active": true
            }
          ],
          "firstOption": "Seleccionar..."
        },
        {
          "id": "solution_notes",
          "type": "long_text",
          "label": "¿Qué condición debería cumplir una solución para que realmente valga la pena?",
          "help": "Opcional. Por ejemplo: integración, rapidez, acompañamiento, facilidad de uso o resultados medibles.",
          "placeholder": "Podés mencionar una condición importante.",
          "required": false,
          "active": true,
          "showInTable": false,
          "dataRole": ""
        }
      ]
    },
    {
      "id": "sector_vision",
      "title": "Mirada sobre el turismo",
      "description": "Un bloque común para comparar la visión de empresas, profesionales y organismos.",
      "active": true,
      "questions": [
        {
          "id": "sector_urgent_problems",
          "type": "multi_select",
          "label": "Desde su perspectiva, ¿cuáles son hoy los problemas más urgentes que enfrenta el turismo?",
          "help": "Elegí hasta 3 para poder comparar respuestas entre segmentos.",
          "placeholder": "",
          "required": true,
          "active": true,
          "showInTable": true,
          "dataRole": "",
          "options": [
            {
              "id": "falta_de_planificacion_y_continuidad",
              "label": "Falta de planificación y continuidad de las políticas turísticas",
              "help": "",
              "active": true
            },
            {
              "id": "promocion_insuficiente_o_poco_segmentada",
              "label": "Promoción insuficiente o poco segmentada de destinos y productos",
              "help": "",
              "active": true
            },
            {
              "id": "conectividad_y_transporte",
              "label": "Conectividad y transporte insuficientes o costosos",
              "help": "",
              "active": true
            },
            {
              "id": "infraestructura_y_servicios_basicos",
              "label": "Infraestructura y servicios básicos deficientes",
              "help": "",
              "active": true
            },
            {
              "id": "presion_impositiva_y_costos",
              "label": "Presión impositiva, costos elevados y baja rentabilidad",
              "help": "",
              "active": true
            },
            {
              "id": "informalidad_y_competencia_desleal",
              "label": "Informalidad y competencia desleal",
              "help": "",
              "active": true
            },
            {
              "id": "falta_de_datos_y_medicion",
              "label": "Falta de datos, estadísticas y medición para decidir",
              "help": "",
              "active": true
            },
            {
              "id": "escasa_articulacion_publico_privada",
              "label": "Escasa articulación entre sector público, empresas y profesionales",
              "help": "",
              "active": true
            },
            {
              "id": "baja_profesionalizacion_y_capacitacion",
              "label": "Brechas de profesionalización y capacitación",
              "help": "",
              "active": true
            },
            {
              "id": "falta_de_financiamiento_e_inversion",
              "label": "Falta de financiamiento e inversión",
              "help": "",
              "active": true
            },
            {
              "id": "estacionalidad_y_concentracion_de_la_demanda",
              "label": "Estacionalidad y concentración de la demanda",
              "help": "",
              "active": true
            },
            {
              "id": "dificultad_para_generar_empleo_de_calidad",
              "label": "Dificultad para generar empleo de calidad",
              "help": "",
              "active": true
            },
            {
              "id": "problemas_de_seguridad_accesibilidad_o_sostenibilidad",
              "label": "Problemas de seguridad, accesibilidad o sostenibilidad",
              "help": "",
              "active": true
            },
            {
              "id": "baja_valoracion_social_y_politica_del_turismo",
              "label": "Baja valoración social y política de la actividad turística",
              "help": "",
              "active": true
            }
          ],
          "maxSelections": 3,
          "allowOther": true,
          "otherLabel": "Otro",
          "otherPlaceholder": "Describilo en pocas palabras"
        },
        {
          "id": "public_diagnosis_alignment",
          "type": "scale",
          "label": "¿Qué tan alineadas están hoy las prioridades públicas con los problemas reales de la actividad?",
          "help": "",
          "placeholder": "",
          "required": true,
          "active": true,
          "showInTable": true,
          "dataRole": "",
          "minLabel": "Muy poco alineadas",
          "maxLabel": "Muy alineadas",
          "scaleMin": 1,
          "scaleMax": 5
        },
        {
          "id": "public_sector_blind_spot",
          "type": "long_text",
          "label": "¿Qué problema del turismo sentís que hoy está siendo subestimado?",
          "help": "",
          "placeholder": "Opcional. Mencioná un tema concreto.",
          "required": false,
          "active": true,
          "showInTable": false,
          "dataRole": ""
        }
      ]
    },
    {
      "id": "contact",
      "title": "Contacto opcional",
      "description": "Solo si querés ampliar alguna respuesta o recibir conclusiones generales.",
      "active": true,
      "questions": [
        {
          "id": "email",
          "type": "email",
          "label": "Email",
          "help": "",
          "placeholder": "Opcional",
          "required": false,
          "active": true,
          "showInTable": false,
          "dataRole": "contact_email"
        },
        {
          "id": "phone",
          "type": "phone",
          "label": "Teléfono / WhatsApp",
          "help": "",
          "placeholder": "Opcional",
          "required": false,
          "active": true,
          "showInTable": false,
          "dataRole": "contact_phone"
        },
        {
          "id": "contact_ok",
          "type": "consent",
          "label": "Acepto que me contacten para ampliar la respuesta o compartir conclusiones generales del relevamiento.",
          "help": "",
          "placeholder": "",
          "required": false,
          "active": true,
          "showInTable": false,
          "dataRole": "contact_consent"
        }
      ]
    }
  ]
};

  function clone(value) { return JSON.parse(JSON.stringify(value)); }
  function isObject(value) { return value && typeof value === 'object' && !Array.isArray(value); }
  function mergeDeep(base, incoming) {
    const output = clone(base || {});
    (function merge(target, source) {
      Object.keys(source || {}).forEach(key => {
        if (Array.isArray(source[key])) target[key] = clone(source[key]);
        else if (isObject(source[key]) && isObject(target[key])) merge(target[key], source[key]);
        else if (source[key] !== undefined) target[key] = source[key];
      });
    })(output, incoming || {});
    return output;
  }
  function slugify(value, fallback = 'segmento') {
    const slug = String(value || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 72);
    return slug || `${fallback}-${Date.now().toString(36)}`;
  }
  function keyify(value, fallback = 'pregunta') {
    const key = String(value || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 64);
    return key || `${fallback}_${Date.now().toString(36)}`;
  }
  function uid(prefix = 'id') { return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`; }
  function escapeHtml(value) { return String(value ?? '').replace(/[&<>"]/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[char])); }
  function escapeAttr(value) { return escapeHtml(value).replace(/'/g, '&#39;'); }
  function normalize(value) { return String(value || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim(); }
  function allQuestions(config, onlyActive = false) {
    return (config?.sections || []).filter(section => !onlyActive || section.active !== false).flatMap(section => (section.questions || []).filter(question => !onlyActive || question.active !== false));
  }
  function findQuestion(config, id) { return allQuestions(config).find(question => question.id === id); }
  function optionLabel(question, value) {
    if (value === null || value === undefined || value === '') return '';
    const option = (question?.options || []).find(item => String(item.id) === String(value) || normalize(item.label) === normalize(value));
    return option?.label || String(value);
  }
  function answerLabel(question, value) {
    if (Array.isArray(value)) return value.map(item => optionLabel(question, item)).join(', ');
    if (typeof value === 'boolean') return value ? 'Sí' : 'No';
    if (question?.type === 'single_select') return optionLabel(question, value);
    return value === null || value === undefined ? '' : String(value);
  }
  function makeBlankConfig(name = 'Nuevo segmento', slug = '') {
    const resolvedSlug = slugify(slug || name);
    const config = clone(DEFAULT_SURVEY_TEMPLATE);

    config.version = 5;
    config.segment = {
      slug: resolvedSlug,
      name,
      shortName: name,
      publicPath: `index.html?segmento=${resolvedSlug}`
    };
    config.page = {
      ...config.page,
      documentTitle: `Relevamiento · ${name}`,
      metaDescription: `Relevamiento breve de problemas y prioridades para ${name}.`,
      eyebrow: 'Investigación del sector turístico',
      heroTitle: `¿Cuáles son hoy los principales desafíos de ${name}?`,
      heroLead: 'Una encuesta breve para identificar problemas concretos, prioridades y resultados necesarios.',
      badges: ['4–6 minutos', 'Respuestas confidenciales', 'Enfoque práctico'],
      briefTitle: 'Qué buscamos entender',
      briefText: 'Qué problemas pesan más, cuál resolverías primero, cómo lo enfrentás hoy y qué resultado necesitás conseguir.',
      briefFootnote: 'No es una encuesta de satisfacción. El foco está en situaciones concretas y prioridades reales.',
      footerRight: name,
      submitHelp: 'Las respuestas se analizarán de forma agregada y confidencial.',
      privacyText: 'Las respuestas se analizarán de forma agregada y confidencial para identificar problemas y prioridades del sector.'
    };

    const profile = config.sections.find(section => section.id === 'profile');
    if (profile) {
      profile.title = 'Perfil de la organización';
      profile.description = 'Lo mínimo necesario para contextualizar la respuesta.';
      profile.questions = [
      {
            "id": "organization_name",
            "type": "short_text",
            "label": "Nombre de la organización o actividad",
            "help": "",
            "placeholder": "Opcional",
            "required": false,
            "active": true,
            "showInTable": true,
            "dataRole": "primary_name"
      },
      {
            "id": "organization_subtype",
            "type": "short_text",
            "label": "Tipo de organización o perfil",
            "help": "",
            "placeholder": "",
            "required": true,
            "active": true,
            "showInTable": true,
            "dataRole": ""
      },
      {
            "id": "region_city",
            "type": "short_text",
            "label": "Ciudad / provincia / país",
            "help": "",
            "placeholder": "Ej. Rosario, Santa Fe, Argentina",
            "required": true,
            "active": true,
            "showInTable": false,
            "dataRole": ""
      },
      {
            "id": "respondent_role",
            "type": "short_text",
            "label": "Rol o función de quien responde",
            "help": "",
            "placeholder": "",
            "required": true,
            "active": true,
            "showInTable": false,
            "dataRole": ""
      }
];
    }

    const topQuestion = findQuestion(config, 'top_problems');
    if (topQuestion) {
      topQuestion.label = '¿Cuáles son hoy los principales problemas o frenos de la actividad?';
      topQuestion.help = 'Elegí hasta 4. Después vamos a profundizar en el más importante.';
      topQuestion.maxSelections = 4;
      topQuestion.options = [
      {
            "id": "conseguir_clientes_visitantes_usuarios_u_oportunidades",
            "label": "Conseguir clientes, visitantes, usuarios u oportunidades",
            "help": "",
            "active": true
      },
      {
            "id": "costos_elevados_o_baja_rentabilidad",
            "label": "Costos elevados o baja rentabilidad",
            "help": "",
            "active": true
      },
      {
            "id": "procesos_lentos_manuales_o_desordenados",
            "label": "Procesos lentos, manuales o desordenados",
            "help": "",
            "active": true
      },
      {
            "id": "dificultad_para_coordinar_personas_areas_u_organizaciones",
            "label": "Dificultad para coordinar personas, áreas u organizaciones",
            "help": "",
            "active": true
      },
      {
            "id": "falta_de_datos_o_informacion_para_decidir",
            "label": "Falta de datos o información para decidir",
            "help": "",
            "active": true
      },
      {
            "id": "estacionalidad_o_demanda_poco_previsible",
            "label": "Estacionalidad o demanda poco previsible",
            "help": "",
            "active": true
      },
      {
            "id": "regulacion_habilitaciones_o_burocracia",
            "label": "Regulación, habilitaciones o burocracia",
            "help": "",
            "active": true
      },
      {
            "id": "falta_de_personal_capacitacion_o_profesionalizacion",
            "label": "Falta de personal, capacitación o profesionalización",
            "help": "",
            "active": true
      },
      {
            "id": "dificultades_para_sostener_la_calidad_o_la_experiencia",
            "label": "Dificultades para sostener la calidad o la experiencia",
            "help": "",
            "active": true
      },
      {
            "id": "baja_visibilidad_promocion_o_posicionamiento",
            "label": "Baja visibilidad, promoción o posicionamiento",
            "help": "",
            "active": true
      }
];
    }

    const outcomeQuestion = findQuestion(config, 'needed_outcomes');
    if (outcomeQuestion) {
      outcomeQuestion.options = [
      {
            "id": "responder_mas_rapido",
            "label": "Responder más rápido",
            "help": "",
            "active": true
      },
      {
            "id": "coordinar_mejor_personas_y_tareas",
            "label": "Coordinar mejor personas y tareas",
            "help": "",
            "active": true
      },
      {
            "id": "evitar_errores_y_trabajo_duplicado",
            "label": "Evitar errores y trabajo duplicado",
            "help": "",
            "active": true
      },
      {
            "id": "anticipar_problemas_y_demanda",
            "label": "Anticipar problemas y demanda",
            "help": "",
            "active": true
      },
      {
            "id": "tomar_decisiones_con_mejor_informacion",
            "label": "Tomar decisiones con mejor información",
            "help": "",
            "active": true
      },
      {
            "id": "reducir_costos_o_tiempos",
            "label": "Reducir costos o tiempos",
            "help": "",
            "active": true
      },
      {
            "id": "mejorar_la_calidad_de_la_experiencia",
            "label": "Mejorar la calidad de la experiencia",
            "help": "",
            "active": true
      },
      {
            "id": "generar_resultados_mas_previsibles",
            "label": "Generar resultados más previsibles",
            "help": "",
            "active": true
      }
];
    }

    return config;
  }

  window.DEFAULT_SURVEY_TEMPLATE = DEFAULT_SURVEY_TEMPLATE;
  window.SurveyUtils = { clone, mergeDeep, slugify, keyify, uid, escapeHtml, escapeAttr, normalize, allQuestions, findQuestion, optionLabel, answerLabel, makeBlankConfig };
})();
