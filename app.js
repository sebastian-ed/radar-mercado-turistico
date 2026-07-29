/*
 * Radar de Mercado Turístico
 * Copyright © 2026 Sebastián E. Portillo. Todos los derechos reservados.
 * Uso, copia, modificación o distribución del software requieren autorización expresa.
 * Ver SOFTWARE-NOTICE.md.
 */

const U = window.SurveyUtils;
let supabaseClient = null;
let segmentRecord = null;
let surveyConfig = null;

async function init() {
  try {
    const cfg = window.APP_CONFIG || {};
    if (!cfg.supabaseUrl || !cfg.supabaseAnonKey) throw new Error('Falta configurar Supabase en config.js.');
    supabaseClient = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey);
    const slug = new URLSearchParams(location.search).get('segmento');
    if (!slug) await renderDirectory();
    else await loadSurvey(slug, new URLSearchParams(location.search).get('preview') === '1');
  } catch (error) {
    console.error(error);
    showState('notFoundSection');
    setText('notFoundTitle', 'No se pudo cargar la aplicación');
    setText('notFoundText', error.message || 'Revisá la configuración de Supabase.');
  }
}

async function renderDirectory() {
  const { data, error } = await supabaseClient
    .from('market_survey_configs')
    .select('segment_slug,name,short_name,description,content,sort_order')
    .eq('is_published', true)
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: true });
  if (error) throw error;
  showState('directorySection');
  const fallback = window.DEFAULT_SURVEY_TEMPLATE.page;
  setText('directoryTitle', fallback.directoryTitle);
  setText('directoryText', fallback.directoryText);
  const grid = document.getElementById('directoryGrid');
  if (!data?.length) {
    grid.innerHTML = '<div class="col-12"><div class="empty-state"><h2 class="h5">No hay subwebs publicadas</h2><p class="mb-0">Ingresá al panel administrador para crear y publicar la primera.</p></div></div>';
    return;
  }
  grid.innerHTML = data.map(item => {
    const page = item.content?.page || {};
    return `<div class="col-md-6 col-xl-4"><a class="directory-card" href="index.html?segmento=${U.escapeAttr(item.segment_slug)}">
      <span class="directory-icon"><i class="bi bi-ui-checks-grid"></i></span>
      <h2>${U.escapeHtml(item.name || item.short_name || item.segment_slug)}</h2>
      <p>${U.escapeHtml(item.description || page.heroLead || 'Relevamiento específico del segmento.')}</p>
      <span class="directory-link">Abrir cuestionario <i class="bi bi-arrow-right"></i></span>
    </a></div>`;
  }).join('');
}

async function loadSurvey(slug, preview = false) {
  let query = supabaseClient.from('market_survey_configs').select('*').eq('segment_slug', slug);
  if (!preview) query = query.eq('is_published', true);
  const { data, error } = await query.maybeSingle();
  if (error) throw error;
  if (!data) {
    showState('notFoundSection');
    return;
  }
  segmentRecord = data;
  surveyConfig = data.content || {};
  if (!surveyConfig.sections || !surveyConfig.page) {
    showState('notFoundSection');
    setText('notFoundText', 'La subweb está publicada, pero todavía no tiene una configuración válida.');
    return;
  }
  applyTheme();
  hydratePage();
  renderSections();
  document.getElementById('surveyForm').addEventListener('submit', handleSubmit);
  showState('surveyView');
  document.getElementById('publicFooter').classList.remove('d-none');
}

function applyTheme() {
  const accent = surveyConfig.theme?.accent || '#2f4a60';
  const background = surveyConfig.theme?.background || '#f5f7fa';
  document.documentElement.style.setProperty('--accent', accent);
  document.documentElement.style.setProperty('--soft', background);
}

function hydratePage() {
  const page = surveyConfig.page || {};
  document.title = page.documentTitle || segmentRecord.name || 'Radar de Mercado Turístico';
  document.getElementById('metaDescription').setAttribute('content', page.metaDescription || segmentRecord.description || '');
  setText('navBrand', page.appName || window.APP_CONFIG?.appName || 'Radar de Mercado Turístico');
  setText('navAdminLink', page.navAdminLabel || 'Panel admin');
  setText('heroEyebrow', page.eyebrow);
  setText('heroTitle', page.heroTitle || segmentRecord.name);
  setText('heroLead', page.heroLead);
  document.getElementById('heroBadges').innerHTML = (page.badges || []).map(item => `<span class="badge badge-soft">${U.escapeHtml(item)}</span>`).join('');
  setText('briefTitle', page.briefTitle);
  setText('briefText', page.briefText);
  setText('briefFootnote', page.briefFootnote || page.privacyText);
  setText('submitTitle', page.submitTitle || 'Enviar respuesta');
  setText('submitHelp', page.submitHelp || page.privacyText);
  setText('submitBtnText', page.submitButton || 'Enviar');
  setText('footerLeft', page.footerLeft || page.appName);
  setText('footerRight', page.footerRight || segmentRecord.name);
}

function renderSections() {
  const host = document.getElementById('surveySections');
  const activeSections = (surveyConfig.sections || []).filter(section => section.active !== false);
  host.innerHTML = activeSections.map((section, sectionIndex) => {
    const questions = (section.questions || []).filter(question => question.active !== false);
    if (!questions.length) return '';
    return `<section class="survey-section" data-section="${U.escapeAttr(section.id)}">
      <div class="section-heading"><span>${sectionIndex + 1}</span><div><h2>${U.escapeHtml(section.title)}</h2><p>${U.escapeHtml(section.description || '')}</p></div></div>
      <div class="card form-card mb-4"><div class="card-body p-4"><div class="row g-4">
        ${questions.map(renderQuestion).join('')}
      </div></div></div>
    </section>`;
  }).join('');
  bindDynamicEvents();
}

function renderQuestion(question) {
  const id = U.escapeAttr(question.id);
  const required = question.required ? ' required' : '';
  const requiredMark = question.required ? ' <span class="required">*</span>' : '';
  const help = question.help ? `<div class="form-text">${U.escapeHtml(question.help)}</div>` : '';
  const invalid = `<div class="invalid-feedback">Completá este campo.</div>`;
  const width = question.type === 'long_text' || question.type === 'multi_select' || question.type === 'consent' ? 'col-12' : 'col-md-6';
  let control = '';

  if (['short_text','email','phone','number'].includes(question.type)) {
    const inputType = question.type === 'short_text' ? 'text' : question.type === 'phone' ? 'tel' : question.type;
    control = `<input class="form-control" type="${inputType}" id="q_${id}" name="${id}" placeholder="${U.escapeAttr(question.placeholder || '')}"${required}>${invalid}`;
  } else if (question.type === 'long_text') {
    control = `<textarea class="form-control" id="q_${id}" name="${id}" rows="4" placeholder="${U.escapeAttr(question.placeholder || '')}"${required}></textarea>${invalid}`;
  } else if (question.type === 'single_select') {
    control = `<select class="form-select" id="q_${id}" name="${id}"${required}>
      <option value="">${U.escapeHtml(question.firstOption || 'Seleccionar…')}</option>
      ${(question.options || []).filter(option => option.active !== false).map(option => `<option value="${U.escapeAttr(option.id)}">${U.escapeHtml(option.label)}</option>`).join('')}
    </select>${invalid}`;
  } else if (question.type === 'multi_select') {
    control = `<div class="option-grid" data-multi-question="${id}">${(question.options || []).filter(option => option.active !== false).map(option => `
      <label class="option-tile"><input class="form-check-input" type="checkbox" name="${id}" value="${U.escapeAttr(option.id)}"><span>${U.escapeHtml(option.label)}${option.help ? `<small>${U.escapeHtml(option.help)}</small>` : ''}</span></label>`).join('')}</div>
      <div class="field-error d-none" data-error-for="${id}">${U.escapeHtml(question.required ? 'Seleccioná al menos una opción.' : `Podés seleccionar hasta ${question.maxSelections || 'varias'} opciones.`)}</div>
      ${question.allowOther ? `<div class="mt-3"><label class="form-label small">${U.escapeHtml(question.otherLabel || 'Otro')}</label><input class="form-control" name="${id}__other" placeholder="${U.escapeAttr(question.otherPlaceholder || 'Especificá')}"></div>` : ''}`;
  } else if (question.type === 'scale') {
    const min = Number(question.scaleMin || 1), max = Number(question.scaleMax || 5);
    control = `<div class="scale-row">${Array.from({length: max - min + 1}, (_, index) => min + index).map(value => `
      <input type="radio" class="btn-check" name="${id}" id="q_${id}_${value}" value="${value}"${required && value === min ? ' required' : ''}>
      <label class="btn btn-outline-secondary" for="q_${id}_${value}">${value}</label>`).join('')}</div>
      <div class="scale-help"><span>${U.escapeHtml(question.minLabel || '')}</span><span>${U.escapeHtml(question.maxLabel || '')}</span></div>
      <div class="field-error d-none" data-error-for="${id}">Seleccioná un valor.</div>`;
  } else if (question.type === 'consent') {
    control = `<div class="form-check"><input class="form-check-input" type="checkbox" id="q_${id}" name="${id}"${required}><label class="form-check-label" for="q_${id}">${U.escapeHtml(question.label)}</label>${invalid}</div>`;
    return `<div class="${width}" data-question-id="${id}">${control}${help}</div>`;
  }

  return `<div class="${width}" data-question-id="${id}"><label class="form-label" for="q_${id}">${U.escapeHtml(question.label)}${requiredMark}</label>${control}${help}</div>`;
}

function bindDynamicEvents() {
  U.allQuestions(surveyConfig, true).filter(question => question.type === 'multi_select').forEach(question => {
    document.querySelectorAll(`input[name="${cssEscape(question.id)}"]`).forEach(input => input.addEventListener('change', () => {
      const checked = [...document.querySelectorAll(`input[name="${cssEscape(question.id)}"]:checked`)];
      if (question.maxSelections && checked.length > Number(question.maxSelections)) {
        input.checked = false;
        showToast(`Podés seleccionar hasta ${question.maxSelections} opciones.`, 'warning');
      }
      document.querySelector(`[data-error-for="${cssEscape(question.id)}"]`)?.classList.add('d-none');
    }));
  });
}

function collectAnswers(form) {
  const formData = new FormData(form);
  const answers = {};
  U.allQuestions(surveyConfig, true).forEach(question => {
    if (question.type === 'multi_select') {
      answers[question.id] = formData.getAll(question.id);
      if (question.allowOther) answers[`${question.id}__other`] = String(formData.get(`${question.id}__other`) || '').trim();
    } else if (question.type === 'consent') {
      answers[question.id] = formData.get(question.id) === 'on';
    } else if (question.type === 'scale' || question.type === 'number') {
      const raw = formData.get(question.id);
      answers[question.id] = raw === null || raw === '' ? null : Number(raw);
    } else {
      answers[question.id] = String(formData.get(question.id) || '').trim();
    }
  });
  return answers;
}

function validateCustom(form) {
  form.classList.add('was-validated');
  let valid = form.checkValidity();
  U.allQuestions(surveyConfig, true).forEach(question => {
    if (question.type === 'multi_select') {
      const count = document.querySelectorAll(`input[name="${cssEscape(question.id)}"]:checked`).length;
      const okay = (!question.required || count > 0) && (!question.maxSelections || count <= Number(question.maxSelections));
      document.querySelector(`[data-error-for="${cssEscape(question.id)}"]`)?.classList.toggle('d-none', okay);
      if (!okay) valid = false;
    }
    if (question.type === 'scale' && question.required) {
      const okay = !!form.querySelector(`input[name="${cssEscape(question.id)}"]:checked`);
      document.querySelector(`[data-error-for="${cssEscape(question.id)}"]`)?.classList.toggle('d-none', okay);
      if (!okay) valid = false;
    }
  });
  return valid;
}

function extractRole(answers, role) {
  const question = U.allQuestions(surveyConfig, true).find(item => item.dataRole === role);
  return question ? answers[question.id] : null;
}

async function handleSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  if (!validateCustom(form)) {
    form.querySelector(':invalid')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    showToast('Revisá los campos obligatorios.', 'warning');
    return;
  }
  setSubmitting(true);
  try {
    const answers = collectAnswers(form);
    const payload = {
      segment_slug: segmentRecord.segment_slug,
      answers,
      respondent_name: extractRole(answers, 'contact_name') || extractRole(answers, 'primary_name') || null,
      respondent_email: extractRole(answers, 'contact_email') || null,
      respondent_phone: extractRole(answers, 'contact_phone') || null,
      contact_ok: Boolean(extractRole(answers, 'contact_consent')),
      metadata: { page_url: location.href, user_agent: navigator.userAgent, config_version: surveyConfig.version || 2 }
    };
    const { error } = await supabaseClient.from('market_survey_responses').insert(payload);
    if (error) throw error;
    form.reset();
    form.classList.remove('was-validated');
    document.querySelectorAll('.field-error').forEach(element => element.classList.add('d-none'));
    showToast(surveyConfig.page?.successMessage || 'Respuesta registrada.', 'success');
    setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 100);
  } catch (error) {
    console.error(error);
    showToast(`No se pudo guardar la respuesta: ${error.message}`, 'danger');
  } finally {
    setSubmitting(false);
  }
}

function showState(id) {
  ['loadingSection','directorySection','notFoundSection','surveyView'].forEach(sectionId => document.getElementById(sectionId)?.classList.add('d-none'));
  document.getElementById(id)?.classList.remove('d-none');
}
function setSubmitting(on) {
  const button = document.getElementById('submitBtn');
  button.disabled = on;
  button.querySelector('.spinner-border').classList.toggle('d-none', !on);
  document.getElementById('submitBtnText').classList.toggle('d-none', on);
}
function setText(id, value) { const element = document.getElementById(id); if (element) element.textContent = value || ''; }
function cssEscape(value) { return window.CSS?.escape ? CSS.escape(String(value)) : String(value).replace(/[^a-zA-Z0-9_-]/g, '\\$&'); }
function showToast(message, type = 'default') {
  const toast = document.getElementById('appToast');
  document.getElementById('toastBody').textContent = message;
  toast.classList.remove('bg-danger','bg-success','bg-warning','text-dark');
  if (type === 'danger') toast.classList.add('bg-danger');
  if (type === 'success') toast.classList.add('bg-success');
  if (type === 'warning') toast.classList.add('bg-warning','text-dark');
  bootstrap.Toast.getOrCreateInstance(toast, { delay: 5000 }).show();
}

document.addEventListener('DOMContentLoaded', init);
