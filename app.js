let supabaseClient = null;
let segmentSlug = 'agencias-viajes';
let surveyConfig = null;
const U = window.SegmentConfigUtils;

function isConfigured() {
  const cfg = window.APP_CONFIG || {};
  return /^https:\/\/.+\.supabase\.co$/.test(cfg.supabaseUrl || '') && String(cfg.supabaseAnonKey || '').length > 20;
}
function initSupabase() {
  if (!isConfigured() || !window.supabase) return null;
  return window.supabase.createClient(window.APP_CONFIG.supabaseUrl, window.APP_CONFIG.supabaseAnonKey);
}
async function init() {
  segmentSlug = new URLSearchParams(location.search).get('segmento') || 'agencias-viajes';
  const base = window.DEFAULT_SEGMENT_CONFIGS?.[segmentSlug];
  if (!base) {
    document.getElementById('surveyForm').classList.add('d-none');
    const alert = document.getElementById('invalidSegment');
    alert.classList.remove('d-none');
    alert.innerHTML = `<strong>Segmento no disponible.</strong> El enlace recibido no corresponde a un cuestionario activo.`;
    return;
  }
  surveyConfig = U.clone(base);
  supabaseClient = initSupabase();
  if (!supabaseClient) document.getElementById('configAlert').classList.remove('d-none');
  if (supabaseClient) await loadRemoteConfig();
  applyContent();
  bindEvents();
}
async function loadRemoteConfig() {
  try {
    const { data, error } = await supabaseClient.from('market_survey_configs').select('content').eq('segment_slug', segmentSlug).maybeSingle();
    if (error) throw error;
    if (data?.content && Object.keys(data.content).length) surveyConfig = U.mergeDeep(surveyConfig, data.content);
  } catch (error) {
    console.warn('No se pudo cargar configuración remota:', error.message);
    document.getElementById('configAlert').classList.remove('d-none');
  }
}
function applyContent() {
  const p = surveyConfig.page;
  document.title = p.documentTitle;
  setAttr('metaDescription', 'content', p.metaDescription);
  setText('navBrand', p.appName); setText('navAdminLink', p.navAdminLabel);
  setText('heroEyebrow', p.eyebrow); setText('heroTitle', p.heroTitle); setText('heroLead', p.heroLead);
  document.getElementById('heroBadges').innerHTML = (p.badges || []).map(label => `<span class="badge badge-soft">${escapeHtml(label)}</span>`).join('');
  setText('briefTitle', p.briefTitle); setText('briefText', p.briefText); setText('briefFootnote', p.briefFootnote);
  setText('footerLeft', p.footerLeft); setText('footerRight', p.footerRight);
  setText('submitTitle', p.submitTitle); setText('submitHelp', p.submitHelp); setText('submitBtnText', p.submitButton);

  (surveyConfig.sections || []).forEach(section => {
    const el = document.querySelector(`[data-section-id="${cssEscape(section.id)}"]`);
    if (!el) return;
    el.querySelector('span').textContent = section.number;
    el.querySelector('h2').textContent = section.title;
    el.querySelector('p').textContent = section.description;
  });

  Object.entries(surveyConfig.fields || {}).forEach(([key, field]) => {
    document.querySelectorAll(`[data-label-for="${cssEscape(key)}"]`).forEach(label => {
      label.innerHTML = `${escapeHtml(field.label || key)}${isRequired(key) ? ' <span class="required">*</span>' : ''}`;
    });
    document.querySelectorAll(`[name="${cssEscape(key)}"]`).forEach(input => {
      if (field.placeholder && !['SELECT'].includes(input.tagName)) input.placeholder = field.placeholder;
    });
  });

  ['province','business_type','team_size','years_active','sales_channel','decision_role','monthly_inquiries','willingness_to_pay','budget_range','buying_timeline'].forEach(populateSelect);
  renderOptions('problemOptions','top_problems','top_problems');
  renderOptions('jtbdOptions','jobs_to_be_done','jobs_to_be_done');
  renderOptions('serviceOptions','desired_services','desired_services');
  renderScale('urgencyScale','urgency'); renderScale('impactScale','impact');

  const f = surveyConfig.fields;
  setText('topProblemsLabel', f.top_problems.label + ' *'); setText('topProblemsHelp', f.top_problems.helpText); setText('problemError', f.top_problems.errorText);
  setText('otherProblemLabel', f.top_problems.otherLabel); setAttrForName('top_problem_other','placeholder',f.top_problems.otherPlaceholder);
  setText('jtbdLabel', f.jobs_to_be_done.label);
  setText('urgencyLabel', f.urgency.label + ' *'); setText('urgencyLeft',f.urgency.leftHelp); setText('urgencyRight',f.urgency.rightHelp);
  setText('impactLabel', f.impact.label + ' *'); setText('impactLeft',f.impact.leftHelp); setText('impactRight',f.impact.rightHelp);
  setText('desiredServicesLabel', f.desired_services.label); setText('desiredServicesHelp', f.desired_services.helpText);
  setText('otherServiceLabel', f.desired_services.otherLabel); setAttrForName('desired_service_other','placeholder',f.desired_services.otherPlaceholder);
  setText('contactOkLabel', f.contact_ok.label);
  toggleOtherFields();
}
function isRequired(key) { return ['business_name','business_type','decision_role','hair_on_fire','willingness_to_pay'].includes(key); }
function populateSelect(fieldKey) {
  const select = document.querySelector(`[name="${cssEscape(fieldKey)}"]`);
  const field = surveyConfig.fields[fieldKey];
  if (!select || !field) return;
  select.innerHTML = `<option value="">${escapeHtml(field.firstOption || 'Seleccionar...')}</option>` + U.getOptions(surveyConfig,fieldKey,true).map(o => `<option value="${escapeAttr(o.id)}">${escapeHtml(o.label)}</option>`).join('');
}
function renderOptions(containerId, name, fieldKey) {
  const container = document.getElementById(containerId);
  const options = U.getOptions(surveyConfig, fieldKey, true);
  container.innerHTML = options.map((o,index) => `<label class="option-tile"><input class="form-check-input" type="checkbox" name="${name}" value="${escapeAttr(o.id)}"><span>${escapeHtml(o.label)}${o.help ? `<small>${escapeHtml(o.help)}</small>` : ''}</span></label>`).join('');
  const max = Number(surveyConfig.fields[fieldKey]?.max || 0);
  container.querySelectorAll('input').forEach(input => input.addEventListener('change', () => { enforceMax(name,max); toggleOtherFields(); }));
}
function renderScale(containerId,name) {
  const container = document.getElementById(containerId);
  container.innerHTML = [1,2,3,4,5].map(n => `<input type="radio" class="btn-check" name="${name}" id="${name}${n}" value="${n}" ${n===1?'required':''}><label class="btn btn-outline-secondary" for="${name}${n}">${n}</label>`).join('');
}
function enforceMax(name,max) {
  if (!max) return;
  const checked = [...document.querySelectorAll(`input[name="${cssEscape(name)}"]:checked`)];
  if (checked.length > max) { checked.at(-1).checked = false; showToast(`Podés seleccionar hasta ${max} opciones.`,'warning'); }
}
function toggleOtherFields() {
  document.getElementById('otherProblemWrap').classList.toggle('d-none', !document.querySelector('input[name="top_problems"][value="otro"]:checked'));
  document.getElementById('otherServiceWrap').classList.toggle('d-none', !document.querySelector('input[name="desired_services"][value="otro"]:checked'));
}
function bindEvents() {
  document.getElementById('surveyForm').addEventListener('submit', handleSubmit);
}
function values(name) { return [...document.querySelectorAll(`input[name="${cssEscape(name)}"]:checked`)].map(i => i.value); }
function text(data,key) { return String(data.get(key) || '').trim(); }
function buildPayload(form) {
  const data = new FormData(form);
  return {
    segment_slug: segmentSlug,
    business_name: text(data,'business_name'), province: text(data,'province'), city: text(data,'city'),
    business_type: text(data,'business_type'), team_size: text(data,'team_size'), years_active: text(data,'years_active'), sales_channel: text(data,'sales_channel'),
    decision_role: text(data,'decision_role'), role_title: text(data,'role_title'), monthly_inquiries: text(data,'monthly_inquiries'),
    top_problems: values('top_problems'), top_problem_other: text(data,'top_problem_other'),
    hair_on_fire: text(data,'hair_on_fire'), current_workaround: text(data,'current_workaround'), estimated_loss: text(data,'estimated_loss'), success_metric: text(data,'success_metric'),
    jobs_to_be_done: values('jobs_to_be_done'), urgency: Number(text(data,'urgency')), impact: Number(text(data,'impact')),
    willingness_to_pay: text(data,'willingness_to_pay'), budget_range: text(data,'budget_range'), buying_timeline: text(data,'buying_timeline'),
    desired_services: values('desired_services'), desired_service_other: text(data,'desired_service_other'), evidence_notes: text(data,'evidence_notes'),
    respondent_name: text(data,'respondent_name'), email: text(data,'email'), phone: text(data,'phone'), contact_ok: data.get('contact_ok') === 'on',
    metadata: { page_url: location.href, user_agent: navigator.userAgent, config_version: surveyConfig.version }
  };
}
function validateCustom(form) {
  form.classList.add('was-validated');
  const problems = values('top_problems');
  const maxProblems = Number(surveyConfig.fields.top_problems.max || 5);
  const problemOk = problems.length >= 1 && problems.length <= maxProblems;
  document.getElementById('problemError').classList.toggle('d-none',problemOk);
  const urgencyOk = !!form.querySelector('input[name="urgency"]:checked');
  const impactOk = !!form.querySelector('input[name="impact"]:checked');
  if (!urgencyOk || !impactOk) showToast('Completá las escalas de urgencia e impacto.','warning');
  return form.checkValidity() && problemOk && urgencyOk && impactOk;
}
async function handleSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  if (!validateCustom(form)) { form.querySelector(':invalid')?.scrollIntoView({behavior:'smooth',block:'center'}); return; }
  if (!supabaseClient) { showToast('Supabase no está disponible. Revisá config.js y ejecutá el esquema SQL.','danger'); return; }
  setSubmitting(true);
  try {
    const { error } = await supabaseClient.from('market_research_responses').insert(buildPayload(form));
    if (error) throw error;
    form.reset(); form.classList.remove('was-validated');
    document.getElementById('problemError').classList.add('d-none'); toggleOtherFields();
    showToast(surveyConfig.page.successMessage,'success'); window.scrollTo({top:0,behavior:'smooth'});
  } catch (error) { console.error(error); showToast(`No se pudo guardar: ${error.message}`,'danger'); }
  finally { setSubmitting(false); }
}
function setSubmitting(on) {
  const btn = document.getElementById('submitBtn'); btn.disabled = on;
  btn.querySelector('.spinner-border').classList.toggle('d-none',!on);
  document.getElementById('submitBtnText').classList.toggle('d-none',on);
}
function setText(id,value){ const el=document.getElementById(id); if(el) el.textContent=value||''; }
function setAttr(id,attr,value){ const el=document.getElementById(id); if(el) el.setAttribute(attr,value||''); }
function setAttrForName(name,attr,value){ document.querySelectorAll(`[name="${cssEscape(name)}"]`).forEach(el=>el.setAttribute(attr,value||'')); }
function showToast(message,type='default'){
  const toastEl=document.getElementById('appToast'); document.getElementById('toastBody').textContent=message;
  toastEl.classList.remove('bg-danger','bg-success','bg-warning','text-dark');
  if(type==='danger') toastEl.classList.add('bg-danger'); if(type==='success') toastEl.classList.add('bg-success'); if(type==='warning') toastEl.classList.add('bg-warning','text-dark');
  bootstrap.Toast.getOrCreateInstance(toastEl,{delay:5000}).show();
}
function escapeHtml(v){ return String(v??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }
function escapeAttr(v){ return escapeHtml(v).replace(/'/g,'&#39;'); }
function cssEscape(v){ return window.CSS?.escape ? CSS.escape(String(v)) : String(v).replace(/[^a-zA-Z0-9_-]/g,'\\$&'); }

document.addEventListener('DOMContentLoaded',init);
