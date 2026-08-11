/*
 * Radar de Mercado Turístico
 * Copyright © 2026 Sebastián E. Portillo. Todos los derechos reservados.
 * Uso, copia, modificación o distribución del software requieren autorización expresa.
 * Ver SOFTWARE-NOTICE.md.
 */

const U = window.SurveyUtils;
let supabaseClient = null;
let segments = [];
let responses = [];
let filteredResponses = [];
let activeRecord = null;
let workingConfig = null;
let analysisChart = null;
let dirty = false;
let slugTouched = false;

const QUESTION_TYPES = {
  short_text: 'Texto corto',
  long_text: 'Texto largo',
  email: 'Email',
  phone: 'Teléfono',
  number: 'Número',
  single_select: 'Selección única',
  multi_select: 'Selección múltiple',
  scale: 'Escala numérica',
  consent: 'Casilla de aceptación'
};
const DATA_ROLES = {
  '': 'Sin función especial',
  primary_name: 'Nombre principal de la respuesta',
  contact_name: 'Nombre de contacto',
  contact_email: 'Email de contacto',
  contact_phone: 'Teléfono de contacto',
  contact_consent: 'Autorización de contacto'
};

async function init() {
  bindStaticEvents();
  const cfg = window.APP_CONFIG || {};
  if (!cfg.supabaseUrl || !cfg.supabaseAnonKey) {
    document.getElementById('loginConfigAlert').classList.remove('d-none');
    return;
  }
  supabaseClient = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey);
  const { data: { session } } = await supabaseClient.auth.getSession();
  if (session?.user) await enterDashboard(session.user);
  supabaseClient.auth.onAuthStateChange((_event, sessionState) => {
    if (!sessionState?.user) showLogin();
  });
}

function bindStaticEvents() {
  document.getElementById('loginForm').addEventListener('submit', login);
  document.getElementById('logoutBtn').addEventListener('click', logout);
  document.getElementById('activeSegment').addEventListener('change', event => activateSegment(event.target.value));
  ['copyLinkBtn','copyPublicLinkBtn'].forEach(id => document.getElementById(id).addEventListener('click', copyPublicLink));
  ['openLinkBtnHeader','openPublicLinkBtn','previewBuilderBtn'].forEach(id => document.getElementById(id).addEventListener('click', openPublicLink));
  document.getElementById('newSegmentBtn').addEventListener('click', () => openNewSegmentModal());
  document.getElementById('duplicateSegmentBtn').addEventListener('click', () => openNewSegmentModal(activeRecord?.segment_slug));
  document.getElementById('deleteSegmentBtn').addEventListener('click', deleteActiveSegment);
  document.getElementById('createSegmentBtn').addEventListener('click', createSegment);
  document.getElementById('newSegmentName').addEventListener('input', event => {
    if (!slugTouched) document.getElementById('newSegmentSlug').value = U.slugify(event.target.value);
  });
  document.getElementById('newSegmentSlug').addEventListener('input', event => {
    slugTouched = true;
    event.target.value = U.slugify(event.target.value);
  });
  ['saveConfigBtn','saveConfigBtnBottom'].forEach(id => document.getElementById(id).addEventListener('click', saveConfiguration));
  document.getElementById('addSectionBtn').addEventListener('click', addSection);
  document.getElementById('builderSections').addEventListener('click', handleBuilderClick);
  document.getElementById('builderSections').addEventListener('change', handleBuilderChange);
  document.getElementById('builderSections').addEventListener('input', markDirty);
  document.querySelectorAll('#builderPane input, #builderPane textarea, #builderPane select').forEach(element => element.addEventListener('input', markDirty));
  document.getElementById('refreshBtn').addEventListener('click', loadResponses);
  document.getElementById('responseScope').addEventListener('change', handleResponseScopeChange);
  document.getElementById('analysisQuestion').addEventListener('change', renderAnalysisChart);
  ['searchFilter','dateFrom','dateTo'].forEach(id => document.getElementById(id).addEventListener('input', applyFilters));
  document.getElementById('clearFiltersBtn').addEventListener('click', clearFilters);
  document.getElementById('exportBtn').addEventListener('click', exportCsv);
  document.getElementById('pdfBtn').addEventListener('click', openPdfExportModal);
  document.getElementById('pdfFieldSearch').addEventListener('input', filterPdfExportFields);
  document.getElementById('pdfExportFields').addEventListener('change', handlePdfExportSelectionChange);
  document.getElementById('pdfHideContactBtn').addEventListener('click', applyPdfContactPreset);
  document.getElementById('pdfHideEconomicBtn').addEventListener('click', applyPdfEconomicPreset);
  document.getElementById('pdfShowAllBtn').addEventListener('click', () => setAllPdfExportToggles(false));
  document.getElementById('pdfHideAllBtn').addEventListener('click', () => setAllPdfExportToggles(true));
  document.getElementById('pdfDownloadFullBtn').addEventListener('click', () => { hidePdfExportModal(); generatePdf(createEmptyPdfExclusions()); });
  document.getElementById('pdfDownloadCustomBtn').addEventListener('click', () => { const exclusions = readPdfExclusions(); hidePdfExportModal(); generatePdf(exclusions); });
  document.getElementById('responsesBody').addEventListener('click', handleResponseAction);
  window.addEventListener('beforeunload', event => {
    if (!dirty) return;
    event.preventDefault();
    event.returnValue = '';
  });
}

async function login(event) {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.checkValidity()) { form.classList.add('was-validated'); return; }
  const button = document.getElementById('loginBtn');
  button.disabled = true;
  button.textContent = 'Ingresando…';
  const data = new FormData(form);
  const { data: authData, error } = await supabaseClient.auth.signInWithPassword({ email: data.get('email'), password: data.get('password') });
  button.disabled = false;
  button.textContent = 'Ingresar';
  if (error) { showToast(error.message, 'danger'); return; }
  await enterDashboard(authData.user);
}

async function logout() {
  if (dirty && !confirm('Hay cambios sin guardar. ¿Salir igualmente?')) return;
  await supabaseClient.auth.signOut();
  showLogin();
}

function showLogin() {
  document.getElementById('loginSection').classList.remove('d-none');
  document.getElementById('dashboardSection').classList.add('d-none');
  ['logoutBtn','copyLinkBtn','openLinkBtnHeader'].forEach(id => document.getElementById(id).classList.add('d-none'));
}

async function enterDashboard(user) {
  document.getElementById('loginSection').classList.add('d-none');
  document.getElementById('dashboardSection').classList.remove('d-none');
  document.getElementById('userEmail').textContent = user.email || '';
  ['logoutBtn','copyLinkBtn','openLinkBtnHeader'].forEach(id => document.getElementById(id).classList.remove('d-none'));
  await Promise.all([loadSegments(), loadResponses(false)]);
}

async function loadSegments(preferredSlug = null) {
  const { data, error } = await supabaseClient
    .from('market_survey_configs')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: true });
  if (error) { showToast(error.message, 'danger'); return; }
  segments = data || [];
  if (!segments.length) {
    const seed = U.clone(window.DEFAULT_SURVEY_TEMPLATE);
    const { data: inserted, error: seedError } = await supabaseClient.from('market_survey_configs').insert({
      segment_slug: seed.segment.slug,
      name: seed.segment.name,
      short_name: seed.segment.shortName,
      description: seed.page.metaDescription,
      is_published: false,
      content: seed
    }).select().single();
    if (seedError) { showToast(`No se pudo crear la plantilla inicial: ${seedError.message}`, 'danger'); return; }
    segments = [inserted];
  }
  populateSegmentSelector();
  populateTemplateSelector();
  const nextSlug = preferredSlug || activeRecord?.segment_slug || segments[0]?.segment_slug;
  await activateSegment(nextSlug, false);
}

function populateSegmentSelector() {
  const select = document.getElementById('activeSegment');
  select.innerHTML = segments.map(segment => `<option value="${U.escapeAttr(segment.segment_slug)}">${U.escapeHtml(segment.name)}${segment.is_published ? ' · Publicada' : ' · Borrador'}</option>`).join('');
}

function populateTemplateSelector() {
  const select = document.getElementById('newSegmentTemplate');
  select.innerHTML = '<option value="blank">Empezar con una estructura básica</option>' + segments.map(segment => `<option value="${U.escapeAttr(segment.segment_slug)}">Duplicar: ${U.escapeHtml(segment.name)}</option>`).join('');
}

async function activateSegment(slug, warn = true) {
  if (!slug) return;
  if (warn && dirty && !confirm('Hay cambios sin guardar. ¿Cambiar de subweb y descartarlos?')) {
    document.getElementById('activeSegment').value = activeRecord?.segment_slug || '';
    return;
  }
  activeRecord = segments.find(segment => segment.segment_slug === slug) || segments[0];
  if (!activeRecord) return;
  workingConfig = normalizeConfig(activeRecord);
  dirty = false;
  document.getElementById('activeSegment').value = activeRecord.segment_slug;
  hydrateSegmentHeader();
  hydrateGeneralEditor();
  renderBuilder();
  hydrateAnalysisQuestionSelect();
  applyFilters();
  setDirtyStatus();
}

function normalizeConfig(record) {
  const incoming = record.content || {};
  if (incoming.version >= 2 && Array.isArray(incoming.sections)) return U.clone(incoming);
  const fallback = U.clone(window.DEFAULT_SURVEY_TEMPLATE);
  fallback.segment.slug = record.segment_slug;
  fallback.segment.name = record.name || record.segment_slug;
  fallback.segment.shortName = record.short_name || record.name || record.segment_slug;
  fallback.segment.publicPath = `index.html?segmento=${record.segment_slug}`;
  return fallback;
}

function hydrateSegmentHeader() {
  const link = getPublicLink();
  document.getElementById('publicLink').value = link;
  const badge = document.getElementById('publishBadge');
  badge.textContent = activeRecord.is_published ? 'Publicada' : 'Borrador';
  badge.className = `badge ${activeRecord.is_published ? 'text-bg-success' : 'text-bg-secondary'}`;
  document.getElementById('segmentStatusText').textContent = activeRecord.is_published
    ? 'El enlace está disponible públicamente.'
    : 'Solo puede abrirse como vista previa mientras permanezca en borrador.';
}

function hydrateGeneralEditor() {
  const page = workingConfig.page || {};
  setValue('segmentName', activeRecord.name || workingConfig.segment?.name);
  setValue('segmentShortName', activeRecord.short_name || workingConfig.segment?.shortName);
  setValue('segmentSlug', activeRecord.segment_slug);
  setValue('segmentDescription', activeRecord.description || '');
  document.getElementById('segmentPublished').checked = Boolean(activeRecord.is_published);
  setValue('appNameInput', page.appName);
  setValue('navAdminLabelInput', page.navAdminLabel);
  setValue('heroTitleInput', page.heroTitle);
  setValue('eyebrowInput', page.eyebrow);
  setValue('heroLeadInput', page.heroLead);
  setValue('briefTitleInput', page.briefTitle);
  setValue('briefTextInput', page.briefText);
  setValue('briefFootnoteInput', page.briefFootnote || page.privacyText);
  setValue('badgesInput', (page.badges || []).join(', '));
  setValue('submitTitleInput', page.submitTitle);
  setValue('submitHelpInput', page.submitHelp);
  setValue('submitButtonInput', page.submitButton);
  setValue('successMessageInput', page.successMessage);
  setValue('footerLeftInput', page.footerLeft);
  setValue('footerRightInput', page.footerRight);
  setValue('accentInput', workingConfig.theme?.accent || '#2f4a60');
  setValue('backgroundInput', workingConfig.theme?.background || '#f5f7fa');
}

function renderBuilder() {
  const host = document.getElementById('builderSections');
  host.innerHTML = (workingConfig.sections || []).map((section, index) => renderSectionBuilder(section, index)).join('');
  host.querySelectorAll('.question-builder-card').forEach(updateQuestionCardVisibility);
}

function renderSectionBuilder(section, index) {
  return `<div class="section-builder-card" data-section-id="${U.escapeAttr(section.id)}">
    <div class="section-builder-header">
      <div class="section-number">${index + 1}</div>
      <div class="flex-grow-1 row g-2">
        <div class="col-lg-5"><label class="form-label small">Título de la sección</label><input class="form-control section-title" value="${U.escapeAttr(section.title || '')}"></div>
        <div class="col-lg-7"><label class="form-label small">Descripción</label><input class="form-control section-description" value="${U.escapeAttr(section.description || '')}"></div>
      </div>
      <div class="section-actions">
        <label class="form-check form-switch mb-0"><input class="form-check-input section-active" type="checkbox" ${section.active !== false ? 'checked' : ''}><span class="small">Activa</span></label>
        <button class="btn btn-sm btn-light" data-action="section-up" title="Subir"><i class="bi bi-arrow-up"></i></button>
        <button class="btn btn-sm btn-light" data-action="section-down" title="Bajar"><i class="bi bi-arrow-down"></i></button>
        <button class="btn btn-sm btn-outline-danger" data-action="delete-section" title="Eliminar"><i class="bi bi-trash"></i></button>
      </div>
    </div>
    <div class="questions-builder">${(section.questions || []).map(question => renderQuestionBuilder(question)).join('')}</div>
    <button class="btn btn-sm btn-outline-secondary mt-3" data-action="add-question"><i class="bi bi-plus-lg me-1"></i>Agregar pregunta</button>
  </div>`;
}

function renderQuestionBuilder(question) {
  const options = question.options || [];
  return `<div class="question-builder-card" data-question-id="${U.escapeAttr(question.id)}">
    <div class="question-builder-top">
      <span class="drag-handle"><i class="bi bi-grip-vertical"></i></span>
      <div class="flex-grow-1"><input class="form-control question-label fw-semibold" value="${U.escapeAttr(question.label || '')}" placeholder="Texto de la pregunta"></div>
      <select class="form-select question-type">${Object.entries(QUESTION_TYPES).map(([value,label]) => `<option value="${value}" ${question.type === value ? 'selected' : ''}>${label}</option>`).join('')}</select>
      <div class="question-actions">
        <button class="btn btn-sm btn-light" data-action="question-up" title="Subir"><i class="bi bi-arrow-up"></i></button>
        <button class="btn btn-sm btn-light" data-action="question-down" title="Bajar"><i class="bi bi-arrow-down"></i></button>
        <button class="btn btn-sm btn-light" data-action="duplicate-question" title="Duplicar"><i class="bi bi-files"></i></button>
        <button class="btn btn-sm btn-outline-danger" data-action="delete-question" title="Eliminar"><i class="bi bi-trash"></i></button>
      </div>
    </div>
    <div class="question-builder-body">
      <div class="row g-3">
        <div class="col-md-4"><label class="form-label small">ID interno</label><input class="form-control question-id" value="${U.escapeAttr(question.id)}" readonly></div>
        <div class="col-md-4"><label class="form-label small">Función del dato</label><select class="form-select question-role">${Object.entries(DATA_ROLES).map(([value,label]) => `<option value="${value}" ${question.dataRole === value ? 'selected' : ''}>${label}</option>`).join('')}</select></div>
        <div class="col-md-4 d-flex align-items-end gap-3 pb-2">
          <label class="form-check"><input class="form-check-input question-required" type="checkbox" ${question.required ? 'checked' : ''}><span class="form-check-label">Obligatoria</span></label>
          <label class="form-check"><input class="form-check-input question-active" type="checkbox" ${question.active !== false ? 'checked' : ''}><span class="form-check-label">Activa</span></label>
          <label class="form-check"><input class="form-check-input question-table" type="checkbox" ${question.showInTable ? 'checked' : ''}><span class="form-check-label">En tabla</span></label>
        </div>
        <div class="col-md-6"><label class="form-label small">Texto de ayuda</label><input class="form-control question-help" value="${U.escapeAttr(question.help || '')}"></div>
        <div class="col-md-6 question-placeholder-wrap"><label class="form-label small">Placeholder</label><input class="form-control question-placeholder" value="${U.escapeAttr(question.placeholder || '')}"></div>
      </div>

      <div class="question-select-settings mt-3">
        <div class="row g-3 align-items-end">
          <div class="col-md-5 single-first-option"><label class="form-label small">Primera opción del desplegable</label><input class="form-control question-first-option" value="${U.escapeAttr(question.firstOption || 'Seleccionar…')}"></div>
          <div class="col-md-3 multi-max"><label class="form-label small">Máximo de selecciones</label><input class="form-control question-max" type="number" min="0" value="${Number(question.maxSelections || 0)}"></div>
          <div class="col-md-4 multi-other"><label class="form-check mb-2"><input class="form-check-input question-other" type="checkbox" ${question.allowOther ? 'checked' : ''}><span class="form-check-label">Permitir respuesta “Otro”</span></label></div>
        </div>
        <div class="options-builder mt-3">${options.map(option => renderOptionBuilder(option)).join('')}</div>
        <button class="btn btn-sm btn-outline-secondary mt-2" data-action="add-option"><i class="bi bi-plus-lg me-1"></i>Agregar opción</button>
      </div>

      <div class="question-scale-settings mt-3">
        <div class="row g-3">
          <div class="col-md-2"><label class="form-label small">Mínimo</label><input class="form-control scale-min" type="number" value="${Number(question.scaleMin || 1)}"></div>
          <div class="col-md-2"><label class="form-label small">Máximo</label><input class="form-control scale-max" type="number" value="${Number(question.scaleMax || 5)}"></div>
          <div class="col-md-4"><label class="form-label small">Etiqueta mínima</label><input class="form-control scale-min-label" value="${U.escapeAttr(question.minLabel || '')}"></div>
          <div class="col-md-4"><label class="form-label small">Etiqueta máxima</label><input class="form-control scale-max-label" value="${U.escapeAttr(question.maxLabel || '')}"></div>
        </div>
      </div>
    </div>
  </div>`;
}

function renderOptionBuilder(option) {
  return `<div class="option-builder-row" data-option-id="${U.escapeAttr(option.id)}">
    <span class="option-grip"><i class="bi bi-grip-vertical"></i></span>
    <input class="form-control option-label" value="${U.escapeAttr(option.label || '')}" placeholder="Opción">
    <input class="form-control option-help" value="${U.escapeAttr(option.help || '')}" placeholder="Ayuda opcional">
    <label class="form-check mb-0"><input class="form-check-input option-active" type="checkbox" ${option.active !== false ? 'checked' : ''}><span class="small">Activa</span></label>
    <button class="btn btn-sm btn-light" data-action="option-up" title="Subir"><i class="bi bi-arrow-up"></i></button>
    <button class="btn btn-sm btn-light" data-action="option-down" title="Bajar"><i class="bi bi-arrow-down"></i></button>
    <button class="btn btn-sm btn-outline-danger" data-action="delete-option"><i class="bi bi-x-lg"></i></button>
  </div>`;
}

function updateQuestionCardVisibility(card) {
  const type = card.querySelector('.question-type').value;
  const selectSettings = card.querySelector('.question-select-settings');
  const scaleSettings = card.querySelector('.question-scale-settings');
  const placeholder = card.querySelector('.question-placeholder-wrap');
  const isSelect = ['single_select','multi_select'].includes(type);
  selectSettings.classList.toggle('d-none', !isSelect);
  scaleSettings.classList.toggle('d-none', type !== 'scale');
  placeholder.classList.toggle('d-none', ['scale','consent','multi_select'].includes(type));
  card.querySelector('.single-first-option').classList.toggle('d-none', type !== 'single_select');
  card.querySelector('.multi-max').classList.toggle('d-none', type !== 'multi_select');
  card.querySelector('.multi-other').classList.toggle('d-none', type !== 'multi_select');
}

function handleBuilderChange(event) {
  const card = event.target.closest('.question-builder-card');
  if (event.target.classList.contains('question-type') && card) updateQuestionCardVisibility(card);
  markDirty();
}

function handleBuilderClick(event) {
  const button = event.target.closest('[data-action]');
  if (!button) return;
  event.preventDefault();
  const action = button.dataset.action;
  const sectionCard = button.closest('.section-builder-card');
  const questionCard = button.closest('.question-builder-card');
  const optionRow = button.closest('.option-builder-row');
  if (action === 'add-question') addQuestion(sectionCard);
  if (action === 'delete-section') deleteSection(sectionCard);
  if (action === 'section-up') moveElement(sectionCard, -1, '.section-builder-card');
  if (action === 'section-down') moveElement(sectionCard, 1, '.section-builder-card');
  if (action === 'delete-question') deleteQuestion(questionCard);
  if (action === 'duplicate-question') duplicateQuestion(questionCard);
  if (action === 'question-up') moveElement(questionCard, -1, '.question-builder-card');
  if (action === 'question-down') moveElement(questionCard, 1, '.question-builder-card');
  if (action === 'add-option') addOption(questionCard);
  if (action === 'option-up') moveElement(optionRow, -1, '.option-builder-row');
  if (action === 'option-down') moveElement(optionRow, 1, '.option-builder-row');
  if (action === 'delete-option') optionRow?.remove();
  markDirty();
  renumberSections();
}

function addSection() {
  const section = { id: U.uid('seccion'), title: 'Nueva sección', description: '', active: true, questions: [] };
  document.getElementById('builderSections').insertAdjacentHTML('beforeend', renderSectionBuilder(section, document.querySelectorAll('.section-builder-card').length));
  markDirty();
  renumberSections();
}

function addQuestion(sectionCard) {
  const question = { id: U.uid('pregunta'), type: 'short_text', label: 'Nueva pregunta', help: '', placeholder: '', required: false, active: true, showInTable: false, dataRole: '' };
  const host = sectionCard.querySelector('.questions-builder');
  host.insertAdjacentHTML('beforeend', renderQuestionBuilder(question));
  updateQuestionCardVisibility(host.lastElementChild);
}

function deleteSection(sectionCard) {
  const count = document.querySelectorAll('.section-builder-card').length;
  if (count <= 1) { showToast('La subweb debe conservar al menos una sección.', 'warning'); return; }
  if (!confirm('¿Eliminar esta sección y todas sus preguntas?')) return;
  sectionCard.remove();
}

function deleteQuestion(questionCard) {
  if (!confirm('¿Eliminar esta pregunta? Las respuestas históricas conservarán el dato guardado, pero dejará de mostrarse en el cuestionario.')) return;
  questionCard.remove();
}

function duplicateQuestion(questionCard) {
  const question = collectQuestionCard(questionCard);
  question.id = U.uid('pregunta');
  question.label = `${question.label} (copia)`;
  questionCard.insertAdjacentHTML('afterend', renderQuestionBuilder(question));
  updateQuestionCardVisibility(questionCard.nextElementSibling);
}

function addOption(questionCard) {
  const row = { id: U.uid('opcion'), label: 'Nueva opción', help: '', active: true };
  questionCard.querySelector('.options-builder').insertAdjacentHTML('beforeend', renderOptionBuilder(row));
}

function moveElement(element, direction, selector) {
  if (!element) return;
  const sibling = direction < 0 ? element.previousElementSibling : element.nextElementSibling;
  if (!sibling || !sibling.matches(selector)) return;
  if (direction < 0) sibling.before(element); else sibling.after(element);
}

function renumberSections() {
  document.querySelectorAll('.section-builder-card').forEach((card, index) => card.querySelector('.section-number').textContent = index + 1);
}

function collectConfiguration() {
  const config = U.clone(workingConfig || U.makeBlankConfig());
  config.version = 2;
  config.segment = {
    slug: activeRecord.segment_slug,
    name: valueOf('segmentName'),
    shortName: valueOf('segmentShortName') || valueOf('segmentName'),
    publicPath: `index.html?segmento=${activeRecord.segment_slug}`
  };
  config.page ||= {};
  config.page.appName = valueOf('appNameInput') || window.APP_CONFIG?.appName || 'Radar de Mercado Turístico';
  config.page.navAdminLabel = valueOf('navAdminLabelInput') || 'Panel admin';
  config.page.documentTitle = `${valueOf('segmentName')} · Radar de Mercado Turístico`;
  config.page.metaDescription = valueOf('segmentDescription');
  config.page.eyebrow = valueOf('eyebrowInput');
  config.page.heroTitle = valueOf('heroTitleInput');
  config.page.heroLead = valueOf('heroLeadInput');
  config.page.briefTitle = valueOf('briefTitleInput');
  config.page.briefText = valueOf('briefTextInput');
  config.page.briefFootnote = valueOf('briefFootnoteInput');
  config.page.privacyText = valueOf('briefFootnoteInput');
  config.page.badges = valueOf('badgesInput').split(',').map(item => item.trim()).filter(Boolean);
  config.page.submitTitle = valueOf('submitTitleInput');
  config.page.submitHelp = valueOf('submitHelpInput');
  config.page.submitButton = valueOf('submitButtonInput');
  config.page.successMessage = valueOf('successMessageInput');
  config.page.footerLeft = valueOf('footerLeftInput');
  config.page.footerRight = valueOf('footerRightInput');
  config.theme = { accent: valueOf('accentInput') || '#2f4a60', background: valueOf('backgroundInput') || '#f5f7fa' };
  config.sections = [...document.querySelectorAll('.section-builder-card')].map(collectSectionCard);
  return config;
}

function collectSectionCard(card) {
  return {
    id: card.dataset.sectionId,
    title: card.querySelector('.section-title').value.trim(),
    description: card.querySelector('.section-description').value.trim(),
    active: card.querySelector('.section-active').checked,
    questions: [...card.querySelectorAll(':scope > .questions-builder > .question-builder-card')].map(collectQuestionCard)
  };
}

function collectQuestionCard(card) {
  const type = card.querySelector('.question-type').value;
  const question = {
    id: card.dataset.questionId,
    type,
    label: card.querySelector('.question-label').value.trim(),
    help: card.querySelector('.question-help').value.trim(),
    placeholder: card.querySelector('.question-placeholder').value.trim(),
    required: card.querySelector('.question-required').checked,
    active: card.querySelector('.question-active').checked,
    showInTable: card.querySelector('.question-table').checked,
    dataRole: card.querySelector('.question-role').value
  };
  if (['single_select','multi_select'].includes(type)) {
    question.options = [...card.querySelectorAll('.option-builder-row')].map(row => ({
      id: row.dataset.optionId,
      label: row.querySelector('.option-label').value.trim(),
      help: row.querySelector('.option-help').value.trim(),
      active: row.querySelector('.option-active').checked
    })).filter(option => option.label);
  }
  if (type === 'single_select') question.firstOption = card.querySelector('.question-first-option').value.trim() || 'Seleccionar…';
  if (type === 'multi_select') {
    question.maxSelections = Math.max(0, Number(card.querySelector('.question-max').value || 0));
    question.allowOther = card.querySelector('.question-other').checked;
    question.otherLabel = 'Otro';
    question.otherPlaceholder = 'Especificá';
  }
  if (type === 'scale') {
    question.scaleMin = Number(card.querySelector('.scale-min').value || 1);
    question.scaleMax = Number(card.querySelector('.scale-max').value || 5);
    question.minLabel = card.querySelector('.scale-min-label').value.trim();
    question.maxLabel = card.querySelector('.scale-max-label').value.trim();
  }
  return question;
}

async function saveConfiguration() {
  if (!activeRecord) return;
  const config = collectConfiguration();
  const name = valueOf('segmentName');
  if (!name) { showToast('Ingresá el nombre del segmento.', 'warning'); return; }
  const activeQuestions = U.allQuestions(config, true);
  const published = document.getElementById('segmentPublished').checked;
  if (published && !activeQuestions.length) { showToast('No podés publicar una subweb sin preguntas activas.', 'warning'); return; }
  const duplicateRoles = findDuplicateRoles(config);
  if (duplicateRoles.length) { showToast(`Hay funciones de dato repetidas: ${duplicateRoles.join(', ')}.`, 'warning'); return; }
  setSaving(true);
  const payload = {
    name,
    short_name: valueOf('segmentShortName') || name,
    description: valueOf('segmentDescription'),
    is_published: published,
    content: config,
    updated_at: new Date().toISOString()
  };
  const { data, error } = await supabaseClient.from('market_survey_configs').update(payload).eq('segment_slug', activeRecord.segment_slug).select().single();
  setSaving(false);
  if (error) { showToast(error.message, 'danger'); return; }
  const index = segments.findIndex(item => item.segment_slug === activeRecord.segment_slug);
  segments[index] = data;
  activeRecord = data;
  workingConfig = U.clone(config);
  dirty = false;
  populateSegmentSelector();
  populateTemplateSelector();
  document.getElementById('activeSegment').value = activeRecord.segment_slug;
  hydrateSegmentHeader();
  hydrateAnalysisQuestionSelect();
  renderResponses();
  setDirtyStatus();
  showToast('Configuración guardada. La subweb ya usa estos cambios.', 'success');
}

function findDuplicateRoles(config) {
  const roles = U.allQuestions(config).map(question => question.dataRole).filter(Boolean);
  return [...new Set(roles.filter((role, index) => roles.indexOf(role) !== index))];
}

function setSaving(on) {
  ['saveConfigBtn','saveConfigBtnBottom'].forEach(id => {
    const button = document.getElementById(id);
    button.disabled = on;
    button.innerHTML = on ? '<span class="spinner-border spinner-border-sm me-1"></span>Guardando…' : '<i class="bi bi-save me-1"></i>Guardar configuración';
  });
}

function markDirty() {
  dirty = true;
  setDirtyStatus();
}

function setDirtyStatus() {
  const element = document.getElementById('unsavedStatus');
  element.textContent = dirty ? 'Hay cambios sin guardar' : 'Configuración guardada';
  element.className = `small ${dirty ? 'text-warning-emphasis fw-semibold' : 'text-secondary'}`;
}

function openNewSegmentModal(templateSlug = null) {
  slugTouched = false;
  document.getElementById('newSegmentForm').reset();
  document.getElementById('newSegmentTemplate').value = templateSlug || 'blank';
  if (templateSlug) {
    const source = segments.find(item => item.segment_slug === templateSlug);
    document.getElementById('newSegmentName').value = source ? `${source.name} (copia)` : '';
    document.getElementById('newSegmentSlug').value = source ? U.slugify(`${source.segment_slug}-copia`) : '';
  }
  bootstrap.Modal.getOrCreateInstance(document.getElementById('newSegmentModal')).show();
}

async function createSegment() {
  const name = valueOf('newSegmentName');
  const slug = U.slugify(valueOf('newSegmentSlug'));
  const templateSlug = valueOf('newSegmentTemplate');
  if (!name || !slug) { showToast('Completá nombre y slug.', 'warning'); return; }
  if (segments.some(segment => segment.segment_slug === slug)) { showToast('Ese slug ya existe. Elegí otro.', 'warning'); return; }
  let config;
  if (templateSlug === 'blank') config = U.makeBlankConfig(name, slug);
  else {
    const source = segments.find(segment => segment.segment_slug === templateSlug);
    config = source ? U.clone(normalizeConfig(source)) : U.makeBlankConfig(name, slug);
    config.segment.slug = slug;
    config.segment.name = name;
    config.segment.shortName = name;
    config.segment.publicPath = `index.html?segmento=${slug}`;
    config.page.documentTitle = `${name} · Radar de Mercado Turístico`;
    config.page.heroTitle = `Queremos entender los desafíos de ${name}`;
    config.page.footerRight = name;
  }
  const button = document.getElementById('createSegmentBtn');
  button.disabled = true;
  button.textContent = 'Creando…';
  const { data, error } = await supabaseClient.from('market_survey_configs').insert({
    segment_slug: slug,
    name,
    short_name: name,
    description: valueOf('newSegmentDescription'),
    is_published: false,
    content: config,
    sort_order: segments.length
  }).select().single();
  button.disabled = false;
  button.textContent = 'Crear subweb';
  if (error) { showToast(error.message, 'danger'); return; }
  bootstrap.Modal.getInstance(document.getElementById('newSegmentModal'))?.hide();
  segments.push(data);
  populateSegmentSelector();
  populateTemplateSelector();
  await activateSegment(slug, false);
  document.querySelector('[data-bs-target="#builderPane"]').click();
  showToast('Subweb creada como borrador. Configurala y publicala cuando esté lista.', 'success');
}

async function deleteActiveSegment() {
  if (!activeRecord) return;
  const related = responses.filter(response => response.segment_slug === activeRecord.segment_slug).length;
  const phrase = `ELIMINAR ${activeRecord.segment_slug}`;
  const input = prompt(`Esta acción elimina la subweb${related ? ` y sus ${related} respuestas` : ''}. Escribí exactamente:\n${phrase}`);
  if (input !== phrase) { if (input !== null) showToast('La frase no coincide. No se eliminó nada.', 'warning'); return; }
  const { error } = await supabaseClient.from('market_survey_configs').delete().eq('segment_slug', activeRecord.segment_slug);
  if (error) { showToast(error.message, 'danger'); return; }
  responses = responses.filter(response => response.segment_slug !== activeRecord.segment_slug);
  activeRecord = null;
  workingConfig = null;
  dirty = false;
  await loadSegments();
  showToast('Subweb eliminada.', 'success');
}

async function loadResponses(showMessage = true) {
  const { data, error } = await supabaseClient.from('market_survey_responses').select('*').order('created_at', { ascending: false });
  if (error) { showToast(error.message, 'danger'); return; }
  responses = data || [];
  applyFilters();
  if (showMessage) showToast('Respuestas actualizadas.', 'success');
}

function handleResponseScopeChange() {
  updateResponseScopeUi();
  hydrateAnalysisQuestionSelect();
  applyFilters();
}

function isGlobalScope() {
  return valueOf('responseScope') === 'global';
}

function updateResponseScopeUi() {
  const global = isGlobalScope();
  setText('responseScopeHelp', global
    ? 'Mostrando en una sola vista las respuestas de todos los segmentos. Cada registro conserva su segmento de origen.'
    : `Mostrando únicamente las respuestas de ${activeRecord?.name || 'la subweb activa'}.`);
  setText('metricTotalNote', global ? 'De todos los segmentos' : 'Del segmento activo');
  setText('responsesTitle', global ? 'Respuestas globales' : 'Respuestas');
  setText('pdfBtnLabel', global ? 'PDF global' : 'PDF');
  setText('exportBtnLabel', global ? 'CSV global' : 'CSV');
}

function getSegmentRecord(slug) {
  return segments.find(segment => segment.segment_slug === slug) || null;
}

function getResponseContext(response) {
  const record = getSegmentRecord(response?.segment_slug);
  const config = record ? normalizeConfig(record) : null;
  return {
    record,
    config,
    slug: response?.segment_slug || 'sin-segmento',
    name: record?.name || response?.segment_slug || 'Segmento no disponible'
  };
}

function applyFilters() {
  if (!activeRecord) return;
  const global = isGlobalScope();
  const search = U.normalize(valueOf('searchFilter'));
  const from = valueOf('dateFrom') ? new Date(`${valueOf('dateFrom')}T00:00:00`) : null;
  const to = valueOf('dateTo') ? new Date(`${valueOf('dateTo')}T23:59:59`) : null;
  filteredResponses = responses.filter(response => {
    if (!global && response.segment_slug !== activeRecord.segment_slug) return false;
    const date = new Date(response.created_at);
    if (from && date < from) return false;
    if (to && date > to) return false;
    if (search) {
      const context = getResponseContext(response);
      const haystack = U.normalize([
        context.name,
        context.slug,
        response.respondent_name,
        response.respondent_email,
        response.respondent_phone,
        JSON.stringify(response.answers || {})
      ].join(' '));
      if (!haystack.includes(search)) return false;
    }
    return true;
  });
  updateResponseScopeUi();
  renderMetrics();
  renderResponses();
  renderAnalysisChart();
}

function clearFilters() {
  ['searchFilter','dateFrom','dateTo'].forEach(id => setValue(id, ''));
  applyFilters();
}

function renderMetrics() {
  const total = filteredResponses.length;
  const cutoff = new Date(); cutoff.setDate(cutoff.getDate() - 30);
  const recent = filteredResponses.filter(response => new Date(response.created_at) >= cutoff).length;
  const contacts = filteredResponses.filter(response => response.contact_ok).length;
  setText('metricTotal', total);
  setText('metric30', recent);
  setText('metricContact', total ? `${Math.round(contacts / total * 100)}%` : '0%');
  setText('metricLast', total ? shortDate(filteredResponses[0].created_at) : '—');
}

function hydrateAnalysisQuestionSelect() {
  const select = document.getElementById('analysisQuestion');
  const wrap = document.getElementById('analysisQuestionWrap');
  updateResponseScopeUi();
  if (isGlobalScope()) {
    select.innerHTML = '<option value="">Respuestas por segmento</option>';
    wrap.classList.add('d-none');
    setText('analysisTitle', 'Respuestas por segmento');
    setText('analysisHelp', 'Distribución de las respuestas visibles entre todas las subwebs.');
    renderAnalysisChart();
    return;
  }
  wrap.classList.remove('d-none');
  setText('analysisTitle', 'Distribución de respuestas');
  setText('analysisHelp', 'Seleccioná una pregunta cerrada para analizarla.');
  const analyzable = U.allQuestions(workingConfig, true).filter(question => ['single_select','multi_select','scale','consent'].includes(question.type));
  select.innerHTML = analyzable.length
    ? analyzable.map(question => `<option value="${U.escapeAttr(question.id)}">${U.escapeHtml(question.label)}</option>`).join('')
    : '<option value="">No hay preguntas cerradas</option>';
  renderAnalysisChart();
}

function renderAnalysisChart() {
  const counts = new Map();
  if (isGlobalScope()) {
    filteredResponses.forEach(response => {
      const label = getResponseContext(response).name;
      counts.set(label, (counts.get(label) || 0) + 1);
    });
  } else {
    const questionId = valueOf('analysisQuestion');
    const question = U.findQuestion(workingConfig, questionId);
    if (question) {
      filteredResponses.forEach(response => {
        const raw = response.answers?.[question.id];
        const values = Array.isArray(raw) ? raw : raw === null || raw === undefined || raw === '' ? [] : [raw];
        values.forEach(value => {
          const label = U.answerLabel(question, value) || 'Sin respuesta';
          counts.set(label, (counts.get(label) || 0) + 1);
        });
      });
    }
  }
  const labels = [...counts.keys()];
  const values = [...counts.values()];
  document.getElementById('chartEmpty').textContent = isGlobalScope()
    ? 'No hay respuestas globales para mostrar.'
    : 'No hay datos suficientes para esta pregunta.';
  document.getElementById('chartEmpty').classList.toggle('d-none', labels.length > 0);
  document.getElementById('analysisChart').classList.toggle('d-none', labels.length === 0);
  if (analysisChart) analysisChart.destroy();
  if (!labels.length) return;
  analysisChart = new Chart(document.getElementById('analysisChart'), {
    type: 'bar',
    data: { labels, datasets: [{ label: 'Respuestas', data: values }] },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      indexAxis: labels.length > 7 ? 'y' : 'x',
      plugins: { legend: { display: false } },
      scales: labels.length > 7
        ? { x: { beginAtZero: true, ticks: { precision: 0 } }, y: { ticks: { autoSkip: false } } }
        : { y: { beginAtZero: true, ticks: { precision: 0 } }, x: { ticks: { autoSkip: false, maxRotation: 35, minRotation: 0 } } }
    }
  });
}

function renderResponses() {
  if (!workingConfig) return;
  if (isGlobalScope()) renderGlobalResponses();
  else renderSegmentResponses();
  document.getElementById('responsesEmpty').classList.toggle('d-none', filteredResponses.length > 0);
  document.getElementById('responsesBody').closest('.table-responsive').classList.toggle('d-none', filteredResponses.length === 0);
}

function renderSegmentResponses() {
  const columns = U.allQuestions(workingConfig).filter(question => question.showInTable).slice(0, 5);
  document.getElementById('responsesHead').innerHTML = `<tr><th>Fecha</th>${columns.map(question => `<th>${U.escapeHtml(question.label)}</th>`).join('')}<th class="text-end">Acciones</th></tr>`;
  document.getElementById('responsesBody').innerHTML = filteredResponses.map(response => `<tr>
    <td class="text-nowrap"><strong>${shortDate(response.created_at)}</strong><div class="small text-secondary">${shortTime(response.created_at)}</div></td>
    ${columns.map(question => `<td>${formatAnswerCell(question, response.answers?.[question.id])}</td>`).join('')}
    <td class="text-end text-nowrap"><button class="btn btn-sm btn-outline-secondary" data-response-action="view" data-id="${response.id}"><i class="bi bi-eye"></i></button> <button class="btn btn-sm btn-outline-danger" data-response-action="delete" data-id="${response.id}"><i class="bi bi-trash"></i></button></td>
  </tr>`).join('');
  setText('responsesCount', `${filteredResponses.length} ${filteredResponses.length === 1 ? 'respuesta visible' : 'respuestas visibles'} · ${activeRecord.name}`);
}

function renderGlobalResponses() {
  document.getElementById('responsesHead').innerHTML = '<tr><th>Fecha</th><th>Segmento</th><th>Identificación</th><th>Contacto</th><th>Resumen</th><th class="text-end">Acciones</th></tr>';
  document.getElementById('responsesBody').innerHTML = filteredResponses.map(response => {
    const context = getResponseContext(response);
    const identity = getResponseIdentity(response, context.config);
    const contact = [response.respondent_email, response.respondent_phone].filter(Boolean).join(' · ') || '—';
    const summary = getResponseSummary(response, context.config);
    return `<tr>
      <td class="text-nowrap"><strong>${shortDate(response.created_at)}</strong><div class="small text-secondary">${shortTime(response.created_at)}</div></td>
      <td><span class="badge text-bg-light border">${U.escapeHtml(context.name)}</span><div class="small text-secondary mt-1">${U.escapeHtml(context.slug)}</div></td>
      <td><strong>${U.escapeHtml(identity)}</strong></td>
      <td><span>${U.escapeHtml(contact)}</span><div class="small ${response.contact_ok ? 'text-success' : 'text-secondary'}">${response.contact_ok ? 'Acepta contacto' : 'Sin autorización de contacto'}</div></td>
      <td>${U.escapeHtml(summary)}</td>
      <td class="text-end text-nowrap"><button class="btn btn-sm btn-outline-secondary" data-response-action="view" data-id="${response.id}"><i class="bi bi-eye"></i></button> <button class="btn btn-sm btn-outline-danger" data-response-action="delete" data-id="${response.id}"><i class="bi bi-trash"></i></button></td>
    </tr>`;
  }).join('');
  const segmentCount = new Set(filteredResponses.map(response => response.segment_slug)).size;
  setText('responsesCount', `${filteredResponses.length} ${filteredResponses.length === 1 ? 'respuesta visible' : 'respuestas visibles'} · ${segmentCount} ${segmentCount === 1 ? 'segmento' : 'segmentos'}`);
}

function getResponseIdentity(response, config) {
  if (response.respondent_name) return response.respondent_name;
  const questions = config ? U.allQuestions(config) : [];
  const primary = questions.find(question => question.dataRole === 'primary_name');
  if (primary) {
    const answer = U.answerLabel(primary, response.answers?.[primary.id]);
    if (answer) return answer;
  }
  return 'Sin identificación';
}

function getResponseSummary(response, config) {
  if (!config) return truncateText(JSON.stringify(response.answers || {}), 150) || '—';
  const questions = U.allQuestions(config);
  const preferred = questions.filter(question => question.showInTable);
  const source = preferred.length ? preferred : questions;
  const parts = [];
  source.forEach(question => {
    if (parts.length >= 2) return;
    const answer = U.answerLabel(question, response.answers?.[question.id]);
    const other = response.answers?.[`${question.id}__other`];
    const value = [answer, other ? `Otro: ${other}` : ''].filter(Boolean).join(' · ');
    if (value) parts.push(`${question.label}: ${value}`);
  });
  return truncateText(parts.join(' | '), 180) || '—';
}

function truncateText(value, maxLength) {
  const text = String(value || '');
  return text.length > maxLength ? `${text.slice(0, maxLength - 1)}…` : text;
}

function formatAnswerCell(question, value) {
  const text = U.answerLabel(question, value);
  if (!text) return '<span class="text-secondary">—</span>';
  return `<span title="${U.escapeAttr(text)}">${U.escapeHtml(text.length > 90 ? `${text.slice(0, 87)}…` : text)}</span>`;
}

function handleResponseAction(event) {
  const button = event.target.closest('[data-response-action]');
  if (!button) return;
  const response = responses.find(item => String(item.id) === String(button.dataset.id));
  if (!response) return;
  if (button.dataset.responseAction === 'view') showResponseDetail(response);
  if (button.dataset.responseAction === 'delete') deleteResponse(response);
}

function showResponseDetail(response) {
  const context = getResponseContext(response);
  setText('responseMeta', `${fullDate(response.created_at)} · ${context.name}`);
  const config = context.config;
  if (!config) {
    document.getElementById('responseDetail').innerHTML = `<section class="response-detail-section"><h3>Datos almacenados</h3><pre class="small bg-light border rounded p-3 mb-0">${U.escapeHtml(JSON.stringify(response.answers || {}, null, 2))}</pre></section>`;
  } else {
    document.getElementById('responseDetail').innerHTML = (config.sections || []).map(section => {
      const rows = (section.questions || []).map(question => {
        const value = response.answers?.[question.id];
        const other = response.answers?.[`${question.id}__other`];
        const display = [U.answerLabel(question, value), other ? `Otro: ${other}` : ''].filter(Boolean).join(' · ') || '—';
        return `<div class="response-detail-row"><dt>${U.escapeHtml(question.label)}</dt><dd>${U.escapeHtml(display)}</dd></div>`;
      }).join('');
      return `<section class="response-detail-section"><h3>${U.escapeHtml(section.title)}</h3>${rows}</section>`;
    }).join('');
  }
  bootstrap.Modal.getOrCreateInstance(document.getElementById('responseModal')).show();
}

async function deleteResponse(response) {
  if (!confirm('¿Eliminar esta respuesta? Esta acción no se puede deshacer.')) return;
  const { error } = await supabaseClient.from('market_survey_responses').delete().eq('id', response.id);
  if (error) { showToast(error.message, 'danger'); return; }
  responses = responses.filter(item => item.id !== response.id);
  applyFilters();
  showToast('Respuesta eliminada.', 'success');
}

function exportCsv() {
  if (!filteredResponses.length) { showToast('No hay respuestas para exportar.', 'warning'); return; }
  if (isGlobalScope()) exportGlobalCsv();
  else exportSegmentCsv();
}

function exportSegmentCsv() {
  const questions = U.allQuestions(workingConfig);
  const headers = ['Fecha','Segmento',...questions.map(question => question.label),...questions.filter(question => question.allowOther).map(question => `${question.label} · Otro`),'Nombre de contacto','Email','Teléfono','Acepta contacto'];
  const rows = filteredResponses.map(response => [
    response.created_at,
    activeRecord.name,
    ...questions.map(question => U.answerLabel(question, response.answers?.[question.id])),
    ...questions.filter(question => question.allowOther).map(question => response.answers?.[`${question.id}__other`] || ''),
    response.respondent_name || '', response.respondent_email || '', response.respondent_phone || '', response.contact_ok ? 'Sí' : 'No'
  ]);
  saveCsv(headers, rows, `respuestas_${activeRecord.segment_slug}_${dateSlug()}.csv`);
}

function exportGlobalCsv() {
  const questionColumns = [];
  segments.forEach(record => {
    const config = normalizeConfig(record);
    U.allQuestions(config).forEach(question => {
      questionColumns.push({
        key: `${record.segment_slug}::${question.id}`,
        slug: record.segment_slug,
        question,
        header: `${record.name} · ${question.label}`
      });
      if (question.allowOther) {
        questionColumns.push({
          key: `${record.segment_slug}::${question.id}__other`,
          slug: record.segment_slug,
          question,
          other: true,
          header: `${record.name} · ${question.label} · Otro`
        });
      }
    });
  });
  const headers = [
    'Fecha','Segmento','Slug del segmento','Nombre de contacto','Email','Teléfono','Acepta contacto',
    ...questionColumns.map(column => column.header),
    'Respuestas completas (JSON)'
  ];
  const rows = filteredResponses.map(response => {
    const context = getResponseContext(response);
    return [
      response.created_at,
      context.name,
      context.slug,
      response.respondent_name || '',
      response.respondent_email || '',
      response.respondent_phone || '',
      response.contact_ok ? 'Sí' : 'No',
      ...questionColumns.map(column => {
        if (column.slug !== response.segment_slug) return '';
        if (column.other) return response.answers?.[`${column.question.id}__other`] || '';
        return U.answerLabel(column.question, response.answers?.[column.question.id]);
      }),
      JSON.stringify(response.answers || {})
    ];
  });
  saveCsv(headers, rows, `respuestas_globales_${dateSlug()}.csv`);
}

function saveCsv(headers, rows, filename) {
  const csv = [headers, ...rows].map(row => row.map(csvCell).join(',')).join('\n');
  downloadBlob(new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' }), filename);
}

function createEmptyPdfExclusions() {
  return {
    responseFields: new Set(),
    sections: new Set(),
    questions: new Set(),
    hideExtraAnswers: false
  };
}

function pdfSectionKey(slug, sectionId) {
  return `${slug}::section::${sectionId}`;
}

function pdfQuestionKey(slug, questionId) {
  return `${slug}::question::${questionId}`;
}

function openPdfExportModal() {
  if (!filteredResponses.length) { showToast('No hay respuestas para exportar.', 'warning'); return; }
  renderPdfExportSelector();
  setValue('pdfFieldSearch', '');
  filterPdfExportFields();
  bootstrap.Modal.getOrCreateInstance(document.getElementById('pdfExportModal')).show();
}

function hidePdfExportModal() {
  bootstrap.Modal.getOrCreateInstance(document.getElementById('pdfExportModal')).hide();
}

function renderPdfExportSelector() {
  const container = document.getElementById('pdfExportFields');
  const global = isGlobalScope();
  const representedSlugs = new Set(filteredResponses.map(response => response.segment_slug));
  const relevantRecords = global
    ? segments.filter(record => representedSlugs.has(record.segment_slug))
    : activeRecord ? [activeRecord] : [];

  const generalFields = [
    ['segment', 'Segmento', 'Subweb o segmento de origen de la respuesta.'],
    ['created_at', 'Fecha y hora', 'Momento en que se registró la respuesta.'],
    ['respondent_name', 'Nombre de contacto', 'Nombre guardado como contacto principal.'],
    ['respondent_email', 'Email', 'Correo electrónico guardado para contacto.'],
    ['respondent_phone', 'Teléfono', 'Teléfono o celular guardado para contacto.'],
    ['contact_ok', 'Acepta contacto', 'Consentimiento de contacto registrado.'],
    ['extra_answers', 'Otros datos almacenados', 'Campos históricos o no incluidos en la configuración actual.']
  ];

  let html = `
    <div class="pdf-export-group pdf-export-search-block" data-search-text="datos de la respuesta contacto nombre email telefono teléfono fecha segmento otros datos almacenados">
      <div class="pdf-export-group-header">
        <h4 class="h6 mb-1">Datos generales de cada respuesta</h4>
        <p class="small text-secondary mb-0">Marcá únicamente los campos que no querés incluir.</p>
      </div>
      ${generalFields.map(([field, label, help]) => `
        <div class="pdf-export-field pdf-export-search-item" data-search-text="${U.escapeAttr(U.normalize(`${label} ${help}`))}">
          <input class="form-check-input pdf-field-toggle" type="checkbox" id="pdfField_${U.escapeAttr(field)}" data-field="${U.escapeAttr(field)}">
          <label for="pdfField_${U.escapeAttr(field)}"><strong>${U.escapeHtml(label)}</strong><small>${U.escapeHtml(help)}</small></label>
        </div>`).join('')}
    </div>`;

  relevantRecords.forEach((record, recordIndex) => {
    const config = normalizeConfig(record);
    const sections = Array.isArray(config?.sections) ? config.sections : [];
    const segmentName = record.name || record.segment_slug;

    html += `<div class="pdf-export-segment-title mt-3">${U.escapeHtml(global ? segmentName : 'Preguntas del cuestionario')}</div>`;

    if (sections.length) {
      sections.forEach((section, sectionIndex) => {
        const questions = Array.isArray(section.questions) ? section.questions : [];
        const sectionId = section.id || `section_${sectionIndex + 1}`;
        const blockSearchText = U.normalize([segmentName, section.title, section.description, ...questions.map(q => `${q.label || q.id} ${q.help || ''}`)].join(' '));
        const checkboxId = `pdfSection_${recordIndex}_${sectionIndex}`;
        html += `
          <div class="pdf-export-group pdf-export-search-block" data-search-text="${U.escapeAttr(blockSearchText)}" data-pdf-segment="${U.escapeAttr(record.segment_slug)}" data-pdf-section="${U.escapeAttr(sectionId)}">
            <div class="pdf-export-section-head pdf-export-search-item" data-search-text="${U.escapeAttr(U.normalize(`${segmentName} ${section.title || 'Sección'} ${section.description || ''}`))}">
              <input class="form-check-input pdf-section-toggle" type="checkbox" id="${checkboxId}" data-segment="${U.escapeAttr(record.segment_slug)}" data-section="${U.escapeAttr(sectionId)}">
              <label for="${checkboxId}">
                <span>${U.escapeHtml(section.title || 'Sección')}</span>
                ${section.description ? `<small class="d-block text-secondary fw-normal mt-1">${U.escapeHtml(section.description)}</small>` : ''}
              </label>
            </div>
            ${questions.map((question, questionIndex) => {
              const questionId = question.id || `question_${questionIndex + 1}`;
              const qCheckboxId = `pdfQuestion_${recordIndex}_${sectionIndex}_${questionIndex}`;
              const searchText = U.normalize(`${segmentName} ${section.title || ''} ${question.label || questionId} ${question.help || ''}`);
              return `<div class="pdf-export-question pdf-export-search-item" data-search-text="${U.escapeAttr(searchText)}">
                <input class="form-check-input pdf-question-toggle" type="checkbox" id="${qCheckboxId}" data-segment="${U.escapeAttr(record.segment_slug)}" data-section="${U.escapeAttr(sectionId)}" data-question="${U.escapeAttr(questionId)}" data-role="${U.escapeAttr(question.dataRole || '')}" data-type="${U.escapeAttr(question.type || '')}">
                <label for="${qCheckboxId}">${U.escapeHtml(question.label || questionId)}${question.help ? `<small>${U.escapeHtml(question.help)}</small>` : ''}</label>
              </div>`;
            }).join('')}
          </div>`;
      });
    } else {
      const questions = U.allQuestions(config);
      const blockSearchText = U.normalize([segmentName, ...questions.map(q => `${q.label || q.id} ${q.help || ''}`)].join(' '));
      html += `
        <div class="pdf-export-group pdf-export-search-block" data-search-text="${U.escapeAttr(blockSearchText)}">
          <div class="pdf-export-group-header"><h4 class="h6 mb-0">Preguntas</h4></div>
          ${questions.map((question, questionIndex) => {
            const questionId = question.id || `question_${questionIndex + 1}`;
            const qCheckboxId = `pdfQuestion_${recordIndex}_fallback_${questionIndex}`;
            return `<div class="pdf-export-question pdf-export-search-item" data-search-text="${U.escapeAttr(U.normalize(`${segmentName} ${question.label || questionId} ${question.help || ''}`))}">
              <input class="form-check-input pdf-question-toggle" type="checkbox" id="${qCheckboxId}" data-segment="${U.escapeAttr(record.segment_slug)}" data-question="${U.escapeAttr(questionId)}" data-role="${U.escapeAttr(question.dataRole || '')}" data-type="${U.escapeAttr(question.type || '')}">
              <label for="${qCheckboxId}">${U.escapeHtml(question.label || questionId)}${question.help ? `<small>${U.escapeHtml(question.help)}</small>` : ''}</label>
            </div>`;
          }).join('')}
        </div>`;
    }
  });

  container.innerHTML = html;
  updatePdfSelectionSummary();
}

function handlePdfExportSelectionChange(event) {
  const target = event.target;
  if (target.classList.contains('pdf-section-toggle')) {
    const block = target.closest('.pdf-export-group');
    block?.querySelectorAll('.pdf-question-toggle').forEach(questionToggle => {
      questionToggle.checked = target.checked;
    });
  }
  if (target.classList.contains('pdf-question-toggle')) updatePdfSectionToggleState(target.closest('.pdf-export-group'));
  updatePdfSelectionSummary();
}

function updatePdfSectionToggleState(block) {
  if (!block) return;
  const sectionToggle = block.querySelector('.pdf-section-toggle');
  if (!sectionToggle) return;
  const questions = [...block.querySelectorAll('.pdf-question-toggle')];
  if (!questions.length) return;
  const checked = questions.filter(input => input.checked).length;
  sectionToggle.checked = checked === questions.length;
  sectionToggle.indeterminate = checked > 0 && checked < questions.length;
}

function refreshAllPdfSectionToggleStates() {
  document.querySelectorAll('#pdfExportFields .pdf-export-group').forEach(updatePdfSectionToggleState);
}

function setAllPdfExportToggles(checked) {
  document.querySelectorAll('#pdfExportFields input[type="checkbox"]').forEach(input => {
    input.checked = checked;
    input.indeterminate = false;
  });
  updatePdfSelectionSummary();
}

function applyPdfContactPreset() {
  const contactFields = new Set(['respondent_name', 'respondent_email', 'respondent_phone', 'contact_ok']);
  document.querySelectorAll('#pdfExportFields .pdf-field-toggle').forEach(input => {
    if (contactFields.has(input.dataset.field)) input.checked = true;
  });
  const contactPattern = /(contact|contacto|correo|e-?mail|tel[eé]fono|celular|whatsapp)/i;
  document.querySelectorAll('#pdfExportFields .pdf-question-toggle').forEach(input => {
    const row = input.closest('.pdf-export-question');
    const role = String(input.dataset.role || '');
    const type = String(input.dataset.type || '');
    const text = row?.dataset.searchText || '';
    if (role.startsWith('contact_') || ['email', 'phone'].includes(type) || contactPattern.test(text)) input.checked = true;
  });
  refreshAllPdfSectionToggleStates();
  updatePdfSelectionSummary();
  showToast('Se marcaron los datos de contacto para omitirlos del PDF.', 'success');
}

function applyPdfEconomicPreset() {
  const economicPattern = /(presupuest|inversi[oó]n|precio dispuesto|rango de precio|cu[aá]nto pagar|valor mensual|costo mensual|coste mensual|facturaci[oó]n|ingresos|rentabilidad|margen|ticket promedio|capacidad de pago|viabilidad econ[oó]mica)/i;
  document.querySelectorAll('#pdfExportFields .pdf-export-group').forEach(block => {
    const sectionToggle = block.querySelector('.pdf-section-toggle');
    const sectionHead = block.querySelector('.pdf-export-section-head');
    if (sectionToggle && economicPattern.test(sectionHead?.dataset.searchText || '')) {
      sectionToggle.checked = true;
      sectionToggle.indeterminate = false;
      block.querySelectorAll('.pdf-question-toggle').forEach(input => { input.checked = true; });
      return;
    }
    block.querySelectorAll('.pdf-question-toggle').forEach(input => {
      const row = input.closest('.pdf-export-question');
      if (economicPattern.test(row?.dataset.searchText || '')) input.checked = true;
    });
  });
  refreshAllPdfSectionToggleStates();
  updatePdfSelectionSummary();
  showToast('Se marcaron preguntas de presupuesto y datos económicos para omitirlas.', 'success');
}

function filterPdfExportFields() {
  const query = U.normalize(valueOf('pdfFieldSearch'));
  let visibleBlocks = 0;
  document.querySelectorAll('#pdfExportFields .pdf-export-search-block').forEach(block => {
    const blockText = block.dataset.searchText || '';
    const blockMatches = !query || blockText.includes(query);
    block.classList.toggle('pdf-export-hidden-by-search', !blockMatches);
    if (blockMatches) visibleBlocks += 1;

    if (query && blockMatches) {
      const sectionItem = block.querySelector('.pdf-export-section-head');
      const sectionMatches = sectionItem && (sectionItem.dataset.searchText || '').includes(query);
      block.querySelectorAll('.pdf-export-question, .pdf-export-field').forEach(item => {
        const matches = sectionMatches || (item.dataset.searchText || '').includes(query);
        item.classList.toggle('pdf-export-hidden-by-search', !matches);
      });
    } else {
      block.querySelectorAll('.pdf-export-question, .pdf-export-field').forEach(item => item.classList.remove('pdf-export-hidden-by-search'));
    }
  });
  document.getElementById('pdfExportNoMatches').classList.toggle('d-none', visibleBlocks > 0);
}

function updatePdfSelectionSummary() {
  const selectedFields = [...document.querySelectorAll('#pdfExportFields .pdf-field-toggle:checked')].length;
  const selectedSections = [...document.querySelectorAll('#pdfExportFields .pdf-section-toggle:checked')].length;
  const selectedQuestions = [...document.querySelectorAll('#pdfExportFields .pdf-question-toggle:checked')]
    .filter(input => !input.closest('.pdf-export-group')?.querySelector('.pdf-section-toggle:checked')).length;
  const parts = [];
  if (selectedFields) parts.push(`${selectedFields} campo${selectedFields === 1 ? '' : 's'}`);
  if (selectedSections) parts.push(`${selectedSections} sección${selectedSections === 1 ? '' : 'es'}`);
  if (selectedQuestions) parts.push(`${selectedQuestions} pregunta${selectedQuestions === 1 ? '' : 's'}`);
  setText('pdfSelectionSummary', parts.length ? `Se ocultarán: ${parts.join(', ')}.` : 'No se ocultará información.');
}

function readPdfExclusions() {
  const exclusions = createEmptyPdfExclusions();
  document.querySelectorAll('#pdfExportFields .pdf-field-toggle:checked').forEach(input => {
    if (input.dataset.field === 'extra_answers') exclusions.hideExtraAnswers = true;
    else exclusions.responseFields.add(input.dataset.field);
  });
  document.querySelectorAll('#pdfExportFields .pdf-section-toggle:checked').forEach(input => {
    exclusions.sections.add(pdfSectionKey(input.dataset.segment, input.dataset.section));
  });
  document.querySelectorAll('#pdfExportFields .pdf-question-toggle:checked').forEach(input => {
    exclusions.questions.add(pdfQuestionKey(input.dataset.segment, input.dataset.question));
  });
  return exclusions;
}

function generatePdf(exclusions = createEmptyPdfExclusions()) {
  if (!filteredResponses.length) { showToast('No hay respuestas para exportar.', 'warning'); return; }

  const global = isGlobalScope();
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const marginX = 14;
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const contentWidth = pageWidth - (marginX * 2);
  const generatedAt = new Date().toLocaleString('es-AR');
  const scopeLabel = global ? 'Global · todos los segmentos' : activeRecord.name;

  doc.setTextColor(24, 33, 43);
  doc.setFontSize(18);
  doc.text('Radar de Mercado Turístico', marginX, 16);
  doc.setFontSize(11);
  doc.text(`Vista: ${scopeLabel}`, marginX, 23);
  doc.text(`Respuestas exportadas: ${filteredResponses.length}`, marginX, 29);
  doc.setFontSize(9);
  doc.setTextColor(90, 100, 112);
  doc.text(`Generado: ${generatedAt}`, marginX, 35);

  filteredResponses.forEach((response, responseIndex) => {
    if (responseIndex > 0) doc.addPage();

    const context = getResponseContext(response);
    const config = context.config;
    const sections = Array.isArray(config?.sections) ? config.sections : [];
    const headingY = responseIndex === 0 ? 46 : 18;
    doc.setTextColor(24, 33, 43);
    doc.setFontSize(13);
    doc.text(`Respuesta ${responseIndex + 1} de ${filteredResponses.length}`, marginX, headingY);
    doc.setFontSize(9);
    doc.setTextColor(90, 100, 112);

    let metaY = headingY + 6;
    if (!exclusions.responseFields.has('segment')) {
      doc.text(`Segmento: ${context.name}`, marginX, metaY);
      metaY += 5;
    }
    if (!exclusions.responseFields.has('created_at')) {
      doc.text(`Registrada: ${fullDate(response.created_at)}`, marginX, metaY);
      metaY += 5;
    }

    const body = [];
    const sectionRowStyles = {
      fillColor: [228, 241, 238],
      textColor: [24, 70, 63],
      fontStyle: 'bold',
      fontSize: 9,
      cellPadding: 2.2
    };

    const generalRows = [];
    if (!exclusions.responseFields.has('segment')) generalRows.push(['Segmento', context.name]);
    if (!exclusions.responseFields.has('created_at')) generalRows.push(['Fecha y hora', fullDate(response.created_at)]);
    if (!exclusions.responseFields.has('respondent_name')) generalRows.push(['Nombre de contacto', response.respondent_name || '—']);
    if (!exclusions.responseFields.has('respondent_email')) generalRows.push(['Email', response.respondent_email || '—']);
    if (!exclusions.responseFields.has('respondent_phone')) generalRows.push(['Teléfono', response.respondent_phone || '—']);
    if (!exclusions.responseFields.has('contact_ok')) generalRows.push(['Acepta contacto', response.contact_ok ? 'Sí' : 'No']);
    if (generalRows.length) {
      body.push([{ content: 'Datos de la respuesta', colSpan: 2, styles: sectionRowStyles }]);
      body.push(...generalRows);
    }

    const knownAnswerKeys = new Set();
    sections.forEach((section, sectionIndex) => {
      const sectionId = section.id || `section_${sectionIndex + 1}`;
      const questions = Array.isArray(section.questions) ? section.questions : [];
      questions.forEach((question, questionIndex) => {
        const questionId = question.id || `question_${questionIndex + 1}`;
        knownAnswerKeys.add(questionId);
        knownAnswerKeys.add(`${questionId}__other`);
      });

      if (exclusions.sections.has(pdfSectionKey(context.slug, sectionId))) return;
      const visibleQuestions = questions.filter((question, questionIndex) => {
        const questionId = question.id || `question_${questionIndex + 1}`;
        return !exclusions.questions.has(pdfQuestionKey(context.slug, questionId));
      });
      if (!visibleQuestions.length) return;

      body.push([{ content: section.title || 'Sección', colSpan: 2, styles: sectionRowStyles }]);
      visibleQuestions.forEach((question, questionIndex) => {
        const questionId = question.id || `question_${questionIndex + 1}`;
        const value = response.answers?.[questionId];
        const other = response.answers?.[`${questionId}__other`];
        const answer = [
          U.answerLabel(question, value),
          other ? `Otro: ${other}` : ''
        ].filter(Boolean).join(' · ') || '—';
        body.push([question.label || questionId, answer]);
      });
    });

    if (!sections.length && config) {
      U.allQuestions(config).forEach((question, questionIndex) => {
        const questionId = question.id || `question_${questionIndex + 1}`;
        knownAnswerKeys.add(questionId);
        knownAnswerKeys.add(`${questionId}__other`);
        if (exclusions.questions.has(pdfQuestionKey(context.slug, questionId))) return;
        const value = response.answers?.[questionId];
        const other = response.answers?.[`${questionId}__other`];
        const answer = [
          U.answerLabel(question, value),
          other ? `Otro: ${other}` : ''
        ].filter(Boolean).join(' · ') || '—';
        body.push([question.label || questionId, answer]);
      });
    }

    const extraAnswers = Object.entries(response.answers || {}).filter(([key]) => !knownAnswerKeys.has(key));
    if (extraAnswers.length && !exclusions.hideExtraAnswers) {
      body.push([{ content: config ? 'Otros datos almacenados' : 'Datos almacenados', colSpan: 2, styles: sectionRowStyles }]);
      extraAnswers.forEach(([key, value]) => body.push([key, formatRawAnswer(value)]));
    }

    doc.autoTable({
      startY: Math.max(headingY + 10, metaY + 3),
      head: [['Pregunta', 'Respuesta']],
      body,
      theme: 'grid',
      margin: { top: 18, right: marginX, bottom: 16, left: marginX },
      styles: {
        fontSize: 8,
        cellPadding: 2,
        overflow: 'linebreak',
        valign: 'top',
        lineColor: [210, 216, 223],
        lineWidth: 0.2,
        textColor: [36, 45, 55]
      },
      headStyles: {
        fillColor: [29, 184, 155],
        textColor: [255, 255, 255],
        fontStyle: 'bold',
        fontSize: 8.5
      },
      columnStyles: {
        0: { cellWidth: 68, fontStyle: 'bold' },
        1: { cellWidth: contentWidth - 68 }
      },
      rowPageBreak: 'avoid',
      pageBreak: 'auto',
      didDrawPage: data => {
        if (data.pageNumber <= 1) return;
        doc.setFontSize(8.5);
        doc.setTextColor(90, 100, 112);
        const continuation = exclusions.responseFields.has('segment')
          ? `Respuesta ${responseIndex + 1} de ${filteredResponses.length}`
          : `Respuesta ${responseIndex + 1} de ${filteredResponses.length} · ${context.name}`;
        doc.text(continuation, marginX, 10);
      }
    });
  });

  const totalPages = doc.getNumberOfPages();
  for (let pageNumber = 1; pageNumber <= totalPages; pageNumber += 1) {
    doc.setPage(pageNumber);
    doc.setFontSize(8);
    doc.setTextColor(110, 118, 128);
    doc.text('Radar de Mercado Turístico · Respuestas y datos excluidos de CC', marginX, pageHeight - 7);
    doc.text(`Página ${pageNumber} de ${totalPages}`, pageWidth - marginX, pageHeight - 7, { align: 'right' });
  }

  const personalized = exclusions.responseFields.size || exclusions.sections.size || exclusions.questions.size || exclusions.hideExtraAnswers;
  const filename = global
    ? `${personalized ? 'informe_global_filtrado' : 'informe_global_todos_los_segmentos'}_${dateSlug()}.pdf`
    : `${personalized ? 'informe_filtrado' : 'informe_completo'}_${activeRecord.segment_slug}_${dateSlug()}.pdf`;
  doc.save(filename);
}

function formatRawAnswer(value) {
  if (Array.isArray(value)) return value.join(' · ');
  if (value && typeof value === 'object') return JSON.stringify(value);
  if (value === null || value === undefined || value === '') return '—';
  return String(value);
}

function getPublicLink() {
  if (!activeRecord) return '';
  const url = new URL('index.html', location.href);
  url.searchParams.set('segmento', activeRecord.segment_slug);
  return url.href;
}
async function copyPublicLink() {
  if (!activeRecord) return;
  await navigator.clipboard.writeText(getPublicLink());
  showToast('Enlace copiado.', 'success');
}
function openPublicLink() {
  if (!activeRecord) return;
  const url = new URL(getPublicLink());
  if (!activeRecord.is_published) url.searchParams.set('preview', '1');
  window.open(url.href, '_blank', 'noopener');
}

function setValue(id, value) { const element = document.getElementById(id); if (element) element.value = value ?? ''; }
function valueOf(id) { return String(document.getElementById(id)?.value || '').trim(); }
function setText(id, value) { const element = document.getElementById(id); if (element) element.textContent = value ?? ''; }
function shortDate(value) { return new Date(value).toLocaleDateString('es-AR'); }
function shortTime(value) { return new Date(value).toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' }); }
function fullDate(value) { return new Date(value).toLocaleString('es-AR'); }
function dateSlug() { return new Date().toISOString().slice(0, 10); }
function csvCell(value) { return `"${String(value ?? '').replace(/"/g, '""')}"`; }
function downloadBlob(blob, filename) { const link = document.createElement('a'); link.href = URL.createObjectURL(blob); link.download = filename; link.click(); setTimeout(() => URL.revokeObjectURL(link.href), 1000); }
function showToast(message, type = 'default') {
  const toast = document.getElementById('adminToast');
  document.getElementById('adminToastBody').textContent = message;
  toast.classList.remove('bg-danger','bg-success','bg-warning','text-dark');
  if (type === 'danger') toast.classList.add('bg-danger');
  if (type === 'success') toast.classList.add('bg-success');
  if (type === 'warning') toast.classList.add('bg-warning','text-dark');
  bootstrap.Toast.getOrCreateInstance(toast, { delay: 5000 }).show();
}

document.addEventListener('DOMContentLoaded', init);
