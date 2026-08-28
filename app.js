const fields = [
  { icon: '🌾', className: 'corn', name: 'North Ridge', crop: 'Maize', acres: 42, moisture: 65, health: 92, reading: '8 min ago' },
  { icon: '♧', className: 'tomato', name: 'Orchard East', crop: 'Tomatoes', acres: 18, moisture: 58, health: 78, reading: '12 min ago' },
  { icon: '✺', className: 'wheat', name: 'Willow Creek', crop: 'Wheat', acres: 65, moisture: 61, health: 88, reading: '14 min ago' },
  { icon: '≋', className: 'rice', name: 'South Meadow', crop: 'Rice', acres: 54, moisture: 49, health: 71, reading: '17 min ago' },
  { icon: '🌱', className: 'corn', name: 'North Basin', crop: 'Fallow / rotation', acres: 21, moisture: 57, health: 85, reading: '21 min ago' },
  { icon: '✿', className: 'tomato', name: 'Rose Field', crop: 'Soybeans', acres: 29, moisture: 63, health: 89, reading: '28 min ago' }
];

const recommendationCards = [
  { icon: '✺', className: 'wheat', crop: 'Winter wheat', match: '89% match', desc: 'Strong price outlook and suitable soil nitrogen.' },
  { icon: '☘', className: 'corn', crop: 'Field peas', match: '86% match', desc: 'Improves nitrogen balance for your crop rotation.' },
  { icon: '✿', className: 'tomato', crop: 'Sunflower', match: '81% match', desc: 'A drought-resilient option for a low-rainfall window.' }
];

const markets = [
  { crop: 'Wheat', price: '$312', unit: '/ tonne', change: '+7.8%', note: 'Above your target $290', path: 'M0 33 C20 32,35 28,52 29 S86 19,106 23 S144 10,163 15 S194 6,220 4' },
  { crop: 'Maize', price: '$245', unit: '/ tonne', change: '+2.4%', note: 'Steady seven-day trend', path: 'M0 25 C22 30,38 18,56 23 S88 25,107 18 S145 22,164 14 S200 18,220 9' },
  { crop: 'Rice', price: '$468', unit: '/ tonne', change: '−1.2%', note: 'Watch next weekly report', path: 'M0 9 C20 7,37 12,57 13 S90 18,107 15 S143 29,162 23 S200 31,220 33', watch: true }
];

const activities = [
  { time: 'Today · 09:42', title: 'Sage flagged an irrigation adjustment', text: 'South Meadow is forecast to cross the 48% soil-moisture threshold within 36 hours.' },
  { time: 'Today · 08:16', title: 'Sensor hub 04 reported new readings', text: 'Updated soil moisture, pH, and temperature data for North Ridge.' },
  { time: 'Yesterday · 16:28', title: 'Crop-health imagery processed', text: 'Orchard East shows a small area for early-blight scouting.' },
  { time: 'Yesterday · 11:05', title: 'Market signal created', text: 'Wheat market value moved above your $290 per tonne threshold.' }
];

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
const healthClass = score => score >= 85 ? 'healthy' : score >= 75 ? 'watch' : 'alert';

function renderFields() {
  $('#fieldsTableBody').innerHTML = fields.map(field => `
    <tr>
      <td><div class="table-field"><span class="field-icon ${field.className}">${field.icon}</span>${field.name}</div></td>
      <td>${field.crop}</td><td>${field.acres} acres</td>
      <td><div class="row-meter ${field.moisture < 55 ? 'alert-meter' : ''}"><i style="width:${field.moisture}%"></i></div><span style="margin-left:6px">${field.moisture}%</span></td>
      <td><strong class="health ${healthClass(field.health)}">${field.health}%</strong></td><td>${field.reading}</td><td><button class="ellipsis" aria-label="Options for ${field.name}">•••</button></td>
    </tr>`).join('');
}
function renderRecommendations() {
  $('#recommendationCards').innerHTML = recommendationCards.map(item => `
    <article class="panel crop-card"><div class="crop-card-top"><span class="field-icon ${item.className}">${item.icon}</span><span class="match">${item.match}</span></div>
      <h3>${item.crop}</h3><p>${item.desc}</p><div class="tag-row"><span class="tag">Rotation fit</span><span class="tag">Market ready</span></div><button class="explore-crop">Explore option →</button></article>`).join('');
}
function renderMarkets() {
  $('#marketCards').innerHTML = markets.map(item => `
    <article class="panel market-card ${item.watch ? 'watch-market' : ''}"><span class="tag">${item.watch ? 'NEEDS WATCHING' : 'OPPORTUNITY'}</span><h3>${item.crop}</h3><p>Local wholesale benchmark</p><div class="price-row"><strong>${item.price}</strong><span>${item.unit}</span></div>
      <svg class="market-line" viewBox="0 0 220 38" preserveAspectRatio="none"><path class="fill" d="${item.path} V38 H0 Z"></path><path d="${item.path}"></path></svg><div class="market-note"><span>${item.note}</span><b>${item.change}</b></div></article>`).join('');
}
function renderActivity() {
  $('#activityTimeline').innerHTML = activities.map(item => `<div class="timeline-item"><time>${item.time}</time><span class="timeline-dot"></span><div><h3>${item.title}</h3><p>${item.text}</p></div></div>`).join('');
}
renderFields(); renderRecommendations(); renderMarkets(); renderActivity();

function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message; toast.classList.add('show');
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove('show'), 3100);
}

function setView(view) {
  $$('.view').forEach(item => item.classList.remove('active-view'));
  document.getElementById(view)?.classList.add('active-view');
  $$('.nav-item[data-view]').forEach(item => item.classList.toggle('active', item.dataset.view === view));
  $('#viewLabel').textContent = view === 'recommendations' ? 'Crop intelligence' : view.charAt(0).toUpperCase() + view.slice(1);
  $('.sidebar').classList.remove('open'); $('#backdrop').classList.remove('visible');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
$$('[data-view]').forEach(link => link.addEventListener('click', event => { event.preventDefault(); setView(link.dataset.view); }));
$$('[data-view-link]').forEach(button => button.addEventListener('click', () => setView(button.dataset.viewLink)));
$$('a[href="#analytics"], a[href="#market"], a[href="#fields"]').forEach(link => link.addEventListener('click', event => { const view = link.getAttribute('href').slice(1); event.preventDefault(); setView(view); }));

const modal = $('#analysisModal');
function openAnalysis() { modal.classList.add('open'); $('#analysisResult').hidden = true; $('#analysisField').focus(); }
function closeAnalysis() { modal.classList.remove('open'); }
['#openAnalysis', '#openAnalysisSecondary', '#openAnalysisTertiary'].forEach(id => $(id)?.addEventListener('click', openAnalysis));
$$('[data-close-modal]').forEach(button => button.addEventListener('click', closeAnalysis));
modal.addEventListener('click', event => { if (event.target === modal) closeAnalysis(); });
$('#analysisForm').addEventListener('submit', event => {
  event.preventDefault();
  const soil = $('#soilType').value, rain = $('#rainfall').value, moisture = Number($('#soilMoisture').value);
  let crop = 'Chickpea', confidence = 92, reason = 'The loamy profile, a moderate rainfall outlook, and healthy moisture reserves make this an efficient rotation choice.';
  if (soil === 'Sandy' || rain === 'Low') { crop = 'Sunflower'; confidence = 88; reason = 'Its drought tolerance is a strong match for the field profile and expected lower rainfall.'; }
  if (soil === 'Clay' && moisture > 65) { crop = 'Rice'; confidence = 84; reason = 'The field holds moisture well and can support this water-loving crop under the selected conditions.'; }
  $('#analysisResult').hidden = false;
  $('#analysisResult').innerHTML = `<span class="eyebrow">TOP RECOMMENDATION · ${confidence}% CONFIDENCE</span><h3>${crop}</h3><p>${reason}</p><div class="result-pills"><span class="tag">${soil} soil fit</span><span class="tag">${rain} rainfall</span><span class="tag">Explainable result</span></div>`;
  $('#analysisResult').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

const drawer = $('#assistantDrawer'), backdrop = $('#backdrop');
function openDrawer() { drawer.classList.add('open'); drawer.setAttribute('aria-hidden', 'false'); backdrop.classList.add('visible'); $('#sageQuestion').focus(); }
function closeDrawer() { drawer.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true'); backdrop.classList.remove('visible'); }
$('#openAssistant').addEventListener('click', openDrawer); $('#sageInsight').addEventListener('click', openDrawer);
$$('[data-close-drawer]').forEach(btn => btn.addEventListener('click', closeDrawer));
backdrop.addEventListener('click', closeDrawer);
$('.suggested-prompts').addEventListener('click', event => { if (event.target.matches('button')) { $('#sageQuestion').value = event.target.textContent; $('#sageQuestion').focus(); } });
$('#sageForm').addEventListener('submit', event => { event.preventDefault(); const question = $('#sageQuestion').value.trim(); if (!question) return; $('#sageQuestion').value = ''; showToast(`Sage is preparing a field-specific answer to: “${question}”`); closeDrawer(); });

$('#mobileMenu').addEventListener('click', () => { $('.sidebar').classList.add('open'); backdrop.classList.add('visible'); });
$('#hideRecs').addEventListener('click', () => { $('.ai-panel').style.display = 'none'; showToast('Recommendations hidden for this session.'); });
$('#exportReport').addEventListener('click', () => showToast('Farm report is ready to export — demo action completed.'));
$('#downloadAnalytics').addEventListener('click', () => showToast('Analytics data prepared for download.'));
$('#createAlert').addEventListener('click', () => showToast('Price-alert setup opened — connect a market API to activate it.'));
$('#addField').addEventListener('click', () => showToast('Add-field workflow ready for a farm management API.'));
$('#notificationButton').addEventListener('click', () => showToast('3 new farm updates: moisture, disease scouting, and market movement.'));
document.addEventListener('click', event => { if (event.target.matches('.explore-crop')) openAnalysis(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') { closeAnalysis(); closeDrawer(); } });
