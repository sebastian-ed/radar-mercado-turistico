(function () {
  const ARGENTINA_PROVINCES = [
    'Buenos Aires','CABA','Catamarca','Chaco','Chubut','Córdoba','Corrientes','Entre Ríos','Formosa','Jujuy','La Pampa','La Rioja','Mendoza','Misiones','Neuquén','Río Negro','Salta','San Juan','San Luis','Santa Cruz','Santa Fe','Santiago del Estero','Tierra del Fuego','Tucumán'
  ].map(value => ({ id: value, label: value, active: true }));

  const AGENCIES_CONFIG = {
    version: 1,
    segment: {
      slug: 'agencias-viajes',
      name: 'Agentes y agencias de viajes',
      shortName: 'Agencias de viajes',
      publicPath: 'index.html?segmento=agencias-viajes'
    },
    page: {
      appName: 'Radar de Mercado Turístico',
      documentTitle: 'Diagnóstico para agentes y agencias de viajes',
      metaDescription: 'Relevamiento breve para detectar problemas operativos, comerciales y tecnológicos de agentes y agencias de viajes.',
      navAdminLabel: 'Panel admin',
      eyebrow: 'Investigación de mercado · agencias de viajes',
      heroTitle: '¿Qué está frenando hoy el crecimiento de tu agencia?',
      heroLead: 'Este relevamiento busca identificar problemas reales en ventas, cotización, seguimiento, operación y atención al pasajero. No es una encuesta de satisfacción ni una propuesta comercial.',
      badges: ['5–7 minutos', 'Respuestas confidenciales', 'Foco en problemas concretos'],
      briefTitle: 'Qué buscamos entender',
      briefText: 'Dónde se pierde tiempo, ventas o margen; cómo lo resolvés hoy; qué resultado tendría valor y qué tan urgente es mejorarlo.',
      briefFootnote: 'Las respuestas se analizan de manera agregada para detectar patrones del segmento.',
      footerLeft: 'Radar de Mercado Turístico',
      footerRight: 'Investigación aplicada para agentes y agencias de viajes.',
      submitTitle: 'Enviar respuesta',
      submitHelp: 'La información alimenta un panel privado de análisis.',
      submitButton: 'Enviar relevamiento',
      successMessage: 'Respuesta registrada. Gracias por compartir información concreta sobre tu operación.'
    },
    admin: {
      title: 'Panel admin · Radar de Mercado Turístico',
      subtitle: 'Problemas, oportunidades y señales de compra por segmento',
      loginEyebrow: 'Acceso privado',
      loginTitle: 'Ingresar al panel admin',
      loginText: 'La encuesta es pública. La lectura, edición de contenido y gestión de respuestas requieren un usuario de Supabase Auth.',
      loginHelp: 'Creá el usuario administrador en Supabase → Authentication → Users.'
    },
    sections: [
      { id: 'profile', number: '1', title: 'Perfil de la actividad', description: 'Datos mínimos para comparar respuestas entre modelos de agencia y tamaños de operación.' },
      { id: 'problems', number: '2', title: 'Problemas prioritarios', description: 'Elegí hasta 5. La prioridad importa más que una lista interminable de molestias.' },
      { id: 'diagnosis', number: '3', title: 'Problema crítico y forma actual de resolverlo', description: 'Buscamos el problema que genera pérdida real de tiempo, ventas, margen o calidad.' },
      { id: 'purchase', number: '4', title: 'Urgencia, impacto y capacidad de inversión', description: 'Esto permite separar un problema interesante de una oportunidad comercial concreta.' },
      { id: 'solutions', number: '5', title: 'Tipos de apoyo que podrían aportar valor', description: 'Esta sección valida formatos posibles sin reemplazar el diagnóstico anterior.' },
      { id: 'contact', number: '6', title: 'Contacto opcional', description: 'Solo para profundizar la respuesta. No es obligatorio.' }
    ],
    fields: {
      business_name: { label: 'Nombre de la agencia o actividad', placeholder: 'Ej. Viajes Horizonte / agente independiente' },
      province: { label: 'Provincia', firstOption: 'Seleccionar...', options: ARGENTINA_PROVINCES },
      city: { label: 'Ciudad / localidad', placeholder: 'Ej. Rosario' },
      business_type: {
        label: 'Tipo de operación', firstOption: 'Seleccionar...', options: [
          { id: 'agencia_minorista', label: 'Agencia minorista', active: true },
          { id: 'agencia_mayorista_operador', label: 'Mayorista / tour operador', active: true },
          { id: 'agencia_receptiva', label: 'Agencia receptiva', active: true },
          { id: 'agencia_online', label: 'Agencia principalmente online', active: true },
          { id: 'agente_independiente', label: 'Agente independiente', active: true },
          { id: 'modelo_mixto', label: 'Modelo mixto', active: true },
          { id: 'otro', label: 'Otro', active: true }
        ]
      },
      team_size: {
        label: 'Personas que trabajan en la operación', firstOption: 'Seleccionar...', options: [
          { id: '1', label: '1 persona', active: true },
          { id: '2_3', label: '2–3 personas', active: true },
          { id: '4_10', label: '4–10 personas', active: true },
          { id: '11_25', label: '11–25 personas', active: true },
          { id: 'mas_25', label: 'Más de 25 personas', active: true }
        ]
      },
      years_active: {
        label: 'Antigüedad en la actividad', firstOption: 'Seleccionar...', options: [
          { id: 'menos_1', label: 'Menos de 1 año', active: true },
          { id: '1_3', label: '1–3 años', active: true },
          { id: '4_10', label: '4–10 años', active: true },
          { id: '11_20', label: '11–20 años', active: true },
          { id: 'mas_20', label: 'Más de 20 años', active: true }
        ]
      },
      sales_channel: {
        label: 'Canal principal de atención y venta', firstOption: 'Seleccionar...', options: [
          { id: 'local_fisico', label: 'Local físico', active: true },
          { id: 'whatsapp_redes', label: 'WhatsApp y redes sociales', active: true },
          { id: 'web_online', label: 'Web / venta online', active: true },
          { id: 'corporativo_b2b', label: 'Clientes corporativos / B2B', active: true },
          { id: 'mixto', label: 'Combinación de canales', active: true }
        ]
      },
      decision_role: {
        label: 'Tu participación en decisiones de inversión', firstOption: 'Seleccionar...', options: [
          { id: 'dueno_decisor', label: 'Soy dueño/a o decido directamente', active: true },
          { id: 'socio_direccion', label: 'Soy socio/a o parte de la dirección', active: true },
          { id: 'gestion_influencia', label: 'Gestiono el área e influyo en la decisión', active: true },
          { id: 'ejecuto_no_decidido', label: 'Ejecuto, pero no decido presupuesto', active: true },
          { id: 'otro', label: 'Otro', active: true }
        ]
      },
      role_title: { label: 'Cargo / función', placeholder: 'Ej. dueña, gerente comercial, agente de ventas' },
      monthly_inquiries: {
        label: 'Consultas comerciales aproximadas por mes', firstOption: 'No sabe / no responde', options: [
          { id: 'menos_25', label: 'Menos de 25', active: true },
          { id: '25_100', label: '25–100', active: true },
          { id: '101_300', label: '101–300', active: true },
          { id: '301_1000', label: '301–1.000', active: true },
          { id: 'mas_1000', label: 'Más de 1.000', active: true }
        ]
      },
      top_problems: {
        label: '¿Qué problemas afectan más hoy a tu operación?', helpText: 'Elegí entre 1 y 5 opciones.', max: 5,
        errorText: 'Seleccioná entre 1 y 5 problemas.', otherLabel: 'Otro problema relevante', otherPlaceholder: 'Describilo en pocas palabras',
        options: [
          { id: 'generar_consultas_calificadas', label: 'Generar consultas realmente calificadas', help: 'Llegan pocos prospectos o muchos sin intención real de compra.', active: true },
          { id: 'baja_conversion', label: 'Baja conversión de consultas a ventas', help: 'Se cotiza mucho, pero se concreta poco.', active: true },
          { id: 'cotizaciones_lentas_manual', label: 'Cotizaciones lentas o demasiado manuales', help: 'Armar propuestas consume muchas horas y retrasa la respuesta.', active: true },
          { id: 'seguimiento_consultas', label: 'Falta de seguimiento sistemático de consultas', help: 'Oportunidades que quedan olvidadas o se retoman tarde.', active: true },
          { id: 'clientes_comparan_desaparecen', label: 'Clientes que comparan y desaparecen', help: 'Cuesta sostener valor frente al precio y cerrar la operación.', active: true },
          { id: 'margenes_comisiones', label: 'Márgenes o comisiones difíciles de controlar', help: 'No siempre queda claro qué productos, ventas o canales son rentables.', active: true },
          { id: 'informacion_proveedores_dispersa', label: 'Información de proveedores dispersa', help: 'Tarifas, condiciones y contactos repartidos en múltiples fuentes.', active: true },
          { id: 'datos_clientes_desordenados', label: 'Base de clientes y conversaciones desordenadas', help: 'Datos repartidos entre WhatsApp, planillas, correos y personas.', active: true },
          { id: 'tareas_repetitivas', label: 'Demasiadas tareas administrativas repetitivas', help: 'Carga manual, recordatorios, documentación y controles consumen tiempo.', active: true },
          { id: 'pagos_cobranzas_tipo_cambio', label: 'Pagos, cobranzas y variaciones de tipo de cambio', help: 'Complejidad para presupuestar, cobrar y mantener condiciones.', active: true },
          { id: 'postventa_emergencias', label: 'Postventa, cambios y emergencias del pasajero', help: 'La atención posterior a la venta desordena la operación.', active: true },
          { id: 'contenido_marketing', label: 'Falta de constancia o resultados en marketing', help: 'Cuesta producir contenido y convertirlo en consultas.', active: true },
          { id: 'estacionalidad', label: 'Estacionalidad y meses de baja demanda', help: 'Dependencia de temporadas, fechas o productos puntuales.', active: true },
          { id: 'fidelizacion_recompra', label: 'Poca recompra, recomendación o fidelización', help: 'La relación termina después del viaje y hay que volver a captar desde cero.', active: true },
          { id: 'capacitacion_equipo', label: 'Capacitación y estandarización del equipo', help: 'Resultados variables según quién atiende o arma la propuesta.', active: true },
          { id: 'otro', label: 'Otro', help: 'Un problema importante no incluido en la lista.', active: true }
        ]
      },
      hair_on_fire: { label: 'Si mañana pudieras resolver un solo problema, ¿cuál elegirías y por qué?', placeholder: 'Ej. perdemos ventas porque tardamos horas en cotizar y el cliente recibe antes propuestas de otras agencias.' },
      current_workaround: { label: '¿Cómo lo resolvés hoy?', placeholder: 'Ej. planillas, WhatsApp, notas, memoria del equipo, CRM, herramientas separadas...' },
      estimated_loss: { label: '¿Qué costo genera actualmente?', placeholder: 'Ej. horas por semana, ventas perdidas, reclamos, errores, margen o estrés operativo.' },
      success_metric: { label: '¿Qué resultado demostraría que la solución funcionó?', placeholder: 'Ej. responder en 15 minutos, recuperar 20% de consultas, reducir tareas manuales o aumentar recompra.' },
      jobs_to_be_done: {
        label: '¿Qué necesitás lograr con una solución?', options: [
          { id: 'responder_mas_rapido', label: 'Responder y cotizar más rápido', help: 'Reducir la demora entre consulta y propuesta.', active: true },
          { id: 'aumentar_conversion', label: 'Convertir más consultas en ventas', help: 'Mejorar seguimiento, argumentos y cierre.', active: true },
          { id: 'centralizar_clientes', label: 'Centralizar clientes y conversaciones', help: 'Tener historial, tareas y datos en un solo lugar.', active: true },
          { id: 'automatizar_seguimiento', label: 'Automatizar seguimientos y recordatorios', help: 'Evitar oportunidades olvidadas.', active: true },
          { id: 'estandarizar_cotizaciones', label: 'Estandarizar cotizaciones y propuestas', help: 'Mantener calidad y velocidad sin depender de una persona.', active: true },
          { id: 'medir_rentabilidad', label: 'Medir rentabilidad y desempeño', help: 'Saber qué canales, productos y acciones funcionan.', active: true },
          { id: 'reducir_administracion', label: 'Reducir tareas administrativas', help: 'Liberar tiempo para vender y atender.', active: true },
          { id: 'generar_demanda', label: 'Generar demanda más previsible', help: 'Captar mejores consultas de forma sostenida.', active: true },
          { id: 'mejorar_postventa', label: 'Ordenar postventa y atención al pasajero', help: 'Resolver cambios, documentación y emergencias con menos fricción.', active: true },
          { id: 'aumentar_recompra', label: 'Aumentar recompra y recomendaciones', help: 'Extender la relación después del viaje.', active: true }
        ]
      },
      urgency: { label: 'Urgencia del problema principal', leftHelp: 'Puede esperar', rightHelp: 'Crítico / inmediato' },
      impact: { label: 'Impacto si se resolviera', leftHelp: 'Menor', rightHelp: 'Alto impacto comercial' },
      willingness_to_pay: {
        label: 'Disposición a invertir en una solución externa', firstOption: 'Seleccionar...', options: [
          { id: 'si_presupuesto', label: 'Sí, ya existe presupuesto', active: true },
          { id: 'si_retorno_claro', label: 'Sí, si el retorno es claro', active: true },
          { id: 'probablemente_piloto', label: 'Probablemente, empezaría con una prueba o piloto', active: true },
          { id: 'necesita_aprobacion', label: 'Depende de aprobación de otra persona', active: true },
          { id: 'hoy_no_presupuesto', label: 'Hoy no hay presupuesto', active: true },
          { id: 'no_contrataria', label: 'No contrataría apoyo externo', active: true }
        ]
      },
      budget_range: {
        label: 'Rango mensual o por proyecto posible', firstOption: 'No sabe / no responde', options: [
          { id: 'hasta_usd_100', label: 'Hasta USD 100', active: true },
          { id: 'usd_100_300', label: 'USD 100–300', active: true },
          { id: 'usd_300_700', label: 'USD 300–700', active: true },
          { id: 'usd_700_1500', label: 'USD 700–1.500', active: true },
          { id: 'mas_usd_1500', label: 'Más de USD 1.500', active: true },
          { id: 'depende_alcance', label: 'Depende del alcance y retorno', active: true }
        ]
      },
      buying_timeline: {
        label: 'Cuándo podría evaluarse una solución', firstOption: 'Seleccionar...', options: [
          { id: '0_30_dias', label: 'En los próximos 30 días', active: true },
          { id: '1_3_meses', label: 'En 1–3 meses', active: true },
          { id: '3_6_meses', label: 'En 3–6 meses', active: true },
          { id: '6_12_meses', label: 'En 6–12 meses', active: true },
          { id: 'sin_fecha', label: 'No hay una fecha definida', active: true }
        ]
      },
      desired_services: {
        label: '¿Qué tipo de apoyo tendría más valor para tu operación?', helpText: 'Elegí hasta 4 opciones.', max: 4,
        otherLabel: 'Otro tipo de apoyo', otherPlaceholder: 'Describilo en pocas palabras',
        options: [
          { id: 'crm_pipeline', label: 'Implementación o mejora de CRM comercial', help: 'Pipeline, historial, tareas y seguimiento de oportunidades.', active: true },
          { id: 'automatizacion_seguimiento', label: 'Automatización de seguimientos por WhatsApp o email', help: 'Recordatorios y recontacto sin depender de la memoria.', active: true },
          { id: 'automatizacion_cotizaciones', label: 'Sistema para acelerar cotizaciones y propuestas', help: 'Plantillas, información centralizada y generación más rápida.', active: true },
          { id: 'tablero_metricas', label: 'Tablero de ventas, conversión y rentabilidad', help: 'Indicadores simples para decidir con datos.', active: true },
          { id: 'marketing_leads', label: 'Estrategia de marketing y generación de leads', help: 'Campañas, canales, contenidos y medición.', active: true },
          { id: 'chatbot_atencion', label: 'Chatbot o asistente para primera atención', help: 'Calificación inicial y respuestas frecuentes.', active: true },
          { id: 'web_landing_motor', label: 'Web, landing pages o sistema de reservas', help: 'Mejorar presencia, captación o autogestión.', active: true },
          { id: 'orden_procesos', label: 'Consultoría para ordenar procesos comerciales y operativos', help: 'Flujos, responsables, estándares y controles.', active: true },
          { id: 'capacitacion_ventas', label: 'Capacitación comercial y de atención', help: 'Conversión, seguimiento, propuesta de valor y experiencia.', active: true },
          { id: 'postventa_fidelizacion', label: 'Automatización de postventa y fidelización', help: 'Recompra, recomendaciones, encuestas y campañas.', active: true },
          { id: 'gestion_proveedores', label: 'Organización de proveedores, tarifas y condiciones', help: 'Información operativa accesible y actualizada.', active: true },
          { id: 'otro', label: 'Otro', help: 'Un formato no listado.', active: true }
        ]
      },
      desired_service_other: { label: 'Otro tipo de apoyo', placeholder: 'Describilo en pocas palabras' },
      evidence_notes: { label: '¿Hay algo más que ayude a entender el problema?', placeholder: 'Ejemplos, restricciones, herramientas actuales, intentos anteriores o contexto.' },
      respondent_name: { label: 'Nombre', placeholder: 'Opcional' },
      email: { label: 'Email', placeholder: 'Opcional' },
      phone: { label: 'Teléfono / WhatsApp', placeholder: 'Opcional' },
      contact_ok: { label: 'Acepto que me contacten para ampliar la respuesta o compartir conclusiones generales del relevamiento.' }
    }
  };

  const SEGMENT_REGISTRY = [
    { slug: 'agencias-viajes', name: 'Agentes y agencias de viajes', enabled: true }
  ];

  const DEFAULT_SEGMENT_CONFIGS = { 'agencias-viajes': AGENCIES_CONFIG };

  function clone(value) { return JSON.parse(JSON.stringify(value)); }
  function isObject(value) { return value && typeof value === 'object' && !Array.isArray(value); }
  function mergeDeep(base, incoming) {
    const output = clone(base);
    (function merge(target, source) {
      Object.keys(source || {}).forEach(key => {
        if (Array.isArray(source[key])) target[key] = source[key];
        else if (isObject(source[key]) && isObject(target[key])) merge(target[key], source[key]);
        else if (source[key] !== undefined) target[key] = source[key];
      });
    })(output, incoming || {});
    return output;
  }
  function getOptions(config, fieldKey, onlyActive = false) {
    const options = Array.isArray(config?.fields?.[fieldKey]?.options) ? config.fields[fieldKey].options : [];
    return onlyActive ? options.filter(option => option.active !== false) : options;
  }
  function optionLabel(config, fieldKey, value) {
    if (value === null || value === undefined || value === '') return '';
    const raw = String(value);
    const item = getOptions(config, fieldKey).find(option => String(option.id) === raw || normalize(option.label) === normalize(raw));
    return item?.label || raw;
  }
  function optionLabels(config, fieldKey, values) {
    return (Array.isArray(values) ? values : []).map(value => optionLabel(config, fieldKey, value)).filter(Boolean);
  }
  function getPath(object, path, fallback = '') {
    return String(path).split('.').reduce((acc, part) => acc && acc[part] !== undefined ? acc[part] : undefined, object) ?? fallback;
  }
  function setPath(object, path, value) {
    const parts = String(path).split('.');
    const last = parts.pop();
    const target = parts.reduce((acc, part) => (acc[part] ||= {}), object);
    target[last] = value;
  }
  function slugify(value, fallback = 'opcion') {
    const slug = String(value || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 64);
    return slug || `${fallback}_${Date.now().toString(36)}`;
  }
  function normalize(value) { return String(value || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim(); }

  window.SEGMENT_REGISTRY = SEGMENT_REGISTRY;
  window.DEFAULT_SEGMENT_CONFIGS = DEFAULT_SEGMENT_CONFIGS;
  window.SegmentConfigUtils = { clone, mergeDeep, getOptions, optionLabel, optionLabels, getPath, setPath, slugify, normalize };
})();
