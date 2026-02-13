// ═══════════════════════════════════════════════
// COVER DATA
// ═══════════════════════════════════════════════
const COVERS = {
soft: [
{ id:'plain',        label:'Plain Cream',     cls:'swatch-plain',        bg:'#f5f0e8' },
{ id:'rose-floral',  label:'Rose Garden',     cls:'swatch-rose-floral',  bg:'#fdf0f3' },
{ id:'lavender',     label:'Lavender Mist',   cls:'swatch-lavender',     bg:'#f0eaf5' },
{ id:'peach',        label:'Peach Blossom',   cls:'swatch-peach',        bg:'#fae8dc' },
],
nature: [
{ id:'sage-damask', label:'Sage Damask',   cls:'swatch-sage-damask', bg:'#eef4ee' },
{ id:'plaid',       label:'Forest Plaid',  cls:'swatch-plaid',       bg:'#e8e4dc' },
{ id:'lace',        label:'Vintage Lace',  cls:'swatch-lace',        bg:'#f8f5f0' },
{ id:'manuscript',  label:'Old Manuscript',cls:'swatch-manuscript',  bg:'#f0ebe0' },
{ id:'sky-dots',    label:'Sky Polka',     cls:'swatch-sky-dots',    bg:'#eaf3f8' },
{ id:'gold-damask',label:'Gold Damask',   cls:'swatch-gold-damask', bg:'#f5f0e0' },
],
dark: [
{ id:'dark-rose',  label:'Midnight Rose', cls:'swatch-dark-rose',  bg:'#3d2830' },
]
};
let currentCoverId = 'plain';
// ═══════════════════════════════════════════════
// BEAR MOODS — custom SVG bear doodles
// ═══════════════════════════════════════════════
const BEAR_MOODS = [
  { 
    id:'happy', 
    label:'Happy',
    svg: `<svg viewBox="0 0 100 100" width="32" height="32">
      <circle cx="50" cy="50" r="35" fill="#c9a96e" stroke="#8b7355" stroke-width="2"/>
      <circle cx="20" cy="25" r="10" fill="#c9a96e" stroke="#8b7355" stroke-width="2"/>
      <circle cx="80" cy="25" r="10" fill="#c9a96e" stroke="#8b7355" stroke-width="2"/>
      <circle cx="38" cy="45" r="4" fill="#3d3228"/>
      <circle cx="62" cy="45" r="4" fill="#3d3228"/>
      <path d="M 35 60 Q 50 70 65 60" stroke="#3d3228" stroke-width="3" fill="none" stroke-linecap="round"/>
    </svg>`
  },
  { 
    id:'calm', 
    label:'Calm',
    svg: `<svg viewBox="0 0 100 100" width="32" height="32">
      <circle cx="50" cy="50" r="35" fill="#b8d8ec" stroke="#7aacc8" stroke-width="2"/>
      <circle cx="20" cy="25" r="10" fill="#b8d8ec" stroke="#7aacc8" stroke-width="2"/>
      <circle cx="80" cy="25" r="10" fill="#b8d8ec" stroke="#7aacc8" stroke-width="2"/>
      <line x1="32" y1="45" x2="44" y2="45" stroke="#3d3228" stroke-width="3" stroke-linecap="round"/>
      <line x1="56" y1="45" x2="68" y2="45" stroke="#3d3228" stroke-width="3" stroke-linecap="round"/>
      <line x1="40" y1="62" x2="60" y2="62" stroke="#3d3228" stroke-width="2" stroke-linecap="round"/>
    </svg>`
  },
  { 
    id:'content', 
    label:'Content',
    svg: `<svg viewBox="0 0 100 100" width="32" height="32">
      <circle cx="50" cy="50" r="35" fill="#e8d5a8" stroke="#c9a96e" stroke-width="2"/>
      <circle cx="20" cy="25" r="10" fill="#e8d5a8" stroke="#c9a96e" stroke-width="2"/>
      <circle cx="80" cy="25" r="10" fill="#e8d5a8" stroke="#c9a96e" stroke-width="2"/>
      <circle cx="38" cy="45" r="3" fill="#3d3228"/>
      <circle cx="62" cy="45" r="3" fill="#3d3228"/>
      <path d="M 38 60 Q 50 65 62 60" stroke="#3d3228" stroke-width="2" fill="none" stroke-linecap="round"/>
    </svg>`
  },
  { 
    id:'playful', 
    label:'Playful',
    svg: `<svg viewBox="0 0 100 100" width="32" height="32">
      <circle cx="50" cy="50" r="35" fill="#f0c4d4" stroke="#d4829a" stroke-width="2"/>
      <circle cx="20" cy="25" r="10" fill="#f0c4d4" stroke="#d4829a" stroke-width="2"/>
      <circle cx="80" cy="25" r="10" fill="#f0c4d4" stroke="#d4829a" stroke-width="2"/>
      <circle cx="35" cy="42" r="4" fill="#3d3228"/>
      <circle cx="65" cy="48" r="4" fill="#3d3228"/>
      <path d="M 35 65 Q 45 58 55 65 Q 60 60 65 65" stroke="#3d3228" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    </svg>`
  },
  { 
    id:'sad', 
    label:'Sad',
    svg: `<svg viewBox="0 0 100 100" width="32" height="32">
      <circle cx="50" cy="50" r="35" fill="#b8d4bb" stroke="#7a9e7e" stroke-width="2"/>
      <circle cx="20" cy="25" r="10" fill="#b8d4bb" stroke="#7a9e7e" stroke-width="2"/>
      <circle cx="80" cy="25" r="10" fill="#b8d4bb" stroke="#7a9e7e" stroke-width="2"/>
      <circle cx="38" cy="45" r="4" fill="#3d3228"/>
      <circle cx="62" cy="45" r="4" fill="#3d3228"/>
      <path d="M 35 68 Q 50 58 65 68" stroke="#3d3228" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M 38 38 Q 35 42 32 38" stroke="#7aacc8" stroke-width="2" fill="none" stroke-linecap="round"/>
    </svg>`
  },
  { 
    id:'sleepy', 
    label:'Sleepy',
    svg: `<svg viewBox="0 0 100 100" width="32" height="32">
      <circle cx="50" cy="50" r="35" fill="#ede4f5" stroke="#a88bc4" stroke-width="2"/>
      <circle cx="20" cy="25" r="10" fill="#ede4f5" stroke="#a88bc4" stroke-width="2"/>
      <circle cx="80" cy="25" r="10" fill="#ede4f5" stroke="#a88bc4" stroke-width="2"/>
      <path d="M 32 45 Q 38 40 44 45" stroke="#3d3228" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <path d="M 56 45 Q 62 40 68 45" stroke="#3d3228" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <ellipse cx="50" cy="62" rx="8" ry="4" fill="#3d3228"/>
    </svg>`
  },
  { 
    id:'loving', 
    label:'Loving',
    svg: `<svg viewBox="0 0 100 100" width="32" height="32">
      <circle cx="50" cy="50" r="35" fill="#fbe8ef" stroke="#d4829a" stroke-width="2"/>
      <circle cx="20" cy="25" r="10" fill="#fbe8ef" stroke="#d4829a" stroke-width="2"/>
      <circle cx="80" cy="25" r="10" fill="#fbe8ef" stroke="#d4829a" stroke-width="2"/>
      <path d="M 32 40 L 38 46 L 44 36" stroke="#d4829a" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 56 40 L 62 46 L 68 36" stroke="#d4829a" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 35 60 Q 50 72 65 60" stroke="#d4829a" stroke-width="3" fill="none" stroke-linecap="round"/>
    </svg>`
  },
  { 
    id:'angry', 
    label:'Angry',
    svg: `<svg viewBox="0 0 100 100" width="32" height="32">
      <circle cx="50" cy="50" r="35" fill="#e8b89a" stroke="#c07050" stroke-width="2"/>
      <circle cx="20" cy="25" r="10" fill="#e8b89a" stroke="#c07050" stroke-width="2"/>
      <circle cx="80" cy="25" r="10" fill="#e8b89a" stroke="#c07050" stroke-width="2"/>
      <line x1="30" y1="40" x2="42" y2="48" stroke="#3d3228" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="58" y1="48" x2="70" y2="40" stroke="#3d3228" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M 35 65 Q 50 60 65 65" stroke="#3d3228" stroke-width="3" fill="none" stroke-linecap="round"/>
    </svg>`
  },
  { 
    id:'grateful', 
    label:'Grateful',
    svg: `<svg viewBox="0 0 100 100" width="32" height="32">
      <circle cx="50" cy="50" r="35" fill="#e8f0e8" stroke="#7a9e7e" stroke-width="2"/>
      <circle cx="20" cy="25" r="10" fill="#e8f0e8" stroke="#7a9e7e" stroke-width="2"/>
      <circle cx="80" cy="25" r="10" fill="#e8f0e8" stroke="#7a9e7e" stroke-width="2"/>
      <circle cx="38" cy="46" r="3" fill="#3d3228"/>
      <circle cx="62" cy="46" r="3" fill="#3d3228"/>
      <path d="M 36 58 Q 50 68 64 58" stroke="#3d3228" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <path d="M 45 28 L 48 22 L 51 28" stroke="#c9a96e" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 55 32 L 58 26 L 61 32" stroke="#c9a96e" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`
  },
];
// ═══════════════════════════════════════════════
// DECORATIVE STAMPS DATA
// ═══════════════════════════════════════════════
const STAMPS = [
{ emoji:'🌸', label:'Cherry' },
{ emoji:'🌼', label:'Daisy' },
{ emoji:'🍄', label:'Mushroom' },
{ emoji:'🦋', label:'Butterfly' },
{ emoji:'🌿', label:'Fern' },
{ emoji:'🐦', label:'Sparrow' },
{ emoji:'🌷', label:'Tulip' },
{ emoji:'🍃', label:'Leaf' },
];
// ═══════════════════════════════════════════════
// DATABASE — IndexedDB
// ═══════════════════════════════════════════════
const DB_NAME='JournalDB'; const DB_VER=3;
const S_ENTRIES='entries', S_GOALS='goals', S_THOUGHTS='thoughts', S_MOOD='mood', S_COVER='cover';
let db=null;
function openDB() {
return new Promise((res,rej) => {
const r = indexedDB.open(DB_NAME, DB_VER);
r.onupgradeneeded = e => {
const d = e.target.result;
['entries','goals','thoughts','mood','cover'].forEach(name => {
if (!d.objectStoreNames.contains(name)) {
if (name==='entries') d.createObjectStore(name, {keyPath:'id', autoIncrement:true});
else if (name==='goals') d.createObjectStore(name, {keyPath:'id', autoIncrement:true});
else if (name==='thoughts') d.createObjectStore(name, {keyPath:'date'});
else if (name==='mood') d.createObjectStore(name, {keyPath:'date'});
else if (name==='cover') d.createObjectStore(name, {keyPath:'key'});
}
});
};
r.onsuccess = () => res(r.result);
r.onerror = () => rej(r.error);
});
}
function txGet(store,key){ return new Promise(res=>{ const t=db.transaction(store,'readonly'); const r=t.objectStore(store).get(key); r.onsuccess=()=>res(r.result); r.onerror=()=>res(null); }); }
function txGetAll(store){ return new Promise(res=>{ const t=db.transaction(store,'readonly'); const r=t.objectStore(store).getAll(); r.onsuccess=()=>res(r.result); }); }
function txPut(store,obj){ return new Promise((res,rej)=>{ const t=db.transaction(store,'readwrite'); const r=t.objectStore(store).put(obj); r.onsuccess=()=>res(r.result); r.onerror=()=>rej(r.error); }); }
function txDelete(store,key){ return new Promise(res=>{ const t=db.transaction(store,'readwrite'); const r=t.objectStore(store).delete(key); r.onsuccess=()=>res(); }); }
function txAdd(store,obj){ return new Promise((res,rej)=>{ const t=db.transaction(store,'readwrite'); const r=t.objectStore(store).add(obj); r.onsuccess=()=>res(r.result); r.onerror=()=>rej(r.error); }); }
// ═══════════════════════════════════════════════
// STATE
// ═══════════════════════════════════════════════
let currentMood='', currentGoals=[], currentDetailId=null;
const QUOTES=[
"Every day is a new page in your story. Make it beautiful.",
"The pen is mightier than the sword — and so is your heart.",
"Write your worries down. Watch them shrink.",
"Today you are you, that is truer than true.",
"A journal is a place where your soul speaks without interruption.",
"Small steps every day lead to extraordinary journeys.",
"Be gentle with yourself. You are a child of the universe.",
"Write not to impress, but to express.",
"In the middle of every difficulty lies opportunity.",
"You are allowed to be both a masterpiece and a work in progress."
];
// ═══════════════════════════════════════════════
// INIT
// ═══════════════════════════════════════════════
async function init() {
db = await openDB();
// Date setup
const today = new Date().toISOString().split('T')[0];
document.getElementById('entryDate').value = today;
document.getElementById('headerDate').textContent =
new Date().toLocaleDateString('en-US',{weekday:'long',year:'numeric',month:'long',day:'numeric'});
// Render bear moods
renderBearMoods();
// Render cover swatches
renderCoverSwatches();
// Render decorative stamps in entries
renderStampRow();
// Load saved cover
const savedCover = await txGet(S_COVER, 'current');
if (savedCover) applyCover(savedCover.coverId, false);
// Load mood
const moodRec = await txGet(S_MOOD, today);
if (moodRec) { currentMood = moodRec.mood; highlightMood(); }
// Load goals
await loadGoals();
// Load thoughts text
const thoughtRec = await txGet(S_THOUGHTS, today);
if (thoughtRec) document.getElementById('thoughtsArea').value = thoughtRec.text;
// Quote
document.getElementById('quoteText').textContent =
'"' + QUOTES[Math.floor(Math.random()*QUOTES.length)] + '"';
// Autosave thoughts text
document.getElementById('thoughtsArea').addEventListener('input', debounce(saveThoughts,700));
document.getElementById('thoughtsArea').addEventListener('blur', saveThoughts);
// Drawing: build palette, init canvas, load saved drawing
buildColorPalette();
initCanvas();
if (thoughtRec && thoughtRec.drawing) {
loadDrawingOntoCanvas(thoughtRec.drawing);
}
}
// ═══════════════════════════════════════════════
// BEAR MOODS RENDER
// ═══════════════════════════════════════════════
function renderBearMoods() {
const grid = document.getElementById('moodGrid');
grid.innerHTML = '';
BEAR_MOODS.forEach(m => {
const btn = document.createElement('div');
btn.style.textAlign='center';
btn.innerHTML = `
<button class="mood-btn ${currentMood===m.id?'selected':''}" data-mood="${m.id}" onclick="selectMood('${m.id}')">
<div class="bear-doodle">${m.svg}</div>
</button>
<div class="mood-label">${m.label}</div>
`;
grid.appendChild(btn);
});
}
function highlightMood() {
document.querySelectorAll('.mood-btn').forEach(b => {
b.classList.toggle('selected', b.dataset.mood===currentMood);
});
}
async function selectMood(id) {
currentMood = id;
highlightMood();
const today = new Date().toISOString().split('T')[0];
await txPut(S_MOOD, {date:today, mood:currentMood});
}
function getMoodDisplay(id) {
const m = BEAR_MOODS.find(b=>b.id===id);
return m ? m.svg : '<svg viewBox="0 0 100 100" width="22" height="22"><circle cx="50" cy="50" r="35" fill="#c9a96e" stroke="#8b7355" stroke-width="2"/><circle cx="20" cy="25" r="10" fill="#c9a96e" stroke="#8b7355" stroke-width="2"/><circle cx="80" cy="25" r="10" fill="#c9a96e" stroke="#8b7355" stroke-width="2"/><circle cx="38" cy="45" r="3" fill="#3d3228"/><circle cx="62" cy="45" r="3" fill="#3d3228"/><path d="M 40 60 Q 50 65 60 60" stroke="#3d3228" stroke-width="2" fill="none"/></svg>';
}
// ═══════════════════════════════════════════════
// COVER PICKER
// ═══════════════════════════════════════════════
function renderCoverSwatches() {
renderCoverGroup('coverGridSoft', COVERS.soft);
renderCoverGroup('coverGridNature', COVERS.nature);
renderCoverGroup('coverGridDark', COVERS.dark);
}
function renderCoverGroup(containerId, covers) {
const el = document.getElementById(containerId);
el.innerHTML = '';
covers.forEach(c => {
const swatch = document.createElement('div');
swatch.className = `cover-swatch ${c.cls} ${currentCoverId===c.id?'selected':''}`;
swatch.onclick = () => { applyCover(c.id); closeCoverModal(); };
swatch.innerHTML = `<div class="cover-swatch-label">${c.label}</div>`;
el.appendChild(swatch);
});
}
function openCoverModal() { document.getElementById('coverModal').classList.add('open'); }
function closeCoverModal() { document.getElementById('coverModal').classList.remove('open'); }
// Close modal on overlay click
document.getElementById('coverModal').addEventListener('click', function(e) {
if (e.target === this) closeCoverModal();
});
function getAllCovers() {
return [...COVERS.soft, ...COVERS.nature, ...COVERS.dark];
}
async function applyCover(id, save=true) {
currentCoverId = id;
const cover = getAllCovers().find(c=>c.id===id);
if (!cover) return;
// Update body background
document.documentElement.style.setProperty('--cover-bg', cover.bg);
document.body.style.background = cover.bg;
// Rebuild body background with texture
// We apply the texture class dynamically
document.body.className = cover.cls;
// Re-apply base styles via inline
document.body.style.minHeight = '100vh';
document.body.style.padding = '20px';
document.body.style.fontFamily = "'Quicksand', sans-serif";
document.body.style.color = 'var(--ink)';
document.body.style.overflowX = 'hidden';
// Update selected state in swatches
document.querySelectorAll('.cover-swatch').forEach(s => {
s.classList.remove('selected');
});
document.querySelectorAll('.cover-swatch').forEach(s => {
// match by class
if (s.classList.contains(cover.cls)) s.classList.add('selected');
});
if (save) await txPut(S_COVER, {key:'current', coverId:id});
}
// ═══════════════════════════════════════════════
// DECORATIVE STAMP ROW
// ═══════════════════════════════════════════════
function renderStampRow() {
const row = document.getElementById('stampRow');
if (!row) return;
row.innerHTML = '';
STAMPS.forEach((s,i) => {
const el = document.createElement('div');
el.className = 'stamp-inline';
el.style.animationDelay = i*0.06+'s';
el.innerHTML = `<span class="si-emoji">${s.emoji}</span><span class="si-label">${s.label}</span>`;
row.appendChild(el);
});
}
// ═══════════════════════════════════════════════
// GOALS
// ═══════════════════════════════════════════════
async function loadGoals() {
currentGoals = await txGetAll(S_GOALS);
renderGoals();
}
function renderGoals() {
const list = document.getElementById('goalList');
list.innerHTML = '';
currentGoals.forEach(g => {
const li = document.createElement('li');
li.className = 'goal-item'+(g.done?' done':'');
li.innerHTML = `
<div class="goal-checkbox ${g.done?'checked':''}" onclick="toggleGoal(${g.id})"></div>
<span class="goal-text">${escapeHtml(g.text)}</span>
<button class="btn-delete-goal" onclick="deleteGoal(${g.id})">✕</button>
`;
list.appendChild(li);
});
}
async function addGoal() {
const input = document.getElementById('goalInput');
const text = input.value.trim();
if (!text) return;
const id = await txAdd(S_GOALS, {text, done:false});
currentGoals.push({id, text, done:false});
renderGoals();
input.value=''; input.focus();
}
async function toggleGoal(id) {
const g = currentGoals.find(g=>g.id===id);
if (!g) return;
g.done = !g.done;
await txPut(S_GOALS, g);
renderGoals();
}
async function deleteGoal(id) {
await txDelete(S_GOALS, id);
currentGoals = currentGoals.filter(g=>g.id!==id);
renderGoals();
}
// ═══════════════════════════════════════════════
// THOUGHTS TEXT + DRAWING
// ═══════════════════════════════════════════════
/* ── drawing state ── */
let drawMode   = 'pen';   // 'pen' | 'eraser'
let drawSize   = 2;
let drawColor  = '#3d3228';
let isDrawing  = false;
let lastX      = 0, lastY = 0;
let canvasCtx  = null;
let drawDirty  = false;   // true once user draws anything (or canvas loaded from DB)
const DRAW_COLORS = [
'#3d3228', // ink (default)
'#d4829a', // rose
'#7a9e7e', // sage
'#7aacc8', // sky
'#c9a96e', // gold
'#a88bc4', // lavender
'#e8b89a', // peach
'#c0392b', // red
'#2c3e50', // dark blue
'#000000', // black
];
function buildColorPalette() {
const group = document.getElementById('colorGroup');
// keep the label, remove any previous buttons
const label = group.querySelector('.draw-tool-label');
group.innerHTML = '';
group.appendChild(label);
DRAW_COLORS.forEach((hex, i) => {
const btn = document.createElement('button');
btn.className = 'draw-color-btn' + (i===0?' active':'');
btn.style.background = hex;
btn.style.color      = hex;       // used by the active box-shadow
btn.setAttribute('data-color', hex);
btn.onclick = () => setDrawColor(hex, btn);
group.appendChild(btn);
});
}
function setDrawColor(hex, btn) {
drawColor = hex;
document.querySelectorAll('.draw-color-btn').forEach(b => b.classList.remove('active'));
btn.classList.add('active');
// if eraser was on, switch back to pen
if (drawMode === 'eraser') setDrawMode('pen');
if (canvasCtx) canvasCtx.strokeStyle = hex;
}
function setDrawMode(mode) {
drawMode = mode;
document.getElementById('btnPen').classList.toggle('active',   mode==='pen');
document.getElementById('btnEraser').classList.toggle('active', mode==='eraser');
if (canvasCtx) {
if (mode === 'eraser') {
canvasCtx.globalCompositeOperation = 'destination-out';
} else {
canvasCtx.globalCompositeOperation = 'source-over';
canvasCtx.strokeStyle = drawColor;
}
}
}
function setDrawSize(size, btn) {
drawSize = size;
document.querySelectorAll('.draw-size-btn').forEach(b => b.classList.remove('active'));
btn.classList.add('active');
if (canvasCtx) canvasCtx.lineWidth = size;
}
function clearCanvas() {
if (!canvasCtx) return;
canvasCtx.clearRect(0, 0, canvasCtx.canvas.width, canvasCtx.canvas.height);
drawDirty = true;
saveThoughts();
}
/* ── canvas init (call once after DOM is ready) ── */
function initCanvas() {
const canvas = document.getElementById('drawCanvas');
if (!canvas) return;
// size the canvas backing store to match CSS width × 2 for retina
function resize() {
const wrap  = canvas.parentElement;
const w     = wrap.clientWidth;
const h     = Math.max(200, Math.round(w * 0.55)); // ~55% aspect
canvas.width  = w * 2;
canvas.height = h * 2;
canvas.style.height = h + 'px';
// re-apply context settings after resize wipes state
const ctx = canvas.getContext('2d');
ctx.scale(2, 2);
ctx.lineCap    = 'round';
ctx.lineJoin   = 'round';
ctx.lineWidth  = drawSize;
ctx.strokeStyle = drawColor;
ctx.globalCompositeOperation = drawMode==='eraser' ? 'destination-out' : 'source-over';
canvasCtx = ctx;
}
resize();
// also resize if window changes
window.addEventListener('resize', () => {
// grab current drawing, resize, re-draw
const img = new Image();
img.onload = () => {
resize();
canvasCtx.globalCompositeOperation = 'source-over';
canvasCtx.drawImage(img, 0, 0, canvasCtx.canvas.width/2, canvasCtx.canvas.height/2);
canvasCtx.globalCompositeOperation = drawMode==='eraser' ? 'destination-out' : 'source-over';
};
img.src = canvas.toDataURL();
});
/* ── pointer helpers ── */
function getPos(e) {
const rect = canvas.getBoundingClientRect();
const scaleX = rect.width  / (canvas.width/2);
const scaleY = rect.height / (canvas.height/2);
const clientX = e.touches ? e.touches[0].clientX : e.clientX;
const clientY = e.touches ? e.touches[0].clientY : e.clientY;
return {
x: (clientX - rect.left) / scaleX,
y: (clientY - rect.top)  / scaleY
};
}
function startStroke(e) {
e.preventDefault();
isDrawing = true;
const p = getPos(e);
lastX = p.x; lastY = p.y;
canvasCtx.beginPath();
canvasCtx.moveTo(lastX, lastY);
// draw a dot so single clicks show
canvasCtx.arc(lastX, lastY, canvasCtx.lineWidth/2, 0, Math.PI*2);
canvasCtx.fill();
canvasCtx.beginPath();
canvasCtx.moveTo(lastX, lastY);
}
function continueStroke(e) {
if (!isDrawing) return;
e.preventDefault();
const p = getPos(e);
canvasCtx.lineTo(p.x, p.y);
canvasCtx.stroke();
canvasCtx.beginPath();
canvasCtx.moveTo(p.x, p.y);
lastX = p.x; lastY = p.y;
}
function endStroke(e) {
if (!isDrawing) return;
e.preventDefault();
isDrawing = false;
canvasCtx.closePath();
drawDirty = true;
saveThoughts(); // auto-save after each stroke
}
// mouse
canvas.addEventListener('mousedown',  startStroke);
canvas.addEventListener('mousemove',  continueStroke);
canvas.addEventListener('mouseup',    endStroke);
canvas.addEventListener('mouseleave', endStroke);
// touch
canvas.addEventListener('touchstart', startStroke,    { passive:false });
canvas.addEventListener('touchmove',  continueStroke, { passive:false });
canvas.addEventListener('touchend',   endStroke,      { passive:false });
}
/* ── tab switcher ── */
function switchThoughtsTab(tab) {
document.querySelectorAll('.thoughts-tab').forEach(t => t.classList.remove('active'));
document.querySelectorAll('.thoughts-panel').forEach(p => p.classList.remove('active'));
document.getElementById('panel-' + tab).classList.add('active');
// activate the matching tab button
document.querySelectorAll('.thoughts-tab').forEach(t => {
if ((tab==='write' && t.textContent.includes('Write')) ||
(tab==='draw'  && t.textContent.includes('Draw'))) {
t.classList.add('active');
}
});
// if switching to draw, make sure canvas is initialised & sized
if (tab === 'draw' && !canvasCtx) { initCanvas(); }
}
/* ── save both text + drawing ── */
async function saveThoughts() {
const today = new Date().toISOString().split('T')[0];
const text  = document.getElementById('thoughtsArea').value;
let drawing = '';
const canvas = document.getElementById('drawCanvas');
if (canvas && drawDirty) {
drawing = canvas.toDataURL('image/png');
}
await txPut(S_THOUGHTS, { date: today, text, drawing });
}
/* ── load drawing from DB onto canvas ── */
function loadDrawingOntoCanvas(dataUrl) {
if (!dataUrl || !canvasCtx) return;
const img = new Image();
img.onload = () => {
canvasCtx.globalCompositeOperation = 'source-over';
canvasCtx.drawImage(img, 0, 0, canvasCtx.canvas.width/2, canvasCtx.canvas.height/2);
canvasCtx.globalCompositeOperation = drawMode==='eraser' ? 'destination-out' : 'source-over';
drawDirty = true;
};
img.src = dataUrl;
}
// ═══════════════════════════════════════════════
// SAVE ENTRY
// ═══════════════════════════════════════════════
async function saveEntry() {
const title = document.getElementById('entryTitle').value.trim();
const date  = document.getElementById('entryDate').value;
const body  = document.getElementById('entryBody').value.trim();
if (!title && !body) { showToast('Write something first! ✨','error'); return; }
const entry = {
title: title||'(Untitled)',
date: date||new Date().toISOString().split('T')[0],
body, mood: currentMood,
goals: currentGoals.map(g=>({text:g.text, done:g.done})),
thoughts: document.getElementById('thoughtsArea').value,
drawing: (function(){ const c=document.getElementById('drawCanvas'); return (c && drawDirty) ? c.toDataURL('image/png') : ''; })(),
favorite: false,
createdAt: new Date().toISOString()
};
await txAdd(S_ENTRIES, entry);
showToast('Entry saved! 🌸','success');
document.getElementById('entryTitle').value='';
document.getElementById('entryBody').value='';
}
// ═══════════════════════════════════════════════
// VIEWS
// ═══════════════════════════════════════════════
function switchView(name) {
document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
document.querySelectorAll('.nav-btn').forEach(b=>b.classList.remove('active'));
document.getElementById('view-'+name).classList.add('active');
const navBtn = document.querySelector(`[data-view="${name}"]`);
if (navBtn) navBtn.classList.add('active');
if (name==='entries') renderEntries();
if (name==='favorites') renderFavorites();
}
// ═══════════════════════════════════════════════
// ENTRIES
// ═══════════════════════════════════════════════
async function renderEntries() {
const entries = await txGetAll(S_ENTRIES);
const container = document.getElementById('entriesContainer');
if (!entries.length) {
container.innerHTML = `<div class="empty-state"><div class="empty-icon">📓</div><h3>No entries yet</h3><p>Start writing your first journal entry!</p></div>`;
return;
}
entries.sort((a,b)=>new Date(b.date)-new Date(a.date));
const list = document.createElement('div');
list.className='entries-list';
entries.forEach((entry,i) => {
const d = new Date(entry.date+'T12:00:00');
const el = document.createElement('div');
el.className='entry-preview';
el.style.animationDelay=i*0.04+'s';
el.onclick=()=>showDetail(entry.id);
el.innerHTML = `
<div class="entry-date-box">
<div class="day">${d.getDate()}</div>
<div class="month">${d.toLocaleDateString('en-US',{month:'short'})}</div>
</div>
<div class="entry-info">
<h4>${escapeHtml(entry.title)}</h4>
<p>${escapeHtml(entry.body||'(no text)')}</p>
</div>
<div class="entry-mood-badge">${entry.mood?getMoodDisplay(entry.mood):'🐻'}</div>
<button class="entry-row-delete" title="Delete entry">🗑</button>
`;
// wire the delete btn without bubbling to the row click
el.querySelector('.entry-row-delete').addEventListener('click', function(e){
e.stopPropagation();
openConfirm(entry.id, entry.title, 'entries');
});
list.appendChild(el);
});
container.innerHTML='';
container.appendChild(list);
}
// ═══════════════════════════════════════════════
// DETAIL
// ═══════════════════════════════════════════════
async function showDetail(id) {
const entry = await txGet(S_ENTRIES, id);
if (!entry) return;
currentDetailId = id;
document.getElementById('detailTitle').textContent = entry.title;
const d = new Date(entry.date+'T12:00:00');
document.getElementById('detailMeta').textContent =
d.toLocaleDateString('en-US',{weekday:'long',year:'numeric',month:'long',day:'numeric'});
document.getElementById('detailBody').textContent = entry.body||'—';
document.getElementById('detailMood').textContent = entry.mood?getMoodDisplay(entry.mood):'—';
document.getElementById('detailThoughts').textContent = entry.thoughts||'—';
// drawing preview
const drawImg = document.getElementById('detailDrawingImg');
if (entry.drawing) {
drawImg.src   = entry.drawing;
drawImg.style.display = 'block';
} else {
drawImg.src   = '';
drawImg.style.display = 'none';
}
const goalsList = document.getElementById('detailGoals');
goalsList.innerHTML='';
if (entry.goals&&entry.goals.length) {
entry.goals.forEach(g => {
const li=document.createElement('li');
li.className=g.done?'done':'';
li.textContent=g.text;
goalsList.appendChild(li);
});
}
document.getElementById('detailGoalsSection').style.display=(entry.goals&&entry.goals.length)?'':'none';
document.getElementById('detailThoughtsSection').style.display=(entry.thoughts||entry.drawing)?'':'none';
document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
document.getElementById('view-detail').classList.add('active');
}
// ─── CONFIRM MODAL STATE ───
let pendingDeleteId   = null;
let pendingDeleteFrom = null; // 'entries' | 'favorites' | 'detail'
function openConfirm(id, title, from) {
pendingDeleteId   = id;
pendingDeleteFrom = from;
document.getElementById('confirmEntryTitle').textContent = '"' + title + '"';
document.getElementById('confirmOverlay').classList.add('open');
}
function closeConfirm() {
document.getElementById('confirmOverlay').classList.remove('open');
pendingDeleteId   = null;
pendingDeleteFrom = null;
}
async function confirmDelete() {
if (pendingDeleteId === null) return;
await txDelete(S_ENTRIES, pendingDeleteId);
showToast('Entry deleted 🌸', 'success');
const from = pendingDeleteFrom;
pendingDeleteId   = null;
pendingDeleteFrom = null;
document.getElementById('confirmOverlay').classList.remove('open');
// re-render whichever list we came from
if (from === 'detail') { switchView('entries'); }
else if (from === 'favorites') { renderFavorites(); }
else { renderEntries(); }
}
// close on backdrop click
document.getElementById('confirmOverlay').addEventListener('click', function(e){
if (e.target === this) closeConfirm();
});
async function deleteCurrentEntry() {
if (currentDetailId === null) return;
// fetch title for the modal
const entry = await txGet(S_ENTRIES, currentDetailId);
openConfirm(currentDetailId, entry ? entry.title : '(Untitled)', 'detail');
}
// ═══════════════════════════════════════════════
// FAVORITES
// ═══════════════════════════════════════════════
async function renderFavorites() {
const entries = await txGetAll(S_ENTRIES);
const favs = entries.filter(e=>e.favorite);
const container = document.getElementById('favoritesContainer');
if (!favs.length) {
container.innerHTML=`<div class="empty-state"><div class="empty-icon">⭐</div><h3>No favorites yet</h3><p>You can mark entries as favorites to see them here.</p></div>`;
return;
}
favs.sort((a,b)=>new Date(b.date)-new Date(a.date));
const list=document.createElement('div');
list.className='entries-list';
favs.forEach((entry,i) => {
const d=new Date(entry.date+'T12:00:00');
const el=document.createElement('div');
el.className='entry-preview';
el.style.animationDelay=i*0.04+'s';
el.onclick=()=>showDetail(entry.id);
el.innerHTML=`
<div class="entry-date-box" style="background:linear-gradient(135deg,#fff8e1,#ffe082);">
<div class="day" style="color:var(--gold);">${d.getDate()}</div>
<div class="month">${d.toLocaleDateString('en-US',{month:'short'})}</div>
</div>
<div class="entry-info"><h4>${escapeHtml(entry.title)} ⭐</h4><p>${escapeHtml(entry.body||'(no text)')}</p></div>
<div class="entry-mood-badge">${entry.mood?getMoodDisplay(entry.mood):'🐻'}</div>
<button class="entry-row-delete" title="Delete entry">🗑</button>
`;
el.querySelector('.entry-row-delete').addEventListener('click', function(e){
e.stopPropagation();
openConfirm(entry.id, entry.title, 'favorites');
});
list.appendChild(el);
});
container.innerHTML='';
container.appendChild(list);
}
// ═══════════════════════════════════════════════
// TOAST
// ═══════════════════════════════════════════════
let toastT=null;
function showToast(msg,type='success') {
const el=document.getElementById('toast');
el.textContent=msg;
el.className='toast toast--'+type+' show';
clearTimeout(toastT);
toastT=setTimeout(()=>el.classList.remove('show'),2500);
}
// ═══════════════════════════════════════════════
// UTILS
// ═══════════════════════════════════════════════
function escapeHtml(s){ const d=document.createElement('div'); d.appendChild(document.createTextNode(s)); return d.innerHTML; }
function debounce(fn,d){ let t; return function(...a){ clearTimeout(t); t=setTimeout(()=>fn.apply(this,a),d); }; }
// ═══════════════════════════════════════════════
init();