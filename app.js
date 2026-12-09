const $ = (s) => document.querySelector(s);
const chatWindow = $('#chatWindow');
const chatInput = $('#chatInput');
const statusText = $('#statusText');
const toast = $('#toast');
let speechOn = true;
let toastTimer;

function notify(message){
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>toast.classList.remove('show'),2600);
}
function addMessage(text, who='bot'){
  const row = document.createElement('div');
  row.className = `message ${who === 'user' ? 'user-message' : 'bot-message'}`;
  const avatar = document.createElement('div');
  avatar.className = 'avatar';
  avatar.textContent = who === 'user' ? 'YOU' : 'DB';
  const bubble = document.createElement('div');
  bubble.className = 'bubble';
  const meta = document.createElement('small');
  meta.textContent = `${who === 'user' ? 'OPERATOR' : 'DESKBOT'} · NOW`;
  const p = document.createElement('p');
  p.textContent = text;
  bubble.append(meta,p);
  row.append(avatar,bubble);
  chatWindow.append(row);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}
function speak(text){
  if(!speechOn || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'ms-MY';
  utter.rate = 1;
  window.speechSynthesis.speak(utter);
}
function respond(input){
  const q = input.toLowerCase().trim();
  let answer = 'Saya masih dalam versi asas. Cuba arahan seperti “siapa awak”, “masa”, “motivasi”, “buka panel TV” atau “bantuan”.';
  if(/siapa awak|nama awak|deskbot/.test(q)) answer = 'Saya DeskBot, pembantu digital peribadi dalam versi prototaip. Saya boleh membantu dengan arahan asas dan panel alat.';
  else if(/hai|hello|assalamualaikum|salam/.test(q)) answer = 'Waalaikumussalam! Hai operator, DeskBot sedia membantu.';
  else if(/masa|jam|tarikh/.test(q)) answer = `Masa peranti sekarang ialah ${new Date().toLocaleString('ms-MY',{dateStyle:'full',timeStyle:'short'})}.`;
  else if(/motivasi|semangat|sedih|penat/.test(q)) answer = 'Tarik nafas perlahan-lahan. Tak perlu selesaikan semuanya serentak. Satu langkah kecil hari ini pun tetap satu kemajuan.';
  else if(/tv|remote|televisyen/.test(q)){ answer = 'Saya buka bahagian TV Remote untuk anda. Nota: butang dalam laman ini belum menghantar isyarat IR sebenar.'; $('#tvPanel').scrollIntoView({behavior:'smooth',block:'center'}); }
  else if(/bantuan|help|cara guna/.test(q)) answer = 'Taip mesej di ruang chat, tekan mikrofon untuk cuba arahan suara, atau pilih Tools. Panel TV sekarang hanya antara muka demo dan tidak mengawal IR Remote secara terus.';
  else if(/terima kasih|thanks/.test(q)) answer = 'Sama-sama! DeskBot sentiasa sedia di halaman ini.';
  addMessage(answer,'bot');
  speak(answer);
  statusText.textContent = 'Selesai';
  setTimeout(()=>statusText.textContent='Standby',1800);
}
$('#chatForm').addEventListener('submit', e=>{
  e.preventDefault();
  const text = chatInput.value.trim();
  if(!text) return;
  addMessage(text,'user');
  chatInput.value='';
  respond(text);
});
document.querySelectorAll('[data-prompt]').forEach(btn=>btn.addEventListener('click',()=>{
  chatInput.value=btn.dataset.prompt;
  $('#chatForm').requestSubmit();
}));
$('#speakToggle').addEventListener('click',()=>{
  speechOn=!speechOn;
  const btn=$('#speakToggle');
  btn.classList.toggle('active',speechOn);
  btn.querySelector('span').textContent=speechOn?'Suara aktif':'Suara dimatikan';
  if(!speechOn && 'speechSynthesis' in window) window.speechSynthesis.cancel();
  notify(speechOn?'Bacaan suara diaktifkan':'Bacaan suara dimatikan');
});
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
if(SpeechRecognition){
  $('#voiceStatus').textContent='Disokong pelayar';
  const recognition = new SpeechRecognition();
  recognition.lang='ms-MY'; recognition.interimResults=false; recognition.maxAlternatives=1;
  recognition.onstart=()=>{statusText.textContent='Mendengar…';$('#micBtn').querySelector('span').textContent='Sedang mendengar…';};
  recognition.onend=()=>{$('#micBtn').querySelector('span').textContent='Mula bercakap';statusText.textContent='Standby';};
  recognition.onerror=(e)=>notify('Mikrofon: '+(e.error||'tidak tersedia')+'. Semak kebenaran pelayar.');
  recognition.onresult=(e)=>{const text=e.results[0][0].transcript;chatInput.value=text;$('#chatForm').requestSubmit();};
  $('#micBtn').addEventListener('click',()=>{try{recognition.start();}catch(e){notify('Mikrofon sedang aktif. Cuba semula sebentar lagi.');}});
}else{
  $('#voiceStatus').textContent='Tidak disokong';
  $('#micBtn').addEventListener('click',()=>notify('Pelayar ini tidak menyokong input suara. Cuba Chrome dan benarkan mikrofon.'));
}
document.querySelectorAll('[data-action]').forEach(btn=>btn.addEventListener('click',()=>{
  const action=btn.dataset.action;
  $('#remoteNote').textContent=`Arahan demo dipilih: ${action} · IR belum disambungkan`;
  notify(`${action}: panel demo sahaja, belum menghantar arahan kepada TV.`);
}));
$('#clockTool').addEventListener('click',()=>{
  $('#toolOutput').textContent=new Date().toLocaleString('ms-MY',{dateStyle:'full',timeStyle:'medium'});
});
$('#focusTool').addEventListener('click',()=>{
  document.body.classList.toggle('focus-mode');
  const active=document.body.classList.contains('focus-mode');
  $('#toolOutput').textContent=active?'Mod fokus aktif. Panel sampingan dikurangkan.':'Mod fokus dimatikan.';
  document.querySelector('.side-stack').style.opacity=active?'.25':'1';
  document.querySelector('.side-stack').style.pointerEvents=active?'none':'auto';
});
$('#helpTool').addEventListener('click',()=>{
  $('#toolOutput').textContent='DeskBot ialah laman web statik. Chat dan jam berfungsi di peranti; input suara bergantung pada pelayar. Kawalan IR sebenar memerlukan integrasi yang disokong oleh aplikasi/perkakasan.';
});
$('#themeBtn').addEventListener('click',()=>document.body.classList.toggle('light'));
if('serviceWorker' in navigator && location.protocol.startsWith('http')){
  window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
}
