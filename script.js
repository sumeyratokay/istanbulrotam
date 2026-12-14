/* ===== 1. VERİ: GEZİLECEK YERLER ===== */
/* Her yer bir "nesne"dir. Yeni yer eklemek için listeye bir satır eklemeniz yeterli. */
const yerler = [
  { ad: "Ayasofya", ilce: "Fatih", kategori: "Tarihi", emoji: "🕌",
    aciklama: "537 yılında tamamlanan dev kubbesiyle İstanbul'un en tanınmış yapılarından biri." },
  { ad: "Topkapı Sarayı", ilce: "Fatih", kategori: "Tarihi", emoji: "🏰",
    aciklama: "Osmanlı padişahlarının yaklaşık dört yüzyıl yönetim merkezi olan saray." },
  { ad: "Sultanahmet Camii", ilce: "Fatih", kategori: "Tarihi", emoji: "🕌",
    aciklama: "17. yüzyılda yapılan, içindeki mavi çinilerle Mavi Cami diye bilinen yapı." },
  { ad: "Yerebatan Sarnıcı", ilce: "Fatih", kategori: "Tarihi", emoji: "🏛️",
    aciklama: "Bizans döneminden kalan, yüzlerce sütunlu yeraltı su deposu." },
  { ad: "Kapalıçarşı", ilce: "Fatih", kategori: "Çarşı", emoji: "🛍️",
    aciklama: "15. yüzyıldan beri açık olan, dünyanın en büyük kapalı çarşılarından biri." },
  { ad: "Mısır Çarşısı", ilce: "Eminönü", kategori: "Çarşı", emoji: "🌶️",
    aciklama: "Baharat, lokum, kuru yemiş ve çay almak için en güzel duraklardan biri." },
  { ad: "Galata Kulesi", ilce: "Beyoğlu", kategori: "Manzara", emoji: "🗼",
    aciklama: "14. yüzyılda Cenevizliler tarafından yapılan kule, şehri yukarıdan izlemenizi sağlar." },
  { ad: "Kız Kulesi", ilce: "Üsküdar", kategori: "Manzara", emoji: "⛵",
    aciklama: "Boğaz'ın girişindeki küçük adada duran, İstanbul'un simgelerinden biri." },
  { ad: "Çamlıca Tepesi", ilce: "Üsküdar", kategori: "Manzara", emoji: "🌇",
    aciklama: "Şehrin en yüksek noktalarından biri; Boğaz ve iki yaka buradan görülür." },
  { ad: "Emirgan Korusu", ilce: "Sarıyer", kategori: "Doğa", emoji: "🌷",
    aciklama: "Nisan ayındaki lale festivaliyle ünlü, yürüyüş için ideal bir park." },
  { ad: "Balat", ilce: "Fatih", kategori: "Semt", emoji: "🏘️",
    aciklama: "Renkli evleri, dar sokakları ve kafeleriyle fotoğraf çekmek için güzel bir semt." },
  { ad: "İstiklal Caddesi", ilce: "Beyoğlu", kategori: "Semt", emoji: "🚋",
    aciklama: "Nostaljik tramvayı, kitapçıları ve yemek seçenekleriyle şehrin en canlı caddesi." }
];


/* ===== 2. DURUM DEĞİŞKENLERİ ===== */
let seciliKategori = "Tümü";   // hangi filtre seçili?
let aramaMetni = "";           // arama kutusuna ne yazıldı?

// Favoriler tarayıcıda saklanır; sayfa yenilense de kaybolmaz
let favoriler = JSON.parse(localStorage.getItem("favoriler")) || [];

const yerListesi = document.getElementById("yerListesi");
const bosMesaj = document.getElementById("bosMesaj");


/* ===== 3. KARTLARI EKRANA ÇİZME ===== */
function kartlariCiz() {
  // Listeyi seçili kategoriye ve arama metnine göre süz
  const gosterilecek = yerler.filter(yer => {
    const kategoriUygun =
      seciliKategori === "Tümü" ||
      (seciliKategori === "Favoriler" && favoriler.includes(yer.ad)) ||
      yer.kategori === seciliKategori;

    const aramaUygun = yer.ad.toLowerCase().includes(aramaMetni.toLowerCase());
    return kategoriUygun && aramaUygun;
  });

  // Her yer için bir kart (HTML) üret
  yerListesi.innerHTML = gosterilecek.map(yer => {
    const favoriMi = favoriler.includes(yer.ad);
    return `
      <article class="kart" data-kategori="${yer.kategori}">
        <div class="kart__ust">${yer.emoji}</div>
        <div class="kart__govde">
          <span class="kart__meta">${yer.kategori} · ${yer.ilce}</span>
          <h3>${yer.ad}</h3>
          <p>${yer.aciklama}</p>
          <button class="favori-btn ${favoriMi ? "is-active" : ""}" data-ad="${yer.ad}">
            ${favoriMi ? "❤ Favorilerde" : "♡ Favoriye ekle"}
          </button>
        </div>
      </article>`;
  }).join("");

  // Sonuç yoksa bilgi mesajını göster
  bosMesaj.hidden = gosterilecek.length > 0;
  document.getElementById("favoriSayisi").textContent = favoriler.length;
}


/* ===== 4. FİLTRE, ARAMA VE FAVORİ OLAYLARI ===== */
// Kategori düğmeleri
document.getElementById("kategoriler").addEventListener("click", (olay) => {
  const dugme = olay.target.closest(".chip");
  if (!dugme) return;

  document.querySelectorAll(".chip").forEach(c => c.classList.remove("is-active"));
  dugme.classList.add("is-active");

  seciliKategori = dugme.dataset.kategori;
  kartlariCiz();
});

// Arama kutusu: her tuş vuruşunda listeyi güncelle
document.getElementById("arama").addEventListener("input", (olay) => {
  aramaMetni = olay.target.value;
  kartlariCiz();
});

// Favori düğmeleri (kartlar sonradan oluştuğu için listeyi dinliyoruz)
yerListesi.addEventListener("click", (olay) => {
  const dugme = olay.target.closest(".favori-btn");
  if (!dugme) return;

  const ad = dugme.dataset.ad;
  if (favoriler.includes(ad)) {
    favoriler = favoriler.filter(f => f !== ad);  // varsa çıkar
  } else {
    favoriler.push(ad);                           // yoksa ekle
  }
  localStorage.setItem("favoriler", JSON.stringify(favoriler));
  kartlariCiz();
});

// Sayfa ilk açıldığında çalışsın
document.getElementById("yerSayisi").textContent = yerler.length;
kartlariCiz();


/* ===== 5. KOYU / AÇIK TEMA ===== */
const temaDugmesi = document.getElementById("temaDugmesi");

function temaUygula(tema) {
  document.documentElement.setAttribute("data-theme", tema);
  temaDugmesi.textContent = tema === "dark" ? "☀️" : "🌙";
  temaDugmesi.setAttribute("aria-label", tema === "dark" ? "Açık temaya geç" : "Koyu temaya geç");
  localStorage.setItem("tema", tema);
}

temaUygula(localStorage.getItem("tema") || "light");

temaDugmesi.addEventListener("click", () => {
  const simdiki = document.documentElement.getAttribute("data-theme");
  temaUygula(simdiki === "dark" ? "light" : "dark");
});


/* ===== 6. MOBİL MENÜ ===== */
const menuDugmesi = document.getElementById("menuDugmesi");
const menu = document.getElementById("menu");

menuDugmesi.addEventListener("click", () => {
  const acik = menu.classList.toggle("is-open");
  menuDugmesi.setAttribute("aria-expanded", acik);
});

menu.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    menu.classList.remove("is-open");
    menuDugmesi.setAttribute("aria-expanded", false);
  });
});


/* ===== 7. SEKMELER ===== */
const sekmeler = document.querySelectorAll(".tab");
const paneller = document.querySelectorAll(".panel");

sekmeler.forEach(sekme => {
  sekme.addEventListener("click", () => {
    sekmeler.forEach(s => s.classList.remove("is-active"));
    paneller.forEach(p => p.classList.remove("is-active"));

    sekme.classList.add("is-active");
    document.getElementById(sekme.dataset.hedef).classList.add("is-active");
  });
});


/* ===== 8. FORM DOĞRULAMA ===== */
const form = document.getElementById("form");

// Bir alanı kontrol eder; hata varsa mesaj yazar ve false döndürür
function alaniKontrolEt(id, kontrol, hataMesaji) {
  const alan = document.getElementById(id);
  const hataYeri = document.getElementById(id + "-hata");
  const gecerli = kontrol(alan.value.trim());

  alan.classList.toggle("gecersiz", !gecerli);
  hataYeri.textContent = gecerli ? "" : hataMesaji;
  return gecerli;
}

form.addEventListener("submit", (olay) => {
  olay.preventDefault(); // sayfanın yenilenmesini engelle

  const adTamam = alaniKontrolEt("ad", d => d.length >= 2, "Lütfen adınızı yazın.");
  const epostaTamam = alaniKontrolEt("eposta", d => /^\S+@\S+\.\S+$/.test(d), "Geçerli bir e-posta yazın.");
  const mesajTamam = alaniKontrolEt("mesaj", d => d.length >= 10, "Mesaj en az 10 karakter olmalı.");

  const basari = document.getElementById("basari");
  if (adTamam && epostaTamam && mesajTamam) {
    basari.textContent = "Öneriniz alındı. Teşekkürler!";
    form.reset();
  } else {
    basari.textContent = "";
  }
});
