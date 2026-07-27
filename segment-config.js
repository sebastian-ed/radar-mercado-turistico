(function () {
  const DEFAULT_SURVEY_TEMPLATE = {
  "version": 2,
  "segment": {
    "slug": "agencias-viajes",
    "name": "Agentes y agencias de viajes",
    "shortName": "Agencias de viajes",
    "publicPath": "index.html?segmento=agencias-viajes"
  },
  "page": {
    "appName": "Radar de Mercado Turístico",
    "documentTitle": "Diagnóstico para agentes y agencias de viajes",
    "metaDescription": "Relevamiento breve para detectar problemas operativos, comerciales y tecnológicos de agentes y agencias de viajes.",
    "navAdminLabel": "Panel admin",
    "eyebrow": "Investigación de mercado · agencias de viajes",
    "heroTitle": "¿Qué está frenando hoy el crecimiento de tu agencia?",
    "heroLead": "Este relevamiento busca identificar problemas reales en ventas, cotización, seguimiento, operación y atención al pasajero. No es una encuesta de satisfacción ni una propuesta comercial.",
    "badges": [
      "5–7 minutos",
      "Respuestas confidenciales",
      "Foco en problemas concretos"
    ],
    "briefTitle": "Qué buscamos entender",
    "briefText": "Dónde se pierde tiempo, ventas o margen; cómo lo resolvés hoy; qué resultado tendría valor y qué tan urgente es mejorarlo.",
    "briefFootnote": "Las respuestas se analizan de manera agregada para detectar patrones del segmento.",
    "footerLeft": "Radar de Mercado Turístico",
    "footerRight": "Investigación aplicada para agentes y agencias de viajes.",
    "submitTitle": "Enviar respuesta",
    "submitHelp": "La información alimenta un panel privado de análisis.",
    "submitButton": "Enviar relevamiento",
    "successMessage": "Respuesta registrada. Gracias por compartir información concreta sobre tu operación.",
    "notFoundTitle": "Cuestionario no disponible",
    "notFoundText": "El enlace puede ser incorrecto o la subweb todavía no está publicada.",
    "directoryTitle": "Elegí el relevamiento que querés responder",
    "directoryText": "Cada subweb contiene preguntas específicas para un perfil profesional.",
    "privacyText": "Tus respuestas se usarán para analizar patrones y oportunidades del segmento.",
    "successTitle": "Respuesta registrada"
  },
  "theme": {
    "accent": "#2f4a60",
    "background": "#f5f7fa"
  },
  "sections": [
    {
      "id": "profile",
      "title": "Perfil de la actividad",
      "description": "Datos mínimos para comparar respuestas entre modelos de agencia y tamaños de operación.",
      "active": true,
      "questions": [
        {
          "id": "business_name",
          "type": "short_text",
          "label": "Nombre de la agencia o actividad",
          "help": "",
          "placeholder": "Ej. Viajes Horizonte / agente independiente",
          "required": true,
          "active": true,
          "showInTable": true,
          "dataRole": "primary_name"
        },
        {
          "id": "province",
          "type": "single_select",
          "label": "Provincia",
          "help": "",
          "placeholder": "",
          "required": false,
          "active": true,
          "showInTable": false,
          "dataRole": "",
          "firstOption": "Seleccionar...",
          "options": [
            {
              "id": "Buenos Aires",
              "label": "Buenos Aires",
              "help": "",
              "active": true
            },
            {
              "id": "CABA",
              "label": "CABA",
              "help": "",
              "active": true
            },
            {
              "id": "Catamarca",
              "label": "Catamarca",
              "help": "",
              "active": true
            },
            {
              "id": "Chaco",
              "label": "Chaco",
              "help": "",
              "active": true
            },
            {
              "id": "Chubut",
              "label": "Chubut",
              "help": "",
              "active": true
            },
            {
              "id": "Córdoba",
              "label": "Córdoba",
              "help": "",
              "active": true
            },
            {
              "id": "Corrientes",
              "label": "Corrientes",
              "help": "",
              "active": true
            },
            {
              "id": "Entre Ríos",
              "label": "Entre Ríos",
              "help": "",
              "active": true
            },
            {
              "id": "Formosa",
              "label": "Formosa",
              "help": "",
              "active": true
            },
            {
              "id": "Jujuy",
              "label": "Jujuy",
              "help": "",
              "active": true
            },
            {
              "id": "La Pampa",
              "label": "La Pampa",
              "help": "",
              "active": true
            },
            {
              "id": "La Rioja",
              "label": "La Rioja",
              "help": "",
              "active": true
            },
            {
              "id": "Mendoza",
              "label": "Mendoza",
              "help": "",
              "active": true
            },
            {
              "id": "Misiones",
              "label": "Misiones",
              "help": "",
              "active": true
            },
            {
              "id": "Neuquén",
              "label": "Neuquén",
              "help": "",
              "active": true
            },
            {
              "id": "Río Negro",
              "label": "Río Negro",
              "help": "",
              "active": true
            },
            {
              "id": "Salta",
              "label": "Salta",
              "help": "",
              "active": true
            },
            {
              "id": "San Juan",
              "label": "San Juan",
              "help": "",
              "active": true
            },
            {
              "id": "San Luis",
              "label": "San Luis",
              "help": "",
              "active": true
            },
            {
              "id": "Santa Cruz",
              "label": "Santa Cruz",
              "help": "",
              "active": true
            },
            {
              "id": "Santa Fe",
              "label": "Santa Fe",
              "help": "",
              "active": true
            },
            {
              "id": "Santiago del Estero",
              "label": "Santiago del Estero",
              "help": "",
              "active": true
            },
            {
              "id": "Tierra del Fuego",
              "label": "Tierra del Fuego",
              "help": "",
              "active": true
            },
            {
              "id": "Tucumán",
              "label": "Tucumán",
              "help": "",
              "active": true
            }
          ]
        },
        {
          "id": "city",
          "type": "short_text",
          "label": "Ciudad / localidad",
          "help": "",
          "placeholder": "Ej. Rosario",
          "required": false,
          "active": true,
          "showInTable": false,
          "dataRole": ""
        },
        {
          "id": "business_type",
          "type": "single_select",
          "label": "Tipo de operación",
          "help": "",
          "placeholder": "",
          "required": true,
          "active": true,
          "showInTable": true,
          "dataRole": "",
          "firstOption": "Seleccionar...",
          "options": [
            {
              "id": "agencia_minorista",
              "label": "Agencia minorista",
              "help": "",
              "active": true
            },
            {
              "id": "agencia_mayorista_operador",
              "label": "Mayorista / tour operador",
              "help": "",
              "active": true
            },
            {
              "id": "agencia_receptiva",
              "label": "Agencia receptiva",
              "help": "",
              "active": true
            },
            {
              "id": "agencia_online",
              "label": "Agencia principalmente online",
              "help": "",
              "active": true
            },
            {
              "id": "agente_independiente",
              "label": "Agente independiente",
              "help": "",
              "active": true
            },
            {
              "id": "modelo_mixto",
              "label": "Modelo mixto",
              "help": "",
              "active": true
            },
            {
              "id": "otro",
              "label": "Otro",
              "help": "",
              "active": true
            }
          ]
        },
        {
          "id": "team_size",
          "type": "single_select",
          "label": "Personas que trabajan en la operación",
          "help": "",
          "placeholder": "",
          "required": false,
          "active": true,
          "showInTable": false,
          "dataRole": "",
          "firstOption": "Seleccionar...",
          "options": [
            {
              "id": "1",
              "label": "1 persona",
              "help": "",
              "active": true
            },
            {
              "id": "2_3",
              "label": "2–3 personas",
              "help": "",
              "active": true
            },
            {
              "id": "4_10",
              "label": "4–10 personas",
              "help": "",
              "active": true
            },
            {
              "id": "11_25",
              "label": "11–25 personas",
              "help": "",
              "active": true
            },
            {
              "id": "mas_25",
              "label": "Más de 25 personas",
              "help": "",
              "active": true
            }
          ]
        },
        {
          "id": "years_active",
          "type": "single_select",
          "label": "Antigüedad en la actividad",
          "help": "",
          "placeholder": "",
          "required": false,
          "active": true,
          "showInTable": false,
          "dataRole": "",
          "firstOption": "Seleccionar...",
          "options": [
            {
              "id": "menos_1",
              "label": "Menos de 1 año",
              "help": "",
              "active": true
            },
            {
              "id": "1_3",
              "label": "1–3 años",
              "help": "",
              "active": true
            },
            {
              "id": "4_10",
              "label": "4–10 años",
              "help": "",
              "active": true
            },
            {
              "id": "11_20",
              "label": "11–20 años",
              "help": "",
              "active": true
            },
            {
              "id": "mas_20",
              "label": "Más de 20 años",
              "help": "",
              "active": true
            }
          ]
        },
        {
          "id": "sales_channel",
          "type": "single_select",
          "label": "Canal principal de atención y venta",
          "help": "",
          "placeholder": "",
          "required": false,
          "active": true,
          "showInTable": false,
          "dataRole": "",
          "firstOption": "Seleccionar...",
          "options": [
            {
              "id": "local_fisico",
              "label": "Local físico",
              "help": "",
              "active": true
            },
            {
              "id": "whatsapp_redes",
              "label": "WhatsApp y redes sociales",
              "help": "",
              "active": true
            },
            {
              "id": "web_online",
              "label": "Web / venta online",
              "help": "",
              "active": true
            },
            {
              "id": "corporativo_b2b",
              "label": "Clientes corporativos / B2B",
              "help": "",
              "active": true
            },
            {
              "id": "mixto",
              "label": "Combinación de canales",
              "help": "",
              "active": true
            }
          ]
        },
        {
          "id": "decision_role",
          "type": "single_select",
          "label": "Tu participación en decisiones de inversión",
          "help": "",
          "placeholder": "",
          "required": true,
          "active": true,
          "showInTable": false,
          "dataRole": "",
          "firstOption": "Seleccionar...",
          "options": [
            {
              "id": "dueno_decisor",
              "label": "Soy dueño/a o decido directamente",
              "help": "",
              "active": true
            },
            {
              "id": "socio_direccion",
              "label": "Soy socio/a o parte de la dirección",
              "help": "",
              "active": true
            },
            {
              "id": "gestion_influencia",
              "label": "Gestiono el área e influyo en la decisión",
              "help": "",
              "active": true
            },
            {
              "id": "ejecuto_no_decidido",
              "label": "Ejecuto, pero no decido presupuesto",
              "help": "",
              "active": true
            },
            {
              "id": "otro",
              "label": "Otro",
              "help": "",
              "active": true
            }
          ]
        },
        {
          "id": "role_title",
          "type": "short_text",
          "label": "Cargo / función",
          "help": "",
          "placeholder": "Ej. dueña, gerente comercial, agente de ventas",
          "required": false,
          "active": true,
          "showInTable": false,
          "dataRole": ""
        },
        {
          "id": "monthly_inquiries",
          "type": "single_select",
          "label": "Consultas comerciales aproximadas por mes",
          "help": "",
          "placeholder": "",
          "required": false,
          "active": true,
          "showInTable": false,
          "dataRole": "",
          "firstOption": "No sabe / no responde",
          "options": [
            {
              "id": "menos_25",
              "label": "Menos de 25",
              "help": "",
              "active": true
            },
            {
              "id": "25_100",
              "label": "25–100",
              "help": "",
              "active": true
            },
            {
              "id": "101_300",
              "label": "101–300",
              "help": "",
              "active": true
            },
            {
              "id": "301_1000",
              "label": "301–1.000",
              "help": "",
              "active": true
            },
            {
              "id": "mas_1000",
              "label": "Más de 1.000",
              "help": "",
              "active": true
            }
          ]
        }
      ]
    },
    {
      "id": "problems",
      "title": "Problemas prioritarios",
      "description": "Elegí hasta 5. La prioridad importa más que una lista interminable de molestias.",
      "active": true,
      "questions": [
        {
          "id": "top_problems",
          "type": "multi_select",
          "label": "¿Qué problemas afectan más hoy a tu operación?",
          "help": "Elegí entre 1 y 5 opciones.",
          "placeholder": "",
          "required": true,
          "active": true,
          "showInTable": false,
          "dataRole": "",
          "options": [
            {
              "id": "generar_consultas_calificadas",
              "label": "Generar consultas realmente calificadas",
              "help": "Llegan pocos prospectos o muchos sin intención real de compra.",
              "active": true
            },
            {
              "id": "baja_conversion",
              "label": "Baja conversión de consultas a ventas",
              "help": "Se cotiza mucho, pero se concreta poco.",
              "active": true
            },
            {
              "id": "cotizaciones_lentas_manual",
              "label": "Cotizaciones lentas o demasiado manuales",
              "help": "Armar propuestas consume muchas horas y retrasa la respuesta.",
              "active": true
            },
            {
              "id": "seguimiento_consultas",
              "label": "Falta de seguimiento sistemático de consultas",
              "help": "Oportunidades que quedan olvidadas o se retoman tarde.",
              "active": true
            },
            {
              "id": "clientes_comparan_desaparecen",
              "label": "Clientes que comparan y desaparecen",
              "help": "Cuesta sostener valor frente al precio y cerrar la operación.",
              "active": true
            },
            {
              "id": "margenes_comisiones",
              "label": "Márgenes o comisiones difíciles de controlar",
              "help": "No siempre queda claro qué productos, ventas o canales son rentables.",
              "active": true
            },
            {
              "id": "informacion_proveedores_dispersa",
              "label": "Información de proveedores dispersa",
              "help": "Tarifas, condiciones y contactos repartidos en múltiples fuentes.",
              "active": true
            },
            {
              "id": "datos_clientes_desordenados",
              "label": "Base de clientes y conversaciones desordenadas",
              "help": "Datos repartidos entre WhatsApp, planillas, correos y personas.",
              "active": true
            },
            {
              "id": "tareas_repetitivas",
              "label": "Demasiadas tareas administrativas repetitivas",
              "help": "Carga manual, recordatorios, documentación y controles consumen tiempo.",
              "active": true
            },
            {
              "id": "pagos_cobranzas_tipo_cambio",
              "label": "Pagos, cobranzas y variaciones de tipo de cambio",
              "help": "Complejidad para presupuestar, cobrar y mantener condiciones.",
              "active": true
            },
            {
              "id": "postventa_emergencias",
              "label": "Postventa, cambios y emergencias del pasajero",
              "help": "La atención posterior a la venta desordena la operación.",
              "active": true
            },
            {
              "id": "contenido_marketing",
              "label": "Falta de constancia o resultados en marketing",
              "help": "Cuesta producir contenido y convertirlo en consultas.",
              "active": true
            },
            {
              "id": "estacionalidad",
              "label": "Estacionalidad y meses de baja demanda",
              "help": "Dependencia de temporadas, fechas o productos puntuales.",
              "active": true
            },
            {
              "id": "fidelizacion_recompra",
              "label": "Poca recompra, recomendación o fidelización",
              "help": "La relación termina después del viaje y hay que volver a captar desde cero.",
              "active": true
            },
            {
              "id": "capacitacion_equipo",
              "label": "Capacitación y estandarización del equipo",
              "help": "Resultados variables según quién atiende o arma la propuesta.",
              "active": true
            },
            {
              "id": "otro",
              "label": "Otro",
              "help": "Un problema importante no incluido en la lista.",
              "active": true
            }
          ],
          "maxSelections": 5,
          "allowOther": true,
          "otherLabel": "Otro problema relevante",
          "otherPlaceholder": "Describilo en pocas palabras"
        }
      ]
    },
    {
      "id": "diagnosis",
      "title": "Problema crítico y forma actual de resolverlo",
      "description": "Buscamos el problema que genera pérdida real de tiempo, ventas, margen o calidad.",
      "active": true,
      "questions": [
        {
          "id": "hair_on_fire",
          "type": "long_text",
          "label": "Si mañana pudieras resolver un solo problema, ¿cuál elegirías y por qué?",
          "help": "",
          "placeholder": "Ej. perdemos ventas porque tardamos horas en cotizar y el cliente recibe antes propuestas de otras agencias.",
          "required": true,
          "active": true,
          "showInTable": false,
          "dataRole": ""
        },
        {
          "id": "current_workaround",
          "type": "long_text",
          "label": "¿Cómo lo resolvés hoy?",
          "help": "",
          "placeholder": "Ej. planillas, WhatsApp, notas, memoria del equipo, CRM, herramientas separadas...",
          "required": false,
          "active": true,
          "showInTable": false,
          "dataRole": ""
        },
        {
          "id": "estimated_loss",
          "type": "long_text",
          "label": "¿Qué costo genera actualmente?",
          "help": "",
          "placeholder": "Ej. horas por semana, ventas perdidas, reclamos, errores, margen o estrés operativo.",
          "required": false,
          "active": true,
          "showInTable": false,
          "dataRole": ""
        },
        {
          "id": "success_metric",
          "type": "long_text",
          "label": "¿Qué resultado demostraría que la solución funcionó?",
          "help": "",
          "placeholder": "Ej. responder en 15 minutos, recuperar 20% de consultas, reducir tareas manuales o aumentar recompra.",
          "required": false,
          "active": true,
          "showInTable": false,
          "dataRole": ""
        },
        {
          "id": "jobs_to_be_done",
          "type": "multi_select",
          "label": "¿Qué necesitás lograr con una solución?",
          "help": "",
          "placeholder": "",
          "required": false,
          "active": true,
          "showInTable": false,
          "dataRole": "",
          "options": [
            {
              "id": "responder_mas_rapido",
              "label": "Responder y cotizar más rápido",
              "help": "Reducir la demora entre consulta y propuesta.",
              "active": true
            },
            {
              "id": "aumentar_conversion",
              "label": "Convertir más consultas en ventas",
              "help": "Mejorar seguimiento, argumentos y cierre.",
              "active": true
            },
            {
              "id": "centralizar_clientes",
              "label": "Centralizar clientes y conversaciones",
              "help": "Tener historial, tareas y datos en un solo lugar.",
              "active": true
            },
            {
              "id": "automatizar_seguimiento",
              "label": "Automatizar seguimientos y recordatorios",
              "help": "Evitar oportunidades olvidadas.",
              "active": true
            },
            {
              "id": "estandarizar_cotizaciones",
              "label": "Estandarizar cotizaciones y propuestas",
              "help": "Mantener calidad y velocidad sin depender de una persona.",
              "active": true
            },
            {
              "id": "medir_rentabilidad",
              "label": "Medir rentabilidad y desempeño",
              "help": "Saber qué canales, productos y acciones funcionan.",
              "active": true
            },
            {
              "id": "reducir_administracion",
              "label": "Reducir tareas administrativas",
              "help": "Liberar tiempo para vender y atender.",
              "active": true
            },
            {
              "id": "generar_demanda",
              "label": "Generar demanda más previsible",
              "help": "Captar mejores consultas de forma sostenida.",
              "active": true
            },
            {
              "id": "mejorar_postventa",
              "label": "Ordenar postventa y atención al pasajero",
              "help": "Resolver cambios, documentación y emergencias con menos fricción.",
              "active": true
            },
            {
              "id": "aumentar_recompra",
              "label": "Aumentar recompra y recomendaciones",
              "help": "Extender la relación después del viaje.",
              "active": true
            }
          ]
        }
      ]
    },
    {
      "id": "purchase",
      "title": "Urgencia, impacto y capacidad de inversión",
      "description": "Esto permite separar un problema interesante de una oportunidad comercial concreta.",
      "active": true,
      "questions": [
        {
          "id": "urgency",
          "type": "scale",
          "label": "Urgencia del problema principal",
          "help": "",
          "placeholder": "",
          "required": true,
          "active": true,
          "showInTable": true,
          "dataRole": "",
          "scaleMin": 1,
          "scaleMax": 5,
          "minLabel": "Puede esperar",
          "maxLabel": "Crítico / inmediato"
        },
        {
          "id": "impact",
          "type": "scale",
          "label": "Impacto si se resolviera",
          "help": "",
          "placeholder": "",
          "required": true,
          "active": true,
          "showInTable": true,
          "dataRole": "",
          "scaleMin": 1,
          "scaleMax": 5,
          "minLabel": "Menor",
          "maxLabel": "Alto impacto comercial"
        },
        {
          "id": "willingness_to_pay",
          "type": "single_select",
          "label": "Disposición a invertir en una solución externa",
          "help": "",
          "placeholder": "",
          "required": true,
          "active": true,
          "showInTable": true,
          "dataRole": "",
          "firstOption": "Seleccionar...",
          "options": [
            {
              "id": "si_presupuesto",
              "label": "Sí, ya existe presupuesto",
              "help": "",
              "active": true
            },
            {
              "id": "si_retorno_claro",
              "label": "Sí, si el retorno es claro",
              "help": "",
              "active": true
            },
            {
              "id": "probablemente_piloto",
              "label": "Probablemente, empezaría con una prueba o piloto",
              "help": "",
              "active": true
            },
            {
              "id": "necesita_aprobacion",
              "label": "Depende de aprobación de otra persona",
              "help": "",
              "active": true
            },
            {
              "id": "hoy_no_presupuesto",
              "label": "Hoy no hay presupuesto",
              "help": "",
              "active": true
            },
            {
              "id": "no_contrataria",
              "label": "No contrataría apoyo externo",
              "help": "",
              "active": true
            }
          ]
        },
        {
          "id": "budget_range",
          "type": "single_select",
          "label": "Rango mensual o por proyecto posible",
          "help": "",
          "placeholder": "",
          "required": false,
          "active": true,
          "showInTable": false,
          "dataRole": "",
          "firstOption": "No sabe / no responde",
          "options": [
            {
              "id": "hasta_usd_100",
              "label": "Hasta USD 100",
              "help": "",
              "active": true
            },
            {
              "id": "usd_100_300",
              "label": "USD 100–300",
              "help": "",
              "active": true
            },
            {
              "id": "usd_300_700",
              "label": "USD 300–700",
              "help": "",
              "active": true
            },
            {
              "id": "usd_700_1500",
              "label": "USD 700–1.500",
              "help": "",
              "active": true
            },
            {
              "id": "mas_usd_1500",
              "label": "Más de USD 1.500",
              "help": "",
              "active": true
            },
            {
              "id": "depende_alcance",
              "label": "Depende del alcance y retorno",
              "help": "",
              "active": true
            }
          ]
        },
        {
          "id": "buying_timeline",
          "type": "single_select",
          "label": "Cuándo podría evaluarse una solución",
          "help": "",
          "placeholder": "",
          "required": false,
          "active": true,
          "showInTable": false,
          "dataRole": "",
          "firstOption": "Seleccionar...",
          "options": [
            {
              "id": "0_30_dias",
              "label": "En los próximos 30 días",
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
              "id": "sin_fecha",
              "label": "No hay una fecha definida",
              "help": "",
              "active": true
            }
          ]
        }
      ]
    },
    {
      "id": "solutions",
      "title": "Tipos de apoyo que podrían aportar valor",
      "description": "Esta sección valida formatos posibles sin reemplazar el diagnóstico anterior.",
      "active": true,
      "questions": [
        {
          "id": "desired_services",
          "type": "multi_select",
          "label": "¿Qué tipo de apoyo tendría más valor para tu operación?",
          "help": "Elegí hasta 4 opciones.",
          "placeholder": "",
          "required": false,
          "active": true,
          "showInTable": false,
          "dataRole": "",
          "options": [
            {
              "id": "crm_pipeline",
              "label": "Implementación o mejora de CRM comercial",
              "help": "Pipeline, historial, tareas y seguimiento de oportunidades.",
              "active": true
            },
            {
              "id": "automatizacion_seguimiento",
              "label": "Automatización de seguimientos por WhatsApp o email",
              "help": "Recordatorios y recontacto sin depender de la memoria.",
              "active": true
            },
            {
              "id": "automatizacion_cotizaciones",
              "label": "Sistema para acelerar cotizaciones y propuestas",
              "help": "Plantillas, información centralizada y generación más rápida.",
              "active": true
            },
            {
              "id": "tablero_metricas",
              "label": "Tablero de ventas, conversión y rentabilidad",
              "help": "Indicadores simples para decidir con datos.",
              "active": true
            },
            {
              "id": "marketing_leads",
              "label": "Estrategia de marketing y generación de leads",
              "help": "Campañas, canales, contenidos y medición.",
              "active": true
            },
            {
              "id": "chatbot_atencion",
              "label": "Chatbot o asistente para primera atención",
              "help": "Calificación inicial y respuestas frecuentes.",
              "active": true
            },
            {
              "id": "web_landing_motor",
              "label": "Web, landing pages o sistema de reservas",
              "help": "Mejorar presencia, captación o autogestión.",
              "active": true
            },
            {
              "id": "orden_procesos",
              "label": "Consultoría para ordenar procesos comerciales y operativos",
              "help": "Flujos, responsables, estándares y controles.",
              "active": true
            },
            {
              "id": "capacitacion_ventas",
              "label": "Capacitación comercial y de atención",
              "help": "Conversión, seguimiento, propuesta de valor y experiencia.",
              "active": true
            },
            {
              "id": "postventa_fidelizacion",
              "label": "Automatización de postventa y fidelización",
              "help": "Recompra, recomendaciones, encuestas y campañas.",
              "active": true
            },
            {
              "id": "gestion_proveedores",
              "label": "Organización de proveedores, tarifas y condiciones",
              "help": "Información operativa accesible y actualizada.",
              "active": true
            },
            {
              "id": "otro",
              "label": "Otro",
              "help": "Un formato no listado.",
              "active": true
            }
          ],
          "maxSelections": 4,
          "allowOther": true,
          "otherLabel": "Otro tipo de apoyo",
          "otherPlaceholder": "Describilo en pocas palabras"
        },
        {
          "id": "evidence_notes",
          "type": "long_text",
          "label": "¿Hay algo más que ayude a entender el problema?",
          "help": "",
          "placeholder": "Ejemplos, restricciones, herramientas actuales, intentos anteriores o contexto.",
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
      "description": "Solo para profundizar la respuesta. No es obligatorio.",
      "active": true,
      "questions": [
        {
          "id": "respondent_name",
          "type": "short_text",
          "label": "Nombre",
          "help": "",
          "placeholder": "Opcional",
          "required": false,
          "active": true,
          "showInTable": false,
          "dataRole": "contact_name"
        },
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
    return {
      version: 2,
      segment: { slug: resolvedSlug, name, shortName: name, publicPath: `index.html?segmento=${resolvedSlug}` },
      page: {
        appName: 'Radar de Mercado Turístico', documentTitle: `Diagnóstico · ${name}`, metaDescription: `Relevamiento dirigido a ${name}.`, navAdminLabel: 'Panel admin',
        eyebrow: 'Investigación de mercado', heroTitle: `Queremos entender los desafíos de ${name}`, heroLead: 'Respondé este relevamiento breve para ayudarnos a detectar problemas concretos, prioridades y oportunidades de mejora.',
        badges: ['5 minutos', 'Respuestas confidenciales'], briefTitle: 'Qué buscamos entender', briefText: 'Problemas actuales, impacto, urgencia y resultados esperados.', briefFootnote: 'Las respuestas se analizarán de forma agregada.',
        footerLeft: 'Radar de Mercado Turístico', footerRight: name, submitTitle: 'Enviar respuesta', submitHelp: 'La información alimenta un panel privado de análisis.', submitButton: 'Enviar relevamiento',
        successTitle: 'Respuesta registrada', successMessage: 'Gracias por completar el relevamiento.', notFoundTitle: 'Cuestionario no disponible', notFoundText: 'El enlace puede ser incorrecto o la subweb todavía no está publicada.',
        directoryTitle: 'Elegí el relevamiento que querés responder', directoryText: 'Cada subweb contiene preguntas específicas para un perfil profesional.', privacyText: 'Tus respuestas se usarán para analizar patrones y oportunidades del segmento.'
      },
      theme: { accent: '#2f4a60', background: '#f5f7fa' },
      sections: [{ id: uid('seccion'), title: 'Datos generales', description: 'Información inicial para contextualizar la respuesta.', active: true, questions: [
        { id: 'nombre_actividad', type: 'short_text', label: 'Nombre de la actividad u organización', help: '', placeholder: '', required: true, active: true, showInTable: true, dataRole: 'primary_name' }
      ] }]
    };
  }

  window.DEFAULT_SURVEY_TEMPLATE = DEFAULT_SURVEY_TEMPLATE;
  window.SurveyUtils = { clone, mergeDeep, slugify, keyify, uid, escapeHtml, escapeAttr, normalize, allQuestions, findQuestion, optionLabel, answerLabel, makeBlankConfig };
})();
