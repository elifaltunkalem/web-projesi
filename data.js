// SideQuest ortak veri katmanı (ana site ve yönetim paneli bu dosyayı kullanır)
const QUEST_KEY = 'sidequest_quests';
const NEXT_ID_KEY = 'sidequest_next_id';

const CATEGORIES = {
  social: 'Sosyal',
  explore: 'Keşif',
  creative: 'Yaratıcı',
  mind: 'Zihin & Beden'
};

const DEFAULT_QUESTS = [
  { id: 1, title: "Bilinmeyen Sokak", desc: "Bugün eve veya okula giderken her zaman kullandığın yolu bırak, hiç girmediğin bir sokaktan yürü.", category: "explore", xp: 40, status: "aktif", createdAt: "2026-12-01T10:00:00" },
  { id: 2, title: "Görünmez Kahraman", desc: "Bugün karşılaştığın bir hizmet çalışanına (kurye, güvenlik, temizlik görevlisi) göz teması kurarak içten bir teşekkür et.", category: "social", xp: 35, status: "aktif", createdAt: "2026-12-01T10:05:00" },
  { id: 3, title: "Analog 30 Dakika", desc: "Telefonunu başka bir odaya bırak; 30 dakika boyunca sadece bir kitap oku, çizim yap ya da camdan dışarıyı izle.", category: "mind", xp: 50, status: "aktif", createdAt: "2026-12-01T10:10:00" },
  { id: 4, title: "Mikro Fotoğrafçılık", desc: "Çevrende normalde kimsenin fark etmediği, ilginç dokusu veya ışığı olan 1 adet detay fotoğrafı çek.", category: "creative", xp: 30, status: "aktif", createdAt: "2026-12-01T10:15:00" },
  { id: 5, title: "Eski Dost Sinyali", desc: "En az 6 aydır konuşmadığın bir arkadaşına hiçbir çıkar gütmeden 'Aklıma geldin, nasılsın?' mesajı at.", category: "social", xp: 45, status: "aktif", createdAt: "2026-12-01T10:20:00" },
  { id: 6, title: "Kafe Dedektifi", desc: "Daha önce hiç gitmediğin küçük bir esnaf çaycısına veya bağımsız bir kafeye oturup en sade içeceği sipariş et.", category: "explore", xp: 40, status: "aktif", createdAt: "2026-12-01T10:25:00" },
  { id: 7, title: "Cümle Avcısı", desc: "Rastgele açtığın bir kitabın 42. sayfasındaki ilk cümleyi bugünün mottosu olarak not defterine yaz.", category: "creative", xp: 25, status: "aktif", createdAt: "2026-12-01T10:30:00" }
];

function cloneDefaults() {
  return JSON.parse(JSON.stringify(DEFAULT_QUESTS));
}

// Görevleri localStorage'dan oku. Hiç kayıt yoksa ilk kez varsayılanları yükle.
function loadQuests() {
  let data;
  try {
    const raw = localStorage.getItem(QUEST_KEY);
    if (raw === null) {
      data = cloneDefaults();
      saveQuests(data);
    } else {
      data = JSON.parse(raw);
      if (!Array.isArray(data)) data = cloneDefaults();
    }
  } catch (e) {
    data = cloneDefaults();
  }
  return data.map(q => ({ ...q, categoryName: CATEGORIES[q.category] || q.category }));
}

function saveQuests(list) {
  const clean = list.map(({ categoryName, ...rest }) => rest);
  try {
    localStorage.setItem(QUEST_KEY, JSON.stringify(clean));
  } catch (e) {
    console.error('Kayıt yapılamadı:', e);
  }
}

// Benzersiz ID üret (silinen ID'ler tekrar kullanılmaz)
function getNextId(list) {
  let stored = 0;
  try { stored = parseInt(localStorage.getItem(NEXT_ID_KEY), 10) || 0; } catch (e) {}
  const maxId = list.reduce((m, q) => Math.max(m, q.id), 0);
  const next = Math.max(stored, maxId + 1);
  try { localStorage.setItem(NEXT_ID_KEY, String(next + 1)); } catch (e) {}
  return next;
}

function resetQuests() {
  try {
    localStorage.removeItem(QUEST_KEY);
    localStorage.removeItem(NEXT_ID_KEY);
  } catch (e) {}
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}
