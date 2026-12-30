const downloadLink = document.querySelector('#download-link');
const versionName = document.querySelector('#version-name');
const releaseNote = document.querySelector('#release-note');
const languageButton = document.querySelector('#language-toggle');

const english = {
  'Rockly — Sohbetin kendi ritminde': 'Rockly — Find your rhythm',
  'Özellikler': 'Features', 'Topluluk': 'Community', 'İndirme': 'Download',
  'Rockly’yi keşfet': 'Discover Rockly', 'Sohbetin yeni adresi': 'Your new place to connect',
  'Bir araya gel.': 'Come together.', 'Kendi ritmini': 'Find your rhythm', 'bul.': '',
  'Özel sohbetlerden topluluk sunucularına, arkadaşlarınla iletişim kurmanın en keyifli yolu Rockly’de. Sohbet başlasın! ✨': 'From private chats to community servers, Rockly brings your people together. Let the conversation begin! ✨',
  '💜 Rockly’yi indir': '💜 Download Rockly', 'Neler yapabilirsin?': 'What can you do?',
  'Kendi topluluğunu kur.': 'Build your own community.', 'En güzel sohbetler burada başlar.': 'Great conversations start here.',
  'genel-sohbet': 'general-chat', '24 çevrimiçi': '24 online', 'Gece Tayfası': 'Night Crew',
  'Bu akşamın buluşma noktası': 'Tonight’s hangout spot', 'oyun-odası': 'game-room', 'müzik-kulübü': 'music-club',
  'BUGÜN': 'TODAY', 'Kaptan': 'Captain', 'Herkes burada mı? Akşam oyun planı hazır! 🎮': 'Is everyone here? Game night is on! 🎮',
  'Ben hazırım! ✨ Bu kez kazanıyoruz bence 😄': 'I’m ready! ✨ I think we’ll win this time 😄',
  'biri yazıyor': 'someone is typing', '# genel-sohbet kanalına mesaj gönder': 'Message # general-chat',
  'Senin alanın.': 'Your space.', 'Senin kuralların.': 'Your rules.', 'Topluluğun burada': 'Your community is here',
  'Arkadaşların seni bekliyor 💜': 'Your friends are waiting 💜',
  'ROCKLY’DE NELER VAR?': 'WHAT’S ON ROCKLY?', 'Sohbetin': 'Every kind of', 'her hali.': 'conversation.',
  'Yakın arkadaşınla iki laf et ya da kocaman bir topluluğa ev sahipliği yap.': 'Catch up with a friend or bring a whole community together.',
  'Özel sohbetler': 'Private chats', 'Arkadaşlarınla bire bir konuş, mesajlarını paylaş ve sohbeti kaldığı yerden sürdür.': 'Talk one-to-one, share messages, and pick up right where you left off.',
  'Kendi sunucun': 'Your own server', 'Topluluğunu bir araya getir. Sunucunu sana özel kanallar ve bir isimle şekillendir.': 'Bring your community together. Make your server yours with custom channels and a name.',
  'Kanallar ve roller': 'Channels and roles', 'Konuları ayrı kanallarda toparla; rol ve izinlerle herkesin yerini belirle.': 'Keep topics organized in channels; use roles and permissions to shape everyone’s place.',
  'Kontrol sende': 'You’re in control', 'İzinleri düzenle, moderatörlerini seç ve topluluğuna uygun bir alan oluştur.': 'Set permissions, choose moderators, and create a space that fits your community.',
  'HER ANINA EŞLİK EDER': 'MADE FOR EVERY MOMENT', 'Yaz, paylaş,': 'Talk, share,', 'birlikte ol.': 'be together.',
  'Şimdi aktif': 'Active now', 'Sohbet kaldığı yerden.': 'Pick up the conversation.',
  'Arkadaşlarına yaz, anında cevaplaş. Güzel bir sohbet için doğru zaman yok.': 'Message your friends and hear back in a flash. There’s no wrong time for a great conversation.',
  'Bugün ne oynuyoruz? 🎮': 'What are we playing today? 🎮', 'Siz seçin, ben varım ✨': 'You pick, I’m in ✨',
  'SES KANALI': 'VOICE CHANNEL', 'Aynı odadaymış gibi.': 'Like you’re in the same room.',
  'Ekibinle buluş, sohbete katıl ve birlikte geçirdiğiniz anların tadını çıkar.': 'Meet up with your crew, join the conversation, and enjoy your time together.',
  'Gece Tayfası · 5 kişi bağlı': 'Night Crew · 5 people connected', 'ROLLER · İZİNLER': 'ROLES · PERMISSIONS',
  'Topluluğun, kuralların.': 'Your community, your rules.', 'Kanallarını düzenle, rolleri belirle ve topluluğuna özel bir alan kur.': 'Organize channels, assign roles, and make a space that’s uniquely yours.',
  'Kurucu': 'Founder', 'Tüm izinler': 'All permissions', 'Moderatör': 'Moderator', 'Yönetim': 'Manage', 'Üye': 'Member', 'Sohbet': 'Chat',
  'SOHBETİN ÖTESİNDE': 'MORE THAN A CHAT', 'Her şey': 'Everything', 'yerli yerinde.': 'in its place.',
  'Görüntülü buluşmalardan topluluk otomasyonlarına, birlikte olmanın daha fazla yolu.': 'From video hangouts to community automations, there are more ways to be together.',
  'ANLARI PAYLAŞ': 'SHARE THE MOMENT', 'Yüz yüze gibi.': 'Face to face.', 'Yan yana gibi.': 'Side by side.',
  'Sesli ve görüntülü sohbetle buluş; fotoğraf, video ve medyalarını paylaş.': 'Meet in voice and video; share photos, videos, and other media.',
  '📷 Görüntülü': '📷 Video', '🎙️ Sesli': '🎙️ Voice', '🖼️ Medya': '🖼️ Media',
  'TOPLULUĞUNA ÖZEL': 'MADE FOR YOUR COMMUNITY', 'Karşılama hazır.': 'Welcome, automated.', 'Düzen hep yerinde.': 'Everything in its place.',
  'Otomasyonla giriş-çıkış bildirimlerini ve karşılama kanalını topluluğuna göre ayarla.': 'Automate join and leave updates and tailor your welcome channel to your community.',
  'Sunucu otomasyonu': 'Server automations', 'AÇIK': 'ON', 'Yeni üyeyi karşıla': 'Welcome new members', '# hoş-geldin kanalına': 'To # welcome',
  'Üye ayrıldığında': 'When a member leaves', '# sunucu-günlüğü kanalına': 'To # server-log', 'İki otomasyon etkin': 'Two automations active',
  'TAM SENİN TARZIN': 'MAKE IT YOURS', 'Ruh haline': 'A theme for', 'uygun bir tema.': 'every mood.',
  'Sunucunun görünümünü kendi renklerin ve atmosferinle özelleştir.': 'Customize your server with colors and an atmosphere that feel like you.',
  'Gece modu': 'Midnight', 'Kutup ışıkları': 'Aurora', 'Orman meyvesi': 'Berry',
  'HERKESİN FİKRİ VAR': 'EVERYONE GETS A SAY', 'Kararı birlikte verin.': 'Decide together.',
  'Anket aç, oyları topla; sohbete sticker’larla renk kat.': 'Run a poll, collect votes, and add personality with stickers.',
  'Bu akşam ne oynuyoruz?': 'What are we playing tonight?', '12 oy': '12 votes', 'Uzay macerası': 'Space adventure', 'Bulmaca gecesi': 'Puzzle night', 'sticker zamanı!': 'sticker time!',
  'GÜVENLİ ALAN, SENİN KONTROLÜNDE': 'YOUR SPACE, YOUR CONTROL', 'Gizliliğin sana ait.': 'Your privacy, your choice.',
  'Gizlilik ve güvenlik ayarlarını düzenle; hesabın ve sohbetlerin için tercihlerini belirle.': 'Set your privacy and security preferences for your account and conversations.',
  'Güvenlik merkezi': 'Security center', 'Hesap tercihlerin': 'Account preferences', 'Güvenli mesajlar': 'Safe messages', 'Açık': 'On',
  'Davet tercihleri': 'Invite preferences', 'Seçili kişiler': 'People you choose', 'Çevrimiçi durumunu göster': 'Show online status', 'Kapalı': 'Off',
  'YENİ BİR TOPLULUK, TEK DOKUNUŞ UZAĞINDA': 'A NEW COMMUNITY IS ONE TAP AWAY', 'Yerini bul.': 'Find your place.', 'Sohbete katıl.': 'Join the conversation.',
  'Sunucuları keşfet; davetle ya da bir bağlantıyla yeni topluluklara kolayca katıl.': 'Explore servers and join new communities with an invite or a link.',
  '✦ Keşfet': '✦ Explore', 'Sunucu ara...': 'Search servers...', 'Oyun Molası': 'Game Break', '🎮 Oyun · 1,2 bin üye': '🎮 Gaming · 1.2k members',
  'Keşfet ↗': 'Explore ↗', 'Yaratıcı Köşe': 'Creative Corner', '🎨 Tasarım · 846 üye': '🎨 Design · 846 members', 'Davetle ↗': 'Invite ↗',
  'Gece Radyosu': 'Night Radio', '🎧 Müzik · 2,4 bin üye': '🎧 Music · 2.4k members', 'Bağlantıyla ↗': 'Join by link ↗',
  'BİRLİKTE DAHA GÜZEL': 'BETTER TOGETHER', 'Sohbet için': 'All it takes', 'bir sebep yeter.': 'is a reason to talk.',
  'Oyun ekibini topla, ortak ilgi alanlarını paylaş ya da sadece arkadaşlarına ses ver. Rockly’de her topluluğun kendine ait bir yeri var. 🎧': 'Bring your gaming crew, share what you love, or just catch up with friends. Every community has a home on Rockly. 🎧',
  'Sen de aramıza katıl': 'Join the community', '🎮 Oyun ekibi': '🎮 Gaming crew', '💜 Yakın arkadaşlar': '💜 Close friends', '✨ Senin topluluğun': '✨ Your community',
  'TOPLULUĞUN BÜYÜDÜKÇE': 'AS YOUR COMMUNITY GROWS', 'Yönetmek de': 'Managing it', 'kolaylaşır.': 'gets easier.',
  'İlk davetten yeni üyelere kadar sunucundaki düzen adım adım senin elinde.': 'From the first invite to new members, shape your server every step of the way.',
  'Bir davet gönder': 'Send an invite', 'Arkadaşlarını özel davetle çağır veya sunucunun bağlantısını paylaş.': 'Invite friends directly or share your server link.',
  'Alanını düzenle': 'Set up your space', 'Sohbet ve ses odalarını konulara göre ayır; karşılama kanalını belirle.': 'Organize text and voice rooms by topic and choose a welcome channel.',
  '# genel': '# general', '# tanışma': '# introductions', '◖◗ Oyun odası': '◖◗ Game room',
  'Rolleri dağıt': 'Assign roles', 'Kurucu, yetkili ve üye rollerine uygun erişim ve izinleri tanımla.': 'Set access and permissions for founders, moderators, and members.',
  '✦ Kurucu': '✦ Founder', '◆ Yetkili': '◆ Moderator', '● Üye': '● Member', 'Karşılamayı otomatikleştir': 'Automate welcomes',
  'Yeni üyeleri karşıla, ayrılanları duyur ve günlük işlerini otomasyona bırak.': 'Welcome new members, announce departures, and automate routine tasks.',
  'Hoş geldin, yeni arkadaş!': 'Welcome, new friend!', 'TEK SUNUCU, BİRÇOK BULUŞMA': 'ONE SERVER, MANY HANGOUTS',
  'Herkese göre': 'A room for', 'bir oda var.': 'every kind of moment.',
  'Bir kanal sohbet için, diğeri sesli buluşma için. Konuları birbirine karıştırmadan, herkesin kendine uygun köşesi olsun.': 'One channel for chatting, another for voice. Keep topics tidy and give everyone a corner of their own.',
  'Kendi sunucunu kur': 'Build your server', 'Sunucu kanalları': 'Server channels', '⌄   SOHBET ODALARI': '⌄   TEXT CHANNELS',
  'tanışma-ve-karşılama': 'introductions-and-welcome', 'fotoğraf-galerisi': 'photo-gallery', 'anketler': 'polls', '⌄   SES ODALARI': '⌄   VOICE ROOMS',
  'Oyun odası': 'Game room', '4 kişi': '4 people', 'Müzik molası': 'Music lounge', '2 kişi': '2 people', '18 üye çevrimiçi': '18 members online', '6 sesli': '6 in voice',
  'NEYE İHTİYACIN VARSA': 'WHATEVER BRINGS YOU TOGETHER', 'Senin topluluğun,': 'Your community,', 'senin hikâyen.': 'your story.',
  'EKİBİNİ TOPLA': 'GET THE CREW TOGETHER', 'Oyun arkadaşları': 'Gaming friends', 'Maç öncesi plan yapın, ses odasında buluşun, zaferi sticker’larla kutlayın.': 'Plan your matches, meet in voice, and celebrate every win with stickers.', 'Ses odası': 'Voice room', 'Takım rolleri': 'Team roles',
  'ÜRET VE PAYLAŞ': 'MAKE AND SHARE', 'Yaratıcı topluluklar': 'Creative communities', 'Fotoğrafları paylaşın, fikir alın ve çalışmalarınızı konulara göre kanallarda sergileyin.': 'Share photos, swap feedback, and organize your work in topic-based channels.', 'Medya': 'Media', 'Galeri kanalı': 'Gallery channel',
  'YAKINLARINLA KAL': 'STAY CLOSE', 'Arkadaş grupları': 'Friend groups', 'Özel sohbetlerde konuşun, görüntülü görüşün; küçük anları bile birlikte yaşayın.': 'Chat privately, meet on video, and share even the little moments.', 'Özel sohbet': 'Private chat', 'Görüntülü': 'Video chat',
  'ORTAK İLGİ ALANLARI': 'SHARED INTERESTS', 'Kulüpler ve topluluklar': 'Clubs and communities', 'Üyeleri karşılayın, yetkileri paylaşın ve etkinlikleri anketlerle birlikte planlayın.': 'Welcome members, share responsibilities, and plan events together with polls.', 'Karşılama': 'Welcome', 'Anket': 'Poll',
  'MERAK EDİLENLER': 'GOOD TO KNOW', 'Aklındaki': 'Your', 'sorular.': 'questions.',
  'Rockly’de neler yapabilirim?': 'What can I do on Rockly?',
  'Özel sohbet edebilir, sunucularda metin ve ses odaları açabilir, sesli veya görüntülü konuşabilir, fotoğraf ve medya paylaşabilirsin. Sunucunu kanal, rol, izin, otomasyon, anket ve temalarla kendi tarzına göre düzenleyebilirsin.': 'Chat privately, create text and voice rooms, talk by voice or video, and share photos and media. Make your server your own with channels, roles, permissions, automations, polls, and themes.',
  'Bir topluluğa nasıl katılırım?': 'How do I join a community?', 'Keşfet bölümünden ilgini çeken sunucuları bulabilir veya bir yöneticinin gönderdiği davet ve katılım bağlantısını kullanabilirsin.': 'Find servers that interest you in Explore, or join through an invite or link shared by an admin.',
  'Sunucumu kim yönetebilir?': 'Who can manage my server?', 'Kurucu sunucunun yönetimini üstlenir; yetkili ve moderatörlere belirlediğin izinleri verebilirsin. Üyeler ise kendilerine açtığın kanallara ve özelliklere erişir.': 'The founder manages the server and can grant chosen permissions to admins and moderators. Members can access the channels and features you make available.',
  'Yeni üyelere otomatik karşılama yapılabilir mi?': 'Can new members be welcomed automatically?', 'Evet. Sunucuda karşılama kanalı ayarlayabilir; giriş ve çıkış bildirimlerinin hangi kanalda gösterileceğini seçebilirsin.': 'Yes. Set a welcome channel and choose where join and leave notifications appear.',
  'Uygulamayı nereden indirebilirim?': 'Where can I download the app?', 'En güncel Android sürümü ve yayın notları sayfanın altındaki indirme bölümünde yer alır.': 'The latest Android version and release notes are in the download section at the bottom of this page.',
  'SIRADAKİ SOHBETİ KAÇIRMA': 'DON’T MISS THE NEXT CONVERSATION', 'Rockly’ye': 'Ready to', 'katılmaya hazır mısın?': 'join Rockly?',
  'En son sürümü indir, arkadaşlarınla bağlantı kurmaya hemen başla. 💜': 'Download the latest version and connect with your friends. 💜', 'Sürüm': 'Version', 'Android için indir': 'Download for Android',
  'Android uygulaması · APK': 'Android app · APK', '📢 🎉 Sürüm 4.0 Yayınlandı!': '📢 🎉 Version 4.0 is here!',
  'Güzel sohbetler, güzel insanlarla başlar. 💜': 'Great conversations start with great people. 💜', 'Yukarı çık ↑': 'Back to top ↑',
  'İletişim': 'Contact', 'Çocuk güvenliği': 'Child Safety', 'Hesabı sil': 'Delete Account', 'Kullanım koşulları': 'Terms of Service', 'Gizlilik': 'Privacy', 'Yasal bilgiler': 'Legal information',
  'Sunucular': 'Servers', 'Rockly sohbet ekranı örneği': 'Rockly chat preview', 'Sunucuları keşfet ve topluluğa katıl': 'Explore servers and join a community',
  'Change language': 'Dili değiştir'
};

const textNodes = [];
const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
while (walker.nextNode()) textNodes.push(walker.currentNode);
const originalText = new WeakMap(textNodes.map((node) => [node, node.nodeValue]));
const originalAttributes = new Map();
for (const element of document.querySelectorAll('[aria-label], [alt]')) {
  for (const attribute of ['aria-label', 'alt']) {
    if (element.hasAttribute(attribute)) originalAttributes.set(`${element.tagName}:${attribute}:${element.getAttribute(attribute)}`, { element, attribute, value: element.getAttribute(attribute) });
  }
}

let releaseChangelog = null;

function setLanguage(language, remember = true) {
  const isEnglish = language === 'en';
  document.documentElement.lang = language;
  document.title = isEnglish ? english['Rockly — Sohbetin kendi ritminde'] : 'Rockly — Sohbetin kendi ritminde';
  const description = document.querySelector('meta[name="description"]');
  description.content = isEnglish ? 'Chat with friends, build your community, and make Rockly your own.' : 'Rockly ile arkadaşlarınla sohbet et, topluluğunu kur ve kendi alanını yarat.';
  for (const node of textNodes) {
    const source = originalText.get(node);
    const key = source.trim();
    const translated = isEnglish ? english[key] : undefined;
    node.nodeValue = translated !== undefined ? source.replace(key, translated) : source;
  }
  for (const summaryIcon of document.querySelectorAll('.faq-item summary > span')) {
    summaryIcon.setAttribute('data-symbol', isEnglish ? '+' : '＋');
  }
  for (const item of originalAttributes.values()) {
    if (item.attribute === 'aria-label' && item.value === 'Sunucular') item.element.setAttribute(item.attribute, isEnglish ? 'Servers' : item.value);
    if (item.attribute === 'aria-label' && item.value === 'Rockly sohbet ekranı örneği') item.element.setAttribute(item.attribute, isEnglish ? 'Rockly chat preview' : item.value);
    if (item.attribute === 'aria-label' && item.value === 'Sunucuları keşfet ve topluluğa katıl') item.element.setAttribute(item.attribute, isEnglish ? 'Explore servers and join a community' : item.value);
    if (item.attribute === 'alt') item.element.setAttribute(item.attribute, isEnglish ? 'Friends meeting on a Rockly video call and sharing messages' : item.value);
  }
  languageButton.textContent = isEnglish ? 'TR' : 'EN';
  languageButton.setAttribute('aria-label', isEnglish ? 'Switch to Turkish' : 'Switch to English');
  if (releaseChangelog && releaseNote) releaseNote.textContent = isEnglish && english[releaseChangelog] ? english[releaseChangelog] : releaseChangelog;
  if (remember) localStorage.setItem('rockly-language', language);
}

function detectLanguage() {
  const browserLanguage = (navigator.languages?.[0] || navigator.language || '').toLowerCase();
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  const likelyTurkey = browserLanguage.startsWith('tr') || timezone === 'Europe/Istanbul';
  return likelyTurkey ? 'tr' : 'en';
}

const savedLanguage = localStorage.getItem('rockly-language');
setLanguage(savedLanguage || detectLanguage(), false);
languageButton.addEventListener('click', () => {
  setLanguage(document.documentElement.lang === 'tr' ? 'en' : 'tr');
});

fetch('version.json')
  .then((response) => {
    if (!response.ok) throw new Error('Release info unavailable.');
    return response.json();
  })
  .then((release) => {
    downloadLink.href = release.downloadUrl;
    versionName.textContent = release.versionName;
    releaseChangelog = release.changelog;
    releaseNote.textContent = document.documentElement.lang === 'en' && english[release.changelog]
      ? english[release.changelog]
      : release.changelog;
  })
  .catch(() => {
    releaseNote.hidden = true;
  });

const animatedSections = document.querySelectorAll('.feature-card, .moment-card, .showcase-visual-card, .workflow-card, .use-card, .room-board, .faq-item, .community-card, .join-card, .download-card');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      currentObserver.unobserve(entry.target);
    });
  }, { threshold: 0.14 });

  animatedSections.forEach((section) => observer.observe(section));
} else {
  animatedSections.forEach((section) => section.classList.add('is-visible'));
}
