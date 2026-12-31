const languageButton = document.querySelector('#language-toggle');
const translated = [...document.querySelectorAll('[data-en]')].map((element) => ({ element, tr: element.innerHTML, en: element.dataset.en }));
const description = document.querySelector('meta[name="description"]');
const turkishDescription = description.content;
const turkishTitle = document.title;

function readLanguage() {
  try { return localStorage.getItem('rockly-language'); } catch { return null; }
}

function setLanguage(language) {
  const isEnglish = language === 'en';
  document.documentElement.lang = language;
  document.title = isEnglish ? 'Rockly - Talk, Play, Hang Out' : turkishTitle;
  description.content = isEnglish ? 'Chat with friends, build your community, and make Rockly your own.' : turkishDescription;
  for (const item of translated) item.element.innerHTML = isEnglish ? item.en : item.tr;
  languageButton.textContent = isEnglish ? 'TR' : 'EN';
  languageButton.setAttribute('aria-label', isEnglish ? 'Türkçeye geç' : 'Switch to English');
}

const browserLanguage = (navigator.languages?.[0] || navigator.language || '').toLowerCase();
const inTurkey = Intl.DateTimeFormat().resolvedOptions().timeZone === 'Europe/Istanbul';
setLanguage(readLanguage() || (browserLanguage.startsWith('tr') || inTurkey ? 'tr' : 'en'));

languageButton.addEventListener('click', () => {
  const next = document.documentElement.lang === 'tr' ? 'en' : 'tr';
  setLanguage(next);
  try { localStorage.setItem('rockly-language', next); } catch { /* tercih saklanamazsa sorun değil */ }
});

// Uygulamadaki davet bağlantıları buraya ?code=... ile gelir.
const inviteCode = new URLSearchParams(location.search).get('code');
if (inviteCode) {
  document.querySelector('#invite-code').textContent = inviteCode.slice(0, 40);
  document.querySelector('#invite').hidden = false;
  // Uygulama yüklüyse düğme daveti doğrudan uygulamada açar.
  if (/^[A-Za-z0-9]{20}$/.test(inviteCode)) {
    const openButton = document.querySelector('#invite-open');
    openButton.href = `rockly://join/${inviteCode}`;
    openButton.hidden = false;
  }
}
