// Project content. Each text field is [Turkish, English].
export const PROJECTS = [
  {
    id: "hangieasy", repo: "hangieasy-game", name: "HangiEasy", url: "https://www.hangieasy.com", state: ["Yayında", "Live"],
    role: ["Kurucu ve geliştirici", "Founder and developer"],
    line: ["Bilgi yarışması, turnuva ve canlı oda oyunlarını tek platformda toplayan site.", "One platform for quizzes, tournaments and live room games."],
    stack: ["Python", "Flask", "Socket.IO", "PostgreSQL", "Stripe"],
    image: "assets/he_hero.jpg", tone: "#1a1230",
    flow: [["Tarayıcı", "Browser"], ["Flask", "Flask"], ["Socket.IO odaları", "Socket.IO rooms"], ["PostgreSQL", "PostgreSQL"]],
    about: ["15'ten fazla oyun modu, 100'den fazla test, haftalık ligler ve site içi para birimi var. Yayıncılar oda açar, izleyiciler telefondan aynı anda oy verir.", "It has 15+ game modes, 100+ quizzes, weekly leagues and an in-site currency. Streamers open a room and viewers vote together from their phones."],
    notes: [
      [["Tek şema, 15+ mod", "One schema, 15+ modes"], ["Turnuva, kör sıralama, sesli quiz ve harita modları aynı veri modeli üzerinde çalışır.", "Brackets, blind ranking, audio quizzes and maps all run on the same data model."]],
      [["Canlı odalar", "Live rooms"], ["Oda koduyla katılım ve eşzamanlı oylama WebSocket üzerinden akar.", "Joining by room code and simultaneous voting run over WebSockets."]],
      [["Kötüye kullanım koruması", "Abuse protection"], ["Hız sınırı, CSRF koruması ve günlük 250 XP tavanı.", "Rate limiting, CSRF protection and a daily cap of 250 XP."]],
      [["Zamanlanmış işler", "Scheduled jobs"], ["Dağıtım, günlük bildirim ve haftalık e-posta GitHub Actions ile çalışır.", "Deploys, daily notifications and the weekly email run on GitHub Actions."]],
    ],
    gallery: ["assets/he_milyoner.jpg", "assets/he_turkey_map.jpg", "assets/he_omubumu.jpg", "assets/he_korsiralama.jpg"],
    links: [["hangieasy.com", "https://www.hangieasy.com"], [["81 il haritası", "81-province map"], "https://www.hangieasy.com/guess-turkey"], ["GitHub", "https://github.com/onurcakal0/hangieasy-game"]],
  },
  {
    id: "oltvia", repo: "oltvia-new-proje", name: "OLTVIA", state: ["Geliştiriliyor", "In development"],
    role: ["Muhammet Taha Altun ile kurucu ortak", "Co-founder with Muhammet Taha Altun"],
    line: ["Okulların verisini birbirinden ayıran, yapay zekâ destekli eğitim SaaS'ı.", "An AI-assisted education SaaS that keeps every school's data separate."],
    stack: ["FastAPI", "PostgreSQL", "Redis", "Next.js", "Docker"],
    scene: "tenants", tone: "#0b1c2c",
    flow: [["Next.js", "Next.js"], ["JWT ve rol kontrolü", "JWT and role check"], ["FastAPI modülleri", "FastAPI modules"], ["PostgreSQL, satır güvenliği", "PostgreSQL, row security"]],
    about: ["Öğrenci, öğretmen, veli ve okul idaresi aynı sistemde kendi ekranını görür. Bir okul, başka bir okulun tek satırına bile erişemez.", "Students, teachers, parents and school staff each get their own view of one system. No school can read a single row of another's."],
    notes: [
      [["Kiracı izolasyonu", "Tenant isolation"], ["Ayrım yalnızca kodda değil: PostgreSQL satır düzeyi güvenlik kurallarıyla da korunur.", "Separation is not only in code: PostgreSQL row-level security rules back it up."]],
      [["Testler", "Tests"], ["Kiracı izolasyonu, rol yetkileri ve alan şifreleme için ayrı testler var.", "Tenant isolation, role permissions and field encryption each have their own tests."]],
      [["Asenkron backend", "Async backend"], ["FastAPI ve asyncpg; şema değişiklikleri Alembic ile sürümlenir.", "FastAPI with asyncpg; schema changes are versioned with Alembic."]],
      [["Monorepo", "Monorepo"], ["Backend ve web tek depoda, Docker Compose ile ayağa kalkar.", "Backend and web share one repository and start with Docker Compose."]],
    ],
    links: [["GitHub", "https://github.com/onurcakal0/oltvia-new-proje"]],
  },
  {
    id: "gate", repo: "gateacademy", hideLanguages: true, // the public repo is an older build than the live site
    name: "Gate Academy", url: "https://gateacademy.study", state: ["Yayında", "Live"],
    role: ["Ülvi Quluzadə için geliştirdim", "Built for Ülvi Quluzadə"],
    line: ["Bakü'deki tasarım akademisi için kaydırdıkça ilerleyen bir tanıtım sitesi.", "A scroll-driven site for a design academy in Baku."],
    stack: ["JavaScript", "GSAP", "WebGL", "HTML", "CSS"],
    image: "assets/gateacademy_2026.webp", tone: "#0c1c4a",
    flow: [["Kaydırma", "Scroll"], ["GSAP zaman çizelgesi", "GSAP timeline"], ["WebGL gökyüzü", "WebGL sky"], ["Kayıt formu", "Sign-up form"]],
    about: ["Grafik, motion ve UI/UX programlarını anlatır, ziyaretçiyi deneme dersine kaydeder.", "It presents the graphic, motion and UI/UX programs and signs visitors up for a trial lesson."],
    notes: [
      [["Kaydırma hikâyesi", "Scroll story"], ["Açılış sahnesi kaydırmaya bağlı tek bir zaman çizelgesinde ilerler.", "The opening scene advances on a single timeline tied to scroll."]],
      [["Geç yükleme", "Lazy start"], ["WebGL gökyüzü ancak bölüm yaklaşınca kurulur; ilk açılış yavaşlamaz.", "The WebGL sky is built only as its section approaches, so first load stays fast."]],
    ],
    links: [["gateacademy.study", "https://gateacademy.study"]],
  },
  {
    id: "hangihikaye", repo: "aivideootomasyonu", name: "Hangi Hikaye", url: "https://www.youtube.com/@HangiHikaye0", state: ["Yayında", "Live"],
    role: ["Tek başıma geliştirdim", "Solo project"],
    line: ["Kendi dizisini yazan, seslendiren ve yayınlayan video otomasyonu.", "A video pipeline that writes, voices and publishes its own series."],
    stack: ["TypeScript", "Remotion", "React", "Zod", "ElevenLabs"],
    image: "assets/hangihikaye-thumb.png", tone: "#101014",
    flow: [["Araştırma", "Research"], ["Sezon planı", "Season plan"], ["Senaryo", "Script"], ["Ses", "Voice"], ["Video", "Video"], ["Yayın", "Publish"]],
    about: ["Günde iki kez, 12:00 ve 20:00'de yeni bölüm üretir. Stok görüntü yok: karakterleri, mekânları ve efektleri kod çizer.", "It produces a new episode twice a day, at 12:00 and 20:00. There is no stock footage: code draws the characters, places and effects."],
    notes: [
      [["Kendini düzelten senaryo", "Self-correcting script"], ["Kurallara uymayan senaryo modele geri gider, en fazla üç deneme yapılır.", "A script that breaks the rules goes back to the model, for at most three attempts."]],
      [["Ses ile kurgu", "Edited by voice"], ["Altyazı ve sahne süreleri üretilen sesten hesaplanır.", "Subtitle and scene timings are computed from the generated audio."]],
      [["Tekrar güvenliği", "Safe to rerun"], ["Aynı yayın saati iki kez işlenmez, yarıda kalan yayın hazır videodan sürer.", "A slot is never processed twice, and an interrupted publish resumes from the finished video."]],
    ],
    links: [["YouTube", "https://www.youtube.com/@HangiHikaye0"], ["Instagram", "https://www.instagram.com/hangihikaye"], ["TikTok", "https://www.tiktok.com/@hangihikaye6"], ["GitHub", "https://github.com/onurcakal0/aivideootomasyonu"]],
  },
  {
    id: "komplike", repo: "komplikefutbolaifactory", name: "Komplike Futbol", url: "https://www.hangieasy.com/komplike-futbol", state: ["Yayında", "Live"],
    role: ["Üretim hattını geliştirdim", "Built the production pipeline"],
    line: ["Maç verisini forma girersin, seslendirilmiş dikey video çıkar.", "Enter the match data in a form and get a voiced vertical video."],
    stack: ["TypeScript", "Remotion", "Flask", "ElevenLabs"],
    scene: "pitch", tone: "#0c2a1c",
    flow: [["Web paneli", "Web panel"], ["İş kuyruğu", "Job queue"], ["Şablon metin", "Template script"], ["Ses", "Voice"], ["1080×1920 video", "1080×1920 video"]],
    about: ["Ekip üyesi maçı girer; servis metni yazar, seslendirir, videoyu ve kapağı üretir. Dört lig için ayrı tema var.", "A team member enters the match; the service writes the script, voices it and renders the video and cover. Four leagues have their own theme."],
    notes: [
      [["Uydurma rakam yok", "No invented numbers"], ["Metin yalnızca girilen veriden, şablonla kurulur.", "The script is built from templates using only the entered data."]],
      [["Arka plan işçisi", "Background worker"], ["Üretim bilgisayarı kuyruktaki yeni işi kendisi alır.", "The render machine picks up new jobs from the queue by itself."]],
      [["Rol bazlı panel", "Role-based panel"], ["Ekip üyeleri ve tahminciler ayrı yetkilerle girer.", "Team members and tipsters sign in with separate permissions."]],
    ],
    links: [[["Proje sayfası", "Project page"], "https://www.hangieasy.com/komplike-futbol"], ["GitHub", "https://github.com/onurcakal0/komplikefutbolaifactory"]],
  },
];

// Small looping pixel scenes for the projects that have no public screen to show.
export function startScene(canvas, kind) {
  const W = 160, H = 100, c = canvas.getContext("2d");
  canvas.width = W; canvas.height = H;
  const box = (x, y, w, h, col) => { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), w, h); };
  const frame = (x, y, w, h, col) => { box(x, y, w, 1, col); box(x, y + h - 1, w, 1, col); box(x, y, 1, h, col); box(x + w - 1, y, 1, h, col); };

  const scenes = {
    // three schools, each talking only to its own rows
    tenants(t) {
      box(0, 0, W, H, "#0b1c2c");
      ["#ffb547", "#e8649c", "#6fc3d6"].forEach((col, i) => {
        const x = 16 + i * 46;
        for (let r = 0; r < 7; r++) box(x + 17 - r * 2, 18 + r, r * 4 + 2, 1, col);
        box(x + 2, 25, 32, 17, "#17324a");
        for (let k = 0; k < 4; k++) box(x + 6 + k * 7, 29, 3, 4, (Math.floor(t * 2) + k + i) % 5 ? col : "#0b1c2c");
        box(x + 15, 35, 6, 7, "#0b1c2c");
        for (let y = 45; y < 66; y += 4) box(x + 17, y, 1, 2, "#2a4d6b");
        const phase = (t * 0.55 + i * 0.31) % 1, down = phase < 0.5, p = down ? phase * 2 : 2 - phase * 2;
        box(x + 16, 43 + p * 21, 3, 3, col);
        frame(x + 2, 68, 32, 21, "#2a4d6b");
        for (let r = 0; r < 4; r++) {
          const active = !down && Math.floor(t * 0.55 + i * 0.31) % 4 === r;
          box(x + 5, 71 + r * 4, 26, 2, active ? col : "#17324a");
        }
        if (i < 2) for (let y = 14; y < 92; y += 4) box(x + 40, y, 1, 2, "#35597a");
      });
    },
    // a passing move that ends in the net
    pitch(t) {
      for (let i = 0; i < 8; i++) box(i * 20, 0, 20, H, i % 2 ? "#14502f" : "#175a35");
      const line = "#8fc7a3";
      frame(8, 8, 144, 84, line); box(80, 8, 1, 84, line);
      frame(8, 28, 22, 44, line); frame(130, 28, 22, 44, line);
      for (let a = 0; a < 44; a++) box(80 + Math.cos((a / 44) * 6.283) * 14, 50 + Math.sin((a / 44) * 6.283) * 14, 1, 1, line);
      box(152, 41, 4, 18, "#dfe9e2");
      const path = [[22, 50], [48, 26], [74, 60], [98, 32], [122, 56], [153, 48]];
      const s = (t * 0.8) % (path.length + 0.6), k = Math.min(path.length - 2, Math.floor(s)), f = Math.min(1, s - k);
      const e = 1 - (1 - f) ** 2, bx = path[k][0] + (path[k + 1][0] - path[k][0]) * e, by = path[k][1] + (path[k + 1][1] - path[k][1]) * e;
      path.slice(0, 5).forEach(([x, y], i) => {
        const sway = Math.sin(t * 2 + i) * 1.5;
        box(x - 4, y - 3 + sway, 3, 3, "#f3c9a0"); box(x - 5, y + sway, 5, 5, "#ffb547"); box(x - 5, y + 5 + sway, 2, 3, "#0c2a1c"); box(x - 2, y + 5 + sway, 2, 3, "#0c2a1c");
      });
      [[62, 40], [88, 52], [112, 40], [146, 49]].forEach(([x, y], i) => {
        const sway = Math.sin(t * 1.6 + i * 2) * 3;
        box(x - 1, y - 3 + sway, 3, 3, "#f3c9a0"); box(x - 2, y + sway, 5, 5, "#e8649c"); box(x - 2, y + 5 + sway, 2, 3, "#0c2a1c"); box(x + 1, y + 5 + sway, 2, 3, "#0c2a1c");
      });
      box(bx, by, 3, 3, "#fff");
    },
  };

  let visible = false, last = 0;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const loop = (now) => {
    if (!visible) return;
    if (now - last > 60) { last = now; scenes[kind](now / 1000); }
    requestAnimationFrame(loop);
  };
  scenes[kind](1.4);
  if (!still) new IntersectionObserver(([e]) => { const was = visible; visible = e.isIntersecting; if (visible && !was) requestAnimationFrame(loop); }).observe(canvas);
}
