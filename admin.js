const U = window.SegmentConfigUtils;
let supabaseClient = null;
let allRows = [];
let filteredRows = [];
let selectedIds = new Set();
let activeSegmentSlug = 'agencias-viajes';
let surveyConfig = null;
let charts = {};
let pendingDeleteIds = [];

const SIMPLE_EDITOR_FIELDS = [
  ['page.appName','Nombre de la app'],['page.eyebrow','Eyebrow'],['page.heroTitle','Título principal','textarea'],['page.heroLead','Bajada principal','textarea'],
  ['page.briefTitle','Título del recuadro'],['page.briefText','Texto del recuadro','textarea'],['page.briefFootnote','Nota del recuadro','textarea'],
  ['page.submitTitle','Título de envío'],['page.submitHelp','Ayuda de envío','textarea'],['page.submitButton','Texto del botón'],['page.successMessage','Mensaje de éxito','textarea'],
  ['fields.business_name.label','Pregunta: nombre de la actividad'],['fields.business_name.placeholder','Placeholder: nombre'],
  ['fields.hair_on_fire.label','Pregunta: problema crítico','textarea'],['fields.hair_on_fire.placeholder','Placeholder: problema crítico','textarea'],
  ['fields.current_workaround.label','Pregunta: solución actual','textarea'],['fields.estimated_loss.label','Pregunta: costo actual','textarea'],['fields.success_metric.label','Pregunta: resultado esperado','textarea'],
  ['fields.top_problems.label','Pregunta: problemas prioritarios','textarea'],['fields.top_problems.helpText','Ayuda: problemas'],
  ['fields.jobs_to_be_done.label','Pregunta: resultado funcional','textarea'],['fields.desired_services.label','Pregunta: tipos de apoyo','textarea'],
  ['fields.evidence_notes.label','Pregunta: contexto adicional','textarea']
];
const OPTION_GROUPS = [
  ['business_type','Tipo de operación'],['team_size','Tamaño del equipo'],['years_active','Antigüedad'],['sales_channel','Canal principal'],['decision_role','Rol de decisión'],['monthly_inquiries','Consultas mensuales'],
  ['top_problems','Problemas prioritarios'],['jobs_to_be_done','Resultados buscados'],['willingness_to_pay','Disposición a invertir'],['budget_range','Rango de inversión'],['buying_timeline','Plazo'],['desired_services','Tipos de apoyo']
];

function isConfigured(){ const c=window.APP_CONFIG||{}; return /^https:\/\/.+\.supabase\.co$/.test(c.supabaseUrl||'') && String(c.supabaseAnonKey||'').length>20; }
function initSupabase(){ return isConfigured() && window.supabase ? window.supabase.createClient(window.APP_CONFIG.supabaseUrl,window.APP_CONFIG.supabaseAnonKey) : null; }
async function init(){
  supabaseClient=initSupabase(); hydrateSegmentSelector(); bindEvents();
  if(!supabaseClient){ document.getElementById('loginConfigAlert').classList.remove('d-none'); return; }
  const {data}=await supabaseClient.auth.getSession();
  if(data?.session) await showDashboard(data.session.user.email); else showLogin();
}
function hydrateSegmentSelector(){
  const select=document.getElementById('activeSegment');
  select.innerHTML=(window.SEGMENT_REGISTRY||[]).filter(s=>s.enabled!==false).map(s=>`<option value="${escapeAttr(s.slug)}">${escapeHtml(s.name)}</option>`).join('');
  activeSegmentSlug=select.value||'agencias-viajes'; updatePublicLink();
}
function updatePublicLink(){
  const base=new URL('index.html',location.href); base.searchParams.set('segmento',activeSegmentSlug);
  document.getElementById('publicLink').value=base.href;
}
function bindEvents(){
  document.getElementById('loginForm').addEventListener('submit',handleLogin); document.getElementById('logoutBtn').addEventListener('click',logout);
  document.getElementById('refreshBtn').addEventListener('click',loadRows); document.getElementById('exportBtn').addEventListener('click',exportCsv); document.getElementById('pdfBtn').addEventListener('click',exportPdf);
  document.getElementById('activeSegment').addEventListener('change',async e=>{activeSegmentSlug=e.target.value; selectedIds.clear(); updatePublicLink(); await loadConfig(); applyFilters();});
  document.getElementById('copyLinkBtn').addEventListener('click',copyPublicLink); document.getElementById('openLinkBtn').addEventListener('click',()=>window.open(document.getElementById('publicLink').value,'_blank'));
  ['filterBusinessType','filterProvince','filterProblem'].forEach(id=>document.getElementById(id).addEventListener('change',applyFilters)); document.getElementById('filterSearch').addEventListener('input',applyFilters);
  document.getElementById('saveConfigBtn').addEventListener('click',saveConfig); document.getElementById('reloadConfigBtn').addEventListener('click',loadConfig); document.getElementById('resetConfigBtn').addEventListener('click',resetConfig);
  document.getElementById('deleteSelectedBtn').addEventListener('click',()=>openDelete([...selectedIds])); document.getElementById('deleteFilteredBtn').addEventListener('click',()=>openDelete(filteredRows.map(r=>r.id)));
  document.getElementById('selectAllResponses').addEventListener('change',e=>{ filteredRows.forEach(r=>e.target.checked?selectedIds.add(r.id):selectedIds.delete(r.id)); renderTable(); });
  document.getElementById('deleteConfirmationInput').addEventListener('input',syncDeleteButton); document.getElementById('confirmDeleteBtn').addEventListener('click',confirmDelete);
}
async function handleLogin(e){
  e.preventDefault(); const form=new FormData(e.currentTarget); const btn=document.getElementById('loginBtn'); btn.disabled=true;
  const {data,error}=await supabaseClient.auth.signInWithPassword({email:String(form.get('email')||'').trim(),password:String(form.get('password')||'')}); btn.disabled=false;
  if(error){showToast(error.message,'danger');return;} await showDashboard(data.user.email);
}
function showLogin(){document.getElementById('loginSection').classList.remove('d-none');document.getElementById('dashboardSection').classList.add('d-none');}
async function showDashboard(email){
  document.getElementById('loginSection').classList.add('d-none'); document.getElementById('dashboardSection').classList.remove('d-none');
  ['refreshBtn','pdfBtn','exportBtn','logoutBtn','copyLinkBtn'].forEach(id=>document.getElementById(id).classList.remove('d-none')); document.getElementById('userEmail').textContent=email||'';
  await loadConfig(); await loadRows();
}
async function logout(){await supabaseClient.auth.signOut(); location.reload();}
async function loadConfig(){
  const base=window.DEFAULT_SEGMENT_CONFIGS?.[activeSegmentSlug]; if(!base){showToast('No existe configuración base para el segmento.','danger');return;}
  surveyConfig=U.clone(base);
  try { const {data,error}=await supabaseClient.from('market_survey_configs').select('content').eq('segment_slug',activeSegmentSlug).maybeSingle(); if(error) throw error; if(data?.content&&Object.keys(data.content).length) surveyConfig=U.mergeDeep(surveyConfig,data.content); }
  catch(error){ showToast(`Configuración local activa: ${error.message}`,'warning'); }
  applyAdminContent(); renderEditor(); hydrateFilters(); renderDashboard();
}
function applyAdminContent(){
  const a=surveyConfig.admin||{}; document.title=a.title||'Panel admin'; setText('adminBrand',surveyConfig.page.appName); setText('adminSubtitle',a.subtitle); setText('loginEyebrow',a.loginEyebrow); setText('loginTitle',a.loginTitle); setText('loginText',a.loginText); setText('loginHelp',a.loginHelp);
}
async function loadRows(){
  try{ const {data,error}=await supabaseClient.from('market_research_responses').select('*').order('created_at',{ascending:false}); if(error) throw error; allRows=data||[]; selectedIds.clear(); hydrateFilters(); applyFilters(); }
  catch(error){showToast(`No se pudieron cargar respuestas: ${error.message}`,'danger');}
}
function hydrateFilters(){
  if(!surveyConfig)return;
  fillSelect('filterBusinessType',unique(allRows.filter(r=>r.segment_slug===activeSegmentSlug).map(r=>r.business_type).filter(Boolean)).map(v=>[v,U.optionLabel(surveyConfig,'business_type',v)]),'Todos');
  fillSelect('filterProvince',unique(allRows.filter(r=>r.segment_slug===activeSegmentSlug).map(r=>r.province).filter(Boolean)).map(v=>[v,v]),'Todas');
  fillSelect('filterProblem',U.getOptions(surveyConfig,'top_problems',true).map(o=>[o.id,o.label]),'Todos');
}
function fillSelect(id,entries,first){ const el=document.getElementById(id); const current=el.value; el.innerHTML=`<option value="">${escapeHtml(first)}</option>`+entries.map(([v,l])=>`<option value="${escapeAttr(v)}">${escapeHtml(l)}</option>`).join(''); if([...el.options].some(o=>o.value===current))el.value=current; }
function applyFilters(){
  if(!surveyConfig)return;
  const type=document.getElementById('filterBusinessType').value, province=document.getElementById('filterProvince').value, problem=document.getElementById('filterProblem').value, search=normalize(document.getElementById('filterSearch').value);
  filteredRows=allRows.filter(r=>{
    if(r.segment_slug!==activeSegmentSlug)return false;
    if(type&&r.business_type!==type)return false; if(province&&r.province!==province)return false; if(problem&&!(r.top_problems||[]).includes(problem))return false;
    const hay=[r.business_name,r.city,r.hair_on_fire,r.current_workaround,r.estimated_loss,r.success_metric,r.evidence_notes,(r.top_problems||[]).map(v=>U.optionLabel(surveyConfig,'top_problems',v)).join(' '),(r.desired_services||[]).map(v=>U.optionLabel(surveyConfig,'desired_services',v)).join(' ')].join(' ');
    return !search||normalize(hay).includes(search);
  });
  [...selectedIds].forEach(id=>{if(!filteredRows.some(r=>r.id===id))selectedIds.delete(id);}); renderDashboard();
}
function renderDashboard(){
  if(!surveyConfig)return;
  document.getElementById('emptyState').classList.toggle('d-none',filteredRows.length>0); document.getElementById('dashboardContent').classList.toggle('d-none',filteredRows.length===0);
  renderMetrics(); renderCharts(); renderOpportunities(); renderKeywords(); renderVerbatims(); renderTable();
}
function renderMetrics(){
  setText('metricTotal',filteredRows.length); setText('metricBusinesses',unique(filteredRows.map(r=>normalize(r.business_name)).filter(Boolean)).length);
  setText('metricUrgency',avg(filteredRows.map(r=>Number(r.urgency)).filter(Boolean)).toFixed(1));
  const positive=filteredRows.filter(isPositivePayIntent).length; setText('metricPayIntent',filteredRows.length?`${Math.round(positive/filteredRows.length*100)}%`:'0%');
}
function countArray(rows,key){const map=new Map();rows.forEach(r=>(r[key]||[]).forEach(v=>map.set(v,(map.get(v)||0)+1)));return map;}
function countSingle(rows,key){const map=new Map();rows.forEach(r=>{const v=r[key];if(v)map.set(v,(map.get(v)||0)+1)});return map;}
function topEntries(map,n=8){return [...map.entries()].sort((a,b)=>b[1]-a[1]).slice(0,n);}
function renderCharts(){
  const probs=topEntries(countArray(filteredRows,'top_problems')); barChart('problemsChart',probs.map(x=>U.optionLabel(surveyConfig,'top_problems',x[0])),probs.map(x=>x[1]),'Respuestas');
  const serv=topEntries(countArray(filteredRows,'desired_services')); barChart('servicesChart',serv.map(x=>U.optionLabel(surveyConfig,'desired_services',x[0])),serv.map(x=>x[1]),'Respuestas');
  const pay=topEntries(countSingle(filteredRows,'willingness_to_pay'),20); doughnutChart('payChart',pay.map(x=>U.optionLabel(surveyConfig,'willingness_to_pay',x[0])),pay.map(x=>x[1]));
  scatterChart('matrixChart',filteredRows.map(r=>({x:Number(r.urgency)||0,y:Number(r.impact)||0,label:r.business_name||'Respuesta'})).filter(p=>p.x&&p.y));
}
function baseChart(id,type,data,options){charts[id]?.destroy(); const ctx=document.getElementById(id); if(!ctx)return; charts[id]=new Chart(ctx,{type,data,options});}
function barChart(id,labels,values,label){baseChart(id,'bar',{labels,datasets:[{label,data:values}]},{indexAxis:'y',responsive:true,plugins:{legend:{display:false}},scales:{x:{beginAtZero:true,ticks:{precision:0}}}});}
function doughnutChart(id,labels,values){baseChart(id,'doughnut',{labels,datasets:[{data:values}]},{responsive:true,plugins:{legend:{position:'bottom'}}});}
function scatterChart(id,points){baseChart(id,'scatter',{datasets:[{label:'Respuestas',data:points}]},{responsive:true,plugins:{tooltip:{callbacks:{label:c=>`${c.raw.label}: urgencia ${c.raw.x}, impacto ${c.raw.y}`}}},scales:{x:{min:0.5,max:5.5,title:{display:true,text:'Urgencia'},ticks:{stepSize:1}},y:{min:0.5,max:5.5,title:{display:true,text:'Impacto'},ticks:{stepSize:1}}}});}
function renderOpportunities(){
  const map=new Map(); filteredRows.forEach(r=>(r.top_problems||[]).forEach(problem=>{const item=map.get(problem)||{problem,count:0,urgency:0,impact:0,pay:0}; item.count++;item.urgency+=Number(r.urgency)||0;item.impact+=Number(r.impact)||0;item.pay+=isPositivePayIntent(r)?1:0;map.set(problem,item);}));
  const items=[...map.values()].map(i=>{const score=i.count*((i.urgency+i.impact)/(i.count*10))*((i.pay/i.count)+0.5);return{...i,score};}).sort((a,b)=>b.score-a.score).slice(0,8);
  document.getElementById('opportunitiesList').innerHTML=items.length?items.map((i,idx)=>`<div class="opportunity-item"><div class="opportunity-rank">${idx+1}</div><div><strong>${escapeHtml(U.optionLabel(surveyConfig,'top_problems',i.problem))}</strong><div class="small text-secondary">${i.count} menciones · urgencia ${ (i.urgency/i.count).toFixed(1) } · impacto ${ (i.impact/i.count).toFixed(1) } · inversión ${Math.round(i.pay/i.count*100)}%</div></div><div class="opportunity-score">${i.score.toFixed(1)}</div></div>`).join(''):'<p class="text-secondary mb-0">Sin datos suficientes.</p>';
}
function renderKeywords(){const text=filteredRows.map(r=>[r.hair_on_fire,r.current_workaround,r.estimated_loss,r.success_metric,r.evidence_notes].join(' ')).join(' ');const words=wordFrequency(text).slice(0,24);document.getElementById('keywordsList').innerHTML=words.length?words.map(([w,n])=>`<span>${escapeHtml(w)} <small>${n}</small></span>`).join(''):'<span class="text-secondary">Sin datos</span>';}
function wordFrequency(text){const stop=new Set('para como este esta esto desde donde cuando porque pero una uno unos unas que del las los con por sin sus muy más mas hoy hay ser son fue algo cada cual quien qué cómo tu vos agencia agencias viaje viajes problema solucion solución'.split(' '));const map=new Map();normalize(text).replace(/[^a-z0-9ñáéíóúü\s]/g,' ').split(/\s+/).filter(w=>w.length>3&&!stop.has(w)).forEach(w=>map.set(w,(map.get(w)||0)+1));return [...map.entries()].sort((a,b)=>b[1]-a[1]);}
function renderVerbatims(){const items=filteredRows.filter(r=>r.hair_on_fire).slice(0,6);document.getElementById('verbatimList').innerHTML=items.length?items.map(r=>`<blockquote>“${escapeHtml(r.hair_on_fire)}”<br><span class="small text-secondary">${escapeHtml(r.business_name||'')} · U${r.urgency}/I${r.impact}</span></blockquote>`).join(''):'<p class="text-secondary mb-0">Sin respuestas abiertas.</p>';}
function renderTable(){
  setText('visibleCount',`${filteredRows.length} respuestas visibles`); const body=document.getElementById('responsesTable');
  body.innerHTML=filteredRows.map(r=>`<tr><td><input class="form-check-input row-check" type="checkbox" data-id="${r.id}" ${selectedIds.has(r.id)?'checked':''}></td><td>${formatDate(r.created_at)}</td><td><strong>${escapeHtml(r.business_name||'')}</strong><br><span class="small text-secondary">${escapeHtml([r.city,r.province].filter(Boolean).join(', '))}</span></td><td>${escapeHtml(U.optionLabel(surveyConfig,'business_type',r.business_type))}</td><td>${escapeHtml(U.optionLabels(surveyConfig,'top_problems',r.top_problems).slice(0,2).join(' · '))}${(r.top_problems||[]).length>2?` <span class="badge text-bg-light">+${r.top_problems.length-2}</span>`:''}</td><td>${r.urgency||'-'}</td><td>${r.impact||'-'}</td><td>${escapeHtml(U.optionLabel(surveyConfig,'willingness_to_pay',r.willingness_to_pay))}</td><td class="table-text-cell">${escapeHtml(r.hair_on_fire||'')}</td><td>${renderContact(r)}</td><td><div class="d-flex gap-1"><button class="btn btn-sm btn-outline-secondary view-btn" data-id="${r.id}" title="Ver"><i class="bi bi-eye"></i></button><button class="btn btn-sm btn-outline-danger delete-btn" data-id="${r.id}" title="Eliminar"><i class="bi bi-trash"></i></button></div></td></tr>`).join('');
  body.querySelectorAll('.row-check').forEach(el=>el.addEventListener('change',e=>{const id=Number(e.target.dataset.id);e.target.checked?selectedIds.add(id):selectedIds.delete(id);syncSelection();}));
  body.querySelectorAll('.view-btn').forEach(el=>el.addEventListener('click',()=>showDetail(Number(el.dataset.id)))); body.querySelectorAll('.delete-btn').forEach(el=>el.addEventListener('click',()=>openDelete([Number(el.dataset.id)])));
  syncSelection();
}
function renderContact(r){const parts=[];if(r.respondent_name)parts.push(escapeHtml(r.respondent_name));if(r.email)parts.push(`<a href="mailto:${escapeAttr(r.email)}">${escapeHtml(r.email)}</a>`);if(r.phone)parts.push(`<a href="tel:${escapeAttr(r.phone)}">${escapeHtml(r.phone)}</a>`);return parts.join('<br>')||'<span class="text-secondary">—</span>';}
function showDetail(id){
  const r=allRows.find(x=>x.id===id);if(!r)return;
  const rows=[['Segmento',r.segment_slug],['Agencia / actividad',r.business_name],['Provincia',r.province],['Ciudad',r.city],['Tipo de operación',opt('business_type',r.business_type)],['Equipo',opt('team_size',r.team_size)],['Antigüedad',opt('years_active',r.years_active)],['Canal',opt('sales_channel',r.sales_channel)],['Rol de decisión',opt('decision_role',r.decision_role)],['Cargo',r.role_title],['Consultas mensuales',opt('monthly_inquiries',r.monthly_inquiries)],['Problemas',opts('top_problems',r.top_problems)],['Otro problema',r.top_problem_other],['Problema crítico',r.hair_on_fire],['Cómo lo resuelve hoy',r.current_workaround],['Costo actual',r.estimated_loss],['Resultado esperado',r.success_metric],['Resultados funcionales',opts('jobs_to_be_done',r.jobs_to_be_done)],['Urgencia',r.urgency],['Impacto',r.impact],['Disposición a invertir',opt('willingness_to_pay',r.willingness_to_pay)],['Rango',opt('budget_range',r.budget_range)],['Plazo',opt('buying_timeline',r.buying_timeline)],['Apoyos',opts('desired_services',r.desired_services)],['Otro apoyo',r.desired_service_other],['Contexto adicional',r.evidence_notes],['Nombre',r.respondent_name],['Email',r.email],['Teléfono',r.phone],['Acepta contacto',r.contact_ok?'Sí':'No']];
  document.getElementById('responseDetailBody').innerHTML=`<div class="detail-grid">${rows.filter(x=>x[1]!==null&&x[1]!==undefined&&x[1]!=='').map(([k,v])=>`<div><span>${escapeHtml(k)}</span><strong>${escapeHtml(v)}</strong></div>`).join('')}</div>`;
  bootstrap.Modal.getOrCreateInstance('#responseDetailModal').show();
}
function opt(field,v){return U.optionLabel(surveyConfig,field,v);}function opts(field,v){return U.optionLabels(surveyConfig,field,v).join(' · ');}
function syncSelection(){document.getElementById('deleteSelectedBtn').disabled=selectedIds.size===0;const all=filteredRows.length>0&&filteredRows.every(r=>selectedIds.has(r.id));document.getElementById('selectAllResponses').checked=all;}
function openDelete(ids){pendingDeleteIds=unique(ids.filter(Boolean));if(!pendingDeleteIds.length){showToast('No hay respuestas para eliminar.','warning');return;}document.getElementById('deleteConfirmationTitle').textContent=`Vas a eliminar ${pendingDeleteIds.length} respuesta${pendingDeleteIds.length===1?'':'s'}.`;document.getElementById('deleteConfirmationDetail').textContent='Esta acción no se puede deshacer.';document.getElementById('deleteConfirmationInput').value='';syncDeleteButton();bootstrap.Modal.getOrCreateInstance('#deleteConfirmationModal').show();}
function syncDeleteButton(){document.getElementById('confirmDeleteBtn').disabled=document.getElementById('deleteConfirmationInput').value!=='ELIMINAR DEFINITIVAMENTE';}
async function confirmDelete(){const btn=document.getElementById('confirmDeleteBtn');btn.disabled=true;const {error}=await supabaseClient.from('market_research_responses').delete().in('id',pendingDeleteIds);if(error){showToast(error.message,'danger');return;}bootstrap.Modal.getInstance('#deleteConfirmationModal')?.hide();showToast('Respuestas eliminadas.','success');await loadRows();}
function renderEditor(){
  const root=document.getElementById('contentEditor');
  const basics=SIMPLE_EDITOR_FIELDS.map(([path,label,type='text'])=>editorControl(path,label,type)).join('');
  const sections=(surveyConfig.sections||[]).map((s,i)=>`<div class="editor-section-card"><h4>Sección ${i+1}</h4>${editorControl(`sections.${i}.title`,'Título')}${editorControl(`sections.${i}.description`,'Descripción','textarea')}</div>`).join('');
  const options=OPTION_GROUPS.map(([key,title])=>optionGroup(key,title)).join('');
  root.innerHTML=`<div class="accordion" id="editorAccordion">${accordion('ed-basic','Textos principales',`<div class="row g-3">${basics}</div>`,true)}${accordion('ed-sections','Secciones',sections)}${accordion('ed-options','Opciones de respuesta',options)}</div>`;
}
function accordion(id,title,body,open=false){return `<div class="accordion-item"><h3 class="accordion-header"><button class="accordion-button ${open?'':'collapsed'}" type="button" data-bs-toggle="collapse" data-bs-target="#${id}">${escapeHtml(title)}</button></h3><div id="${id}" class="accordion-collapse collapse ${open?'show':''}" data-bs-parent="#editorAccordion"><div class="accordion-body">${body}</div></div></div>`;}
function editorControl(path,label,type='text'){
  const value=U.getPath(surveyConfig,path,''); const isArea=type==='textarea'; return `<div class="col-md-6"><label class="form-label small fw-semibold">${escapeHtml(label)}</label>${isArea?`<textarea class="form-control editor-value" data-path="${escapeAttr(path)}" rows="3">${escapeHtml(value)}</textarea>`:`<input class="form-control editor-value" data-path="${escapeAttr(path)}" value="${escapeAttr(value)}">`}</div>`;
}
function optionGroup(fieldKey,title){const field=surveyConfig.fields[fieldKey]||{};const options=U.getOptions(surveyConfig,fieldKey);return `<div class="editor-option-group"><div class="d-flex justify-content-between align-items-center mb-2"><h4>${escapeHtml(title)}</h4><button class="btn btn-sm btn-outline-secondary add-option" data-field="${escapeAttr(fieldKey)}" type="button">Agregar opción</button></div><div data-option-list="${escapeAttr(fieldKey)}">${options.map(o=>optionRow(fieldKey,o)).join('')}</div></div>`;}
function optionRow(fieldKey,o){return `<div class="editor-option-row" data-field="${escapeAttr(fieldKey)}" data-id="${escapeAttr(o.id)}"><div><label class="small text-secondary">ID interno</label><input class="form-control form-control-sm" value="${escapeAttr(o.id)}" disabled></div><div><label class="small text-secondary">Texto visible</label><input class="form-control form-control-sm option-label" value="${escapeAttr(o.label)}"></div><div><label class="small text-secondary">Ayuda</label><input class="form-control form-control-sm option-help" value="${escapeAttr(o.help||'')}"></div><div class="form-check form-switch mt-4"><input class="form-check-input option-active" type="checkbox" ${o.active!==false?'checked':''}><label class="form-check-label small">Activa</label></div></div>`;}
function collectEditor(){
  const next=U.clone(surveyConfig); document.querySelectorAll('.editor-value').forEach(el=>U.setPath(next,el.dataset.path,el.value));
  OPTION_GROUPS.forEach(([fieldKey])=>{const rows=[...document.querySelectorAll(`.editor-option-row[data-field="${cssEscape(fieldKey)}"]`)];next.fields[fieldKey].options=rows.map(row=>({id:row.dataset.id,label:row.querySelector('.option-label').value.trim(),help:row.querySelector('.option-help').value.trim(),active:row.querySelector('.option-active').checked}));}); return next;
}
async function saveConfig(){surveyConfig=collectEditor();const {error}=await supabaseClient.from('market_survey_configs').upsert({segment_slug:activeSegmentSlug,content:surveyConfig,updated_at:new Date().toISOString()});if(error){showToast(error.message,'danger');return;}showToast('Contenido guardado.','success');hydrateFilters();renderDashboard();}
async function resetConfig(){if(!confirm('Se restaurará el contenido base del segmento. Las respuestas no se eliminan.'))return;const base=U.clone(window.DEFAULT_SEGMENT_CONFIGS[activeSegmentSlug]);const {error}=await supabaseClient.from('market_survey_configs').upsert({segment_slug:activeSegmentSlug,content:base,updated_at:new Date().toISOString()});if(error){showToast(error.message,'danger');return;}surveyConfig=base;renderEditor();hydrateFilters();renderDashboard();showToast('Contenido base restaurado.','success');}
async function copyPublicLink(){try{await navigator.clipboard.writeText(document.getElementById('publicLink').value);showToast('Enlace copiado.','success');}catch{showToast('No se pudo copiar automáticamente.','warning');}}
function exportCsv(){
  const headers=['created_at','segment_slug','business_name','province','city','business_type','team_size','years_active','sales_channel','decision_role','role_title','monthly_inquiries','top_problems','top_problem_other','hair_on_fire','current_workaround','estimated_loss','success_metric','jobs_to_be_done','urgency','impact','willingness_to_pay','budget_range','buying_timeline','desired_services','desired_service_other','evidence_notes','respondent_name','email','phone','contact_ok'];
  const lines=[headers.join(','),...filteredRows.map(r=>headers.map(h=>csvEscape(exportValue(r,h))).join(','))];downloadBlob(lines.join('\n'),`respuestas_${activeSegmentSlug}_${dateSlug()}.csv`,'text/csv;charset=utf-8;');
}
function exportValue(r,h){if(['top_problems','jobs_to_be_done','desired_services'].includes(h))return opts(h,r[h]);if(['business_type','team_size','years_active','sales_channel','decision_role','monthly_inquiries','willingness_to_pay','budget_range','buying_timeline'].includes(h))return opt(h,r[h]);return r[h]??'';}
function exportPdf(){
  if(!filteredRows.length){showToast('No hay respuestas visibles para exportar.','warning');return;}
  const {jsPDF}=window.jspdf;const doc=new jsPDF({orientation:'landscape',unit:'mm',format:'a4'});doc.setFontSize(18);doc.text('Radar de Mercado Turístico',14,16);doc.setFontSize(11);doc.text(`Segmento: ${surveyConfig.segment.name}`,14,23);doc.text(`Respuestas visibles: ${filteredRows.length} · Generado: ${new Date().toLocaleString('es-AR')}`,14,29);
  const summary=topEntries(countArray(filteredRows,'top_problems'),8).map(([id,count])=>[U.optionLabel(surveyConfig,'top_problems',id),count]);doc.autoTable({startY:35,head:[['Problemas más frecuentes','Menciones']],body:summary,theme:'grid'});
  doc.addPage();doc.setFontSize(15);doc.text('Respuestas individuales',14,16);doc.autoTable({startY:22,head:[['Fecha','Agencia','Tipo','Problema crítico','Urg.','Imp.','Inversión']],body:filteredRows.map(r=>[formatDate(r.created_at),r.business_name,opt('business_type',r.business_type),r.hair_on_fire,r.urgency,r.impact,opt('willingness_to_pay',r.willingness_to_pay)]),styles:{fontSize:7,cellPadding:1.5},columnStyles:{3:{cellWidth:95}},theme:'grid'});doc.save(`informe_${activeSegmentSlug}_${dateSlug()}.pdf`);
}
function downloadBlob(content,name,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([content],{type}));a.download=name;a.click();URL.revokeObjectURL(a.href);}
function csvEscape(v){const s=String(v??'');return /[",\n]/.test(s)?`"${s.replace(/"/g,'""')}"`:s;}
function isPositivePayIntent(r){return ['si_presupuesto','si_retorno_claro','probablemente_piloto'].includes(r.willingness_to_pay);}
function avg(v){return v.length?v.reduce((a,b)=>a+b,0)/v.length:0;}function unique(v){return [...new Set(v)];}
function normalize(v){return String(v||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();}
function formatDate(v){return v?new Date(v).toLocaleString('es-AR',{dateStyle:'short',timeStyle:'short'}):'';}function dateSlug(){return new Date().toISOString().slice(0,10);}
function setText(id,v){const el=document.getElementById(id);if(el)el.textContent=v??'';}
function showToast(message,type='default'){const el=document.getElementById('adminToast');document.getElementById('adminToastBody').textContent=message;el.classList.remove('bg-danger','bg-success','bg-warning','text-dark');if(type==='danger')el.classList.add('bg-danger');if(type==='success')el.classList.add('bg-success');if(type==='warning')el.classList.add('bg-warning','text-dark');bootstrap.Toast.getOrCreateInstance(el,{delay:4500}).show();}
function escapeHtml(v){return String(v??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));}function escapeAttr(v){return escapeHtml(v).replace(/'/g,'&#39;');}function cssEscape(v){return window.CSS?.escape?CSS.escape(String(v)):String(v).replace(/[^a-zA-Z0-9_-]/g,'\\$&');}

document.addEventListener('click',e=>{const btn=e.target.closest('.add-option');if(!btn)return;const fieldKey=btn.dataset.field;const list=document.querySelector(`[data-option-list="${cssEscape(fieldKey)}"]`);const label=prompt('Texto visible de la nueva opción:');if(!label)return;const id=U.slugify(label,fieldKey);list.insertAdjacentHTML('beforeend',optionRow(fieldKey,{id,label,help:'',active:true}));});
document.addEventListener('DOMContentLoaded',init);
