// Project content. Text is [Turkish, English]; a plain string is the same in both.
export const PROJECTS = [
  {
    id: "hangieasy",
    repo: "hangieasy-game",
    name: "HangiEasy",
    logo: "/assets/logo-hangieasy.webp",
    state: ["Yayında", "Live"],
    role: ["Kurucu ve geliştirici", "Founder and developer"],
    lead: [
      "Bilgi yarışması, turnuva ve canlı oda oyunlarını tek platformda toplayan site.",
      "One platform for quizzes, tournaments and live room games.",
    ],
    about: [
      "Kim HE-Coin'er Olmak İster?'den 81 il haritasına, O mu Bu mu? turnuvalarından Boss Arenası'na kadar uzanan bir oyun ekosistemi. Kullanıcı testini kendisi hazırlar, arkadaşlarıyla oda açar, haftalık ligde yarışır.",
      "A game ecosystem that runs from Who Wants to Be a HE-Coiner? to an 81-province map, This or That? brackets and a Boss Arena. Players make their own quizzes, open rooms with friends and compete in a weekly league.",
    ],
    facts: [
      ["15+", ["oyun modu", "game modes"]],
      ["100+", ["test ve özel oyun", "quizzes and mini-games"]],
      ["81", ["il, canlı SVG harita", "provinces on a live SVG map"]],
      ["TR/EN", ["iki dil", "two languages"]],
    ],
    pointsTitle: ["Oyunlar", "Games"],
    points: [
      [
        ["Milyoner", "Millionaire"],
        [
          "15 soru, 3 joker, 2 güvenlik barajı, 30 saniyelik geri sayım ve çekilme seçeneği.",
          "15 questions, 3 lifelines, 2 safe levels, a 30-second countdown and the option to walk away.",
        ],
      ],
      [
        ["Turnuva ve sıralama", "Brackets and ranking"],
        [
          "O mu Bu mu?'da 48 adaya kadar eleme ve anlık oy yüzdeleri. Kör Sıralama ve Piksel Avcısı.",
          "Up to 48 contenders in This or That? with live vote shares. Blind Ranking and Pixel Hunter.",
        ],
      ],
      [
        ["Harita ve günlük bulmaca", "Maps and daily puzzles"],
        [
          "81 il ve dünya haritası, Wordle, Passaparola, Dörtlü Gruplar, Kariyer Yolu.",
          "81 provinces and the world map, Wordle, Passaparola, Connections, Career Path.",
        ],
      ],
      [
        ["Lig ve ekonomi", "League and economy"],
        [
          "Bronzdan Elmasa haftalık lig, HE-Coin mağazası, unvanlar, Boss Arenası.",
          "A weekly league from Bronze to Diamond, the HE-Coin store, titles and the Boss Arena.",
        ],
      ],
    ],
    stepsTitle: ["Mühendislik", "Engineering"],
    steps: [
      [
        ["Tek şema, çok oyun", "One schema, many games"],
        [
          "15'ten fazla mekanik aynı veri modeli üzerinde çalışır.",
          "More than 15 mechanics run on the same data model.",
        ],
      ],
      [
        ["Canlı yayıncı odaları", "Live streamer rooms"],
        [
          "Oda koduyla girilir, oylar Socket.IO üzerinden eşzamanlı akar.",
          "Viewers join by room code and votes flow live over Socket.IO.",
        ],
      ],
      [
        ["Kötüye kullanım koruması", "Abuse protection"],
        [
          "Hız sınırı, CSRF koruması ve günlük 250 XP tavanı.",
          "Rate limiting, CSRF protection and a daily cap of 250 XP.",
        ],
        "https://github.com/onurcakal0/hangieasy-game/blob/cd9c11440753f1b31f3c342cd47c6bcf6ae603e9/app.py#L70-L83",
      ],
      [
        ["Zamanlanmış işler", "Scheduled jobs"],
        [
          "Dağıtım, günlük bildirim ve haftalık e-posta GitHub Actions ile çalışır.",
          "Deploys, daily notifications and the weekly email run on GitHub Actions.",
        ],
        "https://github.com/onurcakal0/hangieasy-game/blob/cd9c11440753f1b31f3c342cd47c6bcf6ae603e9/.github/workflows/haftalik-eposta.yml",
      ],
      [
        ["Gömülebilir testler", "Embeddable quizzes"],
        ["Testler başka sitelere iframe ile eklenir.", "Quizzes can be added to other sites with an iframe."],
      ],
      [
        ["Açık veri merkezi", "Public data hub"],
        [
          "Test sonuçları anonim istatistiğe dönüşür: Türkiye Ne Kadar Biliyor?",
          "Results become anonymous statistics: How Much Does Turkey Know?",
        ],
      ],
    ],
    shots: [
      [
        "/assets/he_hero.jpg",
        [
          "HangiEasy ana sayfası: üstte öne çıkan testler, altında Kim HE-Coin'er Olmak İster? oyunu.",
          "HangiEasy home page with featured quizzes and the Who Wants to Be a HE-Coiner? game below.",
        ],
      ],
      [
        "/assets/he_milyoner.jpg",
        [
          "Milyoner oyununun ilk sorusu: dört şık, üç joker ve 30 saniyelik sayaç.",
          "First question of the millionaire game: four answers, three lifelines and a 30-second timer.",
        ],
      ],
      [
        "/assets/he_turkey_map.jpg",
        [
          "81 il haritası oyunu: bulunan üç il yeşil, oyuncu Antalya yazıyor.",
          "The 81-province map game: three found provinces in green while the player types Antalya.",
        ],
      ],
      [
        "/assets/he_omubumu.jpg",
        [
          "O mu Bu mu? turnuvası: 2026 Dünya Kupası için iki ülke bayrağı karşı karşıya.",
          "A This or That? bracket with two national flags facing off for the 2026 World Cup.",
        ],
      ],
    ],
    spec: [
      ["Backend", "Python, Flask, SQLAlchemy"],
      [["Veritabanı", "Database"], "PostgreSQL, Supabase"],
      [["Gerçek zamanlı", "Real time"], "Flask-SocketIO, gevent"],
      [
        ["Bildirim", "Notifications"],
        ["Web Push, e-posta", "Web Push, email"],
      ],
      [["Ödeme", "Payments"], "Stripe"],
      [["Güvenlik", "Security"], "Flask-WTF, Flask-Limiter"],
      [["Arayüz", "Interface"], "HTML, CSS, JavaScript, SVG"],
    ],
    links: [
      ["hangieasy.com", "https://www.hangieasy.com"],
      [["Milyoner oyna", "Play Millionaire"], "https://www.hangieasy.com/kim-he-coiner-olmak-ister"],
      [["81 il haritası", "81-province map"], "https://www.hangieasy.com/guess-turkey"],
      [["Haftalık lig", "Weekly league"], "https://www.hangieasy.com/lig"],
      [["Türkiye verileri", "Turkey data"], "https://www.hangieasy.com/turkiye-ne-kadar-biliyor"],
      ["GitHub", "https://github.com/onurcakal0/hangieasy-game"],
    ],
  },
  {
    // Kept short on purpose: product and technical details are not public yet.
    id: "oltvia",
    name: "OLTVIA",
    logo: "/assets/logo-oltvia.webp",
    state: ["Geliştiriliyor", "In development"],
    role: ["Muhammet Taha Altun ile kurucu ortak", "Co-founder with Muhammet Taha Altun"],
    lead: ["Yapay zekâ destekli yeni nesil eğitim platformu.", "A next-generation education platform with AI."],
    about: [
      "En çok güvendiğim girişimim. Ayrıntılar şimdilik bizde.",
      "The startup I believe in most. The details stay with us for now.",
    ],
  },
  {
    id: "gate",
    repo: "gateacademy",
    hideLanguages: true, // the public repo is an older build than the live site
    name: "Gate Academy",
    logo: "/assets/logo-gate.svg",
    state: ["Yayında", "Live"],
    role: ["Ülvi Quluzadə için geliştirdim", "Built for Ülvi Quluzadə"],
    lead: [
      "Bakü'deki tasarım akademisi için kaydırdıkça ilerleyen bir tanıtım sitesi.",
      "A scroll-driven site for a design academy in Baku.",
    ],
    about: [
      "Akademi grafik, motion ve UI/UX tasarımı yapay zekâ araçlarıyla birlikte öğretiyor. Site programları anlatır, öğrenci işlerini sergiler ve ziyaretçiyi ücretsiz deneme dersine kaydeder.",
      "The academy teaches graphic, motion and UI/UX design together with AI tools. The site presents the programs, shows student work and signs visitors up for a free trial lesson.",
    ],
    facts: [
      ["3", ["eğitim programı", "programs"]],
      ["4", ["aylık eğitim yolu", "month learning path"]],
      ["WebGL", ["hareketli gökyüzü", "animated sky"]],
      ["GSAP", ["kaydırma hikâyesi", "scroll story"]],
    ],
    pointsTitle: ["Sitede ne var", "What the site covers"],
    points: [
      [
        ["Programlar", "Programs"],
        [
          "Grafik Tasarım, Motion Tasarım ve UI/UX Tasarım; ders sayısı ve süresiyle.",
          "Graphic, Motion and UI/UX Design, with lesson counts and duration.",
        ],
      ],
      [
        ["Öğrenci işleri", "Student work"],
        [
          "Bitirme projeleri gerçek marka çalışmaları olarak sergilenir.",
          "Final projects are shown as real brand cases.",
        ],
      ],
      [
        ["Mentorlar", "Mentors"],
        [
          "Sektörde çalışan eğitmenler, deneyimleriyle birlikte.",
          "Teachers who work in the industry, with their experience.",
        ],
      ],
      [
        ["Kayıt", "Sign-up"],
        ["Deneme dersi ve program başvuru formları.", "Forms for the trial lesson and program applications."],
      ],
    ],
    stepsTitle: ["Mühendislik", "Engineering"],
    steps: [
      [
        ["Kaydırma hikâyesi", "Scroll story"],
        [
          "Açılış sahnesi kaydırmaya bağlı tek bir zaman çizelgesinde ilerler.",
          "The opening scene advances on one timeline tied to scroll.",
        ],
      ],
      [
        ["Geç yükleme", "Lazy start"],
        ["WebGL gökyüzü ancak bölüm yaklaşınca kurulur.", "The WebGL sky is built only as its section approaches."],
      ],
      [
        ["İmleç etkileşimi", "Pointer response"],
        [
          "Sahne katmanları ve figürün gözleri imleci takip eder.",
          "Scene layers and the figure's eyes follow the pointer.",
        ],
      ],
    ],
    shots: [
      [
        "/assets/gateacademy_2026.webp",
        [
          "Gate Academy açılışı: Van Gogh tarzı yıldızlı gecede koşan ressam ve 'Yaradıcılığa qapı aç' başlığı.",
          "Gate Academy opening: a painter running through a Van Gogh style starry night, with the headline 'Open a door to creativity' in Azerbaijani.",
        ],
      ],
    ],
    spec: [
      [["Animasyon", "Animation"], "GSAP, ScrollTrigger, Lenis"],
      [["Grafik", "Graphics"], "WebGL, Canvas"],
      [["Arayüz", "Interface"], "HTML, CSS, JavaScript"],
    ],
    links: [["gateacademy.study", "https://gateacademy.study"]],
  },
  {
    id: "hangihikaye",
    repo: "aivideootomasyonu",
    name: "Hangi Hikaye",
    logo: "/assets/logo-hangihikaye.webp",
    state: ["Yayında", "Live"],
    role: ["Tek başıma geliştirdim", "Solo project"],
    lead: [
      "Kendi dizisini yazan, seslendiren ve yayınlayan video otomasyonu.",
      "A video pipeline that writes, voices and publishes its own series.",
    ],
    about: [
      "Türkçe dikey animasyon dizileri üretir. Günde iki kez, 12:00 ve 20:00'de yeni bölüm için bütün zinciri kendisi çalıştırır. Stok görüntü yok: karakterleri, mekânları ve efektleri kod çizer.",
      "It produces vertical animated series in Turkish. Twice a day, at 12:00 and 20:00, it runs the whole chain for a new episode. There is no stock footage: code draws the characters, places and effects.",
    ],
    facts: [
      ["14", ["bölüm, bir sezon", "episodes per season"]],
      ["2", ["bölüm, her gün", "episodes a day"]],
      ["17", ["kodla çizilen mekân", "code-drawn places"]],
      ["5", ["görsel tema", "visual themes"]],
    ],
    stepsTitle: ["Sekiz adımlık zincir", "The eight-step chain"],
    ordered: true,
    steps: [
      [
        ["Araştırma", "Research"],
        [
          "Son 90 günün öne çıkan kısa hikâyelerini inceler, işlenmiş konuları eler.",
          "Studies the last 90 days of popular short stories and skips used topics.",
        ],
      ],
      [
        ["Sezon planı", "Season plan"],
        [
          "Diziyi, karakterleri ve 14 bölümün kancasını, kırılmasını, kapanışını tasarlar.",
          "Designs the series, the cast and each of 14 episodes' hook, twist and ending.",
        ],
      ],
      [
        ["Senaryo", "Script"],
        [
          "Önceki bölümleri hatırlar. Kural ihlali bulunursa en fazla 3 kez kendini düzeltir.",
          "Remembers earlier episodes. If a rule is broken it corrects itself, up to 3 times.",
        ],
      ],
      [
        ["Seslendirme", "Voice"],
        [
          "Her karakterin kendi sesi var. Değişmeyen replik yeniden üretilmez.",
          "Each character has a voice. Unchanged lines are not generated again.",
        ],
        "https://github.com/onurcakal0/aivideootomasyonu/blob/c3199d053b732e1f3a7900bf300dc89e5b552259/scripts/build-audio.ts#L320-L332",
      ],
      [
        ["Kapak", "Cover"],
        ["En dramatik sahneden manşetli kapak hazırlar.", "Makes a headline cover from the most dramatic scene."],
      ],
      [
        ["Video", "Video"],
        [
          "Remotion 1080×1920 videoyu üretir, altyazı ve sahneler sese göre ayarlanır.",
          "Remotion renders 1080×1920 video, with subtitles and scenes timed to the voice.",
        ],
      ],
      [
        ["Yayın", "Publish"],
        [
          "YouTube, Instagram ve TikTok'a gönderir. Yüklenmiş platforma tekrar atmaz.",
          "Sends to YouTube, Instagram and TikTok, and never uploads twice.",
        ],
      ],
      [
        ["Hafıza", "Memory"],
        [
          "Bölümü arşivler, sezon bitince yenisini planlar.",
          "Archives the episode and plans a new season when one ends.",
        ],
      ],
    ],
    pointsTitle: ["Hangi platformda ne otomatik", "What is automatic, by platform"],
    points: [
      [
        "YouTube Shorts",
        [
          "Video, başlık, açıklama, etiket ve ilk yorum otomatik. Kapak elle.",
          "Video, title, description, tags and first comment are automatic. Cover is manual.",
        ],
      ],
      [
        "Instagram Reels",
        [
          "Video, açıklama ve kapak otomatik. İlk yorum elle.",
          "Video, caption and cover are automatic. First comment is manual.",
        ],
      ],
      [
        "TikTok",
        [
          "Video gelen kutusuna düşer. Açıklama ve paylaşım onayı elle.",
          "Video lands in the inbox. Caption and approval are manual.",
        ],
      ],
      [
        ["İlk sezon: Yedi Dakika Geri", "First season: Yedi Dakika Geri"],
        [
          "Saat kulesi kırk yıldır yedi dakika geri kalan bir kasabanın hikâyesi.",
          "A town whose clock tower has run seven minutes late for forty years.",
        ],
      ],
    ],
    spec: [
      [["Dil", "Language"], "TypeScript"],
      [["Video motoru", "Video engine"], "Remotion, React"],
      [
        ["Senaryo", "Script"],
        ["Claude, alternatif olarak Gemini", "Claude, with Gemini as an alternative"],
      ],
      [["Ses", "Voice"], "ElevenLabs"],
      [["Doğrulama", "Validation"], "Zod"],
      [["Yayın", "Publishing"], "YouTube Data API, Instagram Graph API, TikTok Content Posting API"],
      [["Geçici depolama", "Temporary storage"], "Cloudflare R2"],
      [["Zamanlama", "Scheduling"], "macOS launchd"],
    ],
    links: [
      ["YouTube", "https://www.youtube.com/@HangiHikaye0"],
      ["Instagram", "https://www.instagram.com/hangihikaye"],
      ["TikTok", "https://www.tiktok.com/@hangihikaye6"],
      ["GitHub", "https://github.com/onurcakal0/aivideootomasyonu"],
    ],
  },
  {
    id: "komplike",
    repo: "komplikefutbolaifactory",
    name: "Komplike Futbol",
    logo: "/assets/logo-komplike.webp",
    state: ["Yayında", "Live"],
    role: ["Üretim hattını geliştirdim", "Built the production pipeline"],
    lead: [
      "Maç verisini forma girersin, seslendirilmiş dikey video çıkar.",
      "Enter the match data in a form and get a voiced vertical video.",
    ],
    about: [
      "Ekip üyesi web formunu doldurur. Sistem metni yazar, seslendirir, videoyu ve kapağı üretir. Metin yalnızca girilen veriden kurulur, hiçbir rakam uydurulmaz.",
      "A team member fills in the web form. The system writes the script, voices it and renders the video and cover. The script uses only the entered data, so no number is invented.",
    ],
    facts: [
      ["4", ["lig teması", "league themes"]],
      ["2", ["video formatı", "video formats"]],
      ["6", ["adımlı üretim hattı", "step pipeline"]],
      ["1080×1920", ["dikey video", "vertical video"]],
    ],
    stepsTitle: ["Altı adımlık üretim hattı", "The six-step pipeline"],
    ordered: true,
    steps: [
      [
        ["Web paneli", "Web panel"],
        [
          "Yetkili üye maç analizini veya haftalık tahminini girer.",
          "An authorized member enters a match analysis or weekly picks.",
        ],
      ],
      [
        ["İş alımı", "Job pickup"],
        [
          "Üretim bilgisayarındaki servis kuyruktaki yeni işi kendisi alır.",
          "A service on the render machine picks up the new job itself.",
        ],
      ],
      [
        ["Şablon metin", "Template script"],
        [
          "Seslendirme metni girilen veriden, hazır şablonla kurulur.",
          "The voiceover is built from templates using the entered data.",
        ],
        "https://github.com/onurcakal0/komplikefutbolaifactory/blob/216e9cd5d046d564f265b5b5a05e92e397eea0e9/src/pipeline/script/template.ts#L34",
      ],
      [
        ["Ses ve senkron", "Voice and sync"],
        [
          "ElevenLabs okur, altyazı ve sahne geçişleri sese göre ayarlanır.",
          "ElevenLabs reads it, and subtitles and scene cuts follow the voice.",
        ],
      ],
      [
        ["Video ve kapak", "Video and cover"],
        [
          "Remotion, lig temasına uygun videoyu ve kapağı üretir.",
          "Remotion renders the video and cover in the league's theme.",
        ],
      ],
      [
        ["Ekip yayını", "Team release"],
        ["Video ekip kontrolünden geçip hesaplara yüklenir.", "The team checks the video and uploads it."],
      ],
    ],
    pointsTitle: ["Ne üretiyor, kim kullanıyor", "What it makes, who uses it"],
    points: [
      [
        ["Maç analizi", "Match analysis"],
        [
          "Skor, ilk 11'ler, dizilişler, hücum verileri ve maçın adamı.",
          "Score, line-ups, formations, attacking data and man of the match.",
        ],
      ],
      [
        ["Haftalık tahmin", "Weekly picks"],
        [
          "Kuponlar yan yana. En yüksek oranlı maç neon çerçeveyle öne çıkar.",
          "Slips side by side. The highest-odds match stands out in a neon frame.",
        ],
      ],
      [
        ["Dört lig", "Four leagues"],
        [
          "Süper Lig, Şampiyonlar Ligi, Avrupa Ligi, Konferans Ligi.",
          "Süper Lig, Champions League, Europa League, Conference League.",
        ],
      ],
      [
        ["Ekip paneli", "Team panel"],
        [
          "Rol bazlı giriş, kupon takibi, videoların izlenme ve beğeni sayıları.",
          "Role-based sign-in, slip tracking, and view and like counts.",
        ],
      ],
    ],
    spec: [
      [["Video motoru", "Video engine"], "Remotion, React"],
      [["Dil", "Language"], "TypeScript"],
      [["Panel ve backend", "Panel and backend"], "Python, Flask"],
      [["Doğrulama", "Validation"], "Zod"],
      [["Ses", "Voice"], "ElevenLabs"],
    ],
    links: [
      [["Proje sayfası", "Project page"], "https://www.hangieasy.com/komplike-futbol"],
      ["YouTube", "https://www.youtube.com/@KomplikeFutbol"],
      ["Instagram", "https://www.instagram.com/komplikefutbol"],
      ["TikTok", "https://www.tiktok.com/@komplikefutbol0"],
      ["GitHub", "https://github.com/onurcakal0/komplikefutbolaifactory"],
    ],
  },
  {
    id: "evkiraathanesi",
    repo: "evkiraathanesi",
    name: "Ev Kıraathanesi",
    logo: "/assets/logo-evkiraathanesi.webp",
    state: ["Yayında", "Live"],
    role: ["Tek başıma geliştirdim", "Solo project"],
    lead: [
      "Kahvehane masasını ekrana taşıyan 3B Pişti ve 101 Okey.",
      "A Turkish coffeehouse table on your screen, with 3D Pişti and 101 Okey.",
    ],
    about: [
      "Tarayıcıda üye olmadan oynanır, Mac sürümü internet istemez. Masanın karşısında Elif, Kemal ve Murat oturur. Oynarken laf atar, kendi aralarında sohbet eder, çay ısmarlayınca teşekkür ederler.",
      "Play in the browser without an account. The Mac version needs no internet. Elif, Kemal and Murat sit across the table. They tease you, chat among themselves and thank you when you buy them tea.",
    ],
    facts: [
      ["2", ["masa oyunu", "table games"]],
      ["3", ["konuşan rakip", "talking rivals"]],
      ["195", ["seslendirilmiş replik", "voiced lines"]],
      ["0", ["hazır görsel, hepsi kodla çizildi", "image files, all drawn in code"]],
    ],
    pointsTitle: ["Masada ne var", "What is on the table"],
    points: [
      [
        ["Pişti", "Pişti"],
        [
          "1'e 1 veya 4 kişilik. 51, 101, 151 ya da 201 puanda biter.",
          "One on one or four players, up to 51, 101, 151 or 201 points.",
        ],
      ],
      [
        ["101 Okey", "101 Okey"],
        [
          "Tekli veya eşli, yardımlı veya yardımsız, katlamalı seçeneğiyle 3 ile 11 el arası.",
          "Solo or in pairs, with or without help, with an optional rising bar, over 3 to 11 hands.",
        ],
      ],
      [
        ["Kantin", "Canteen"],
        [
          "Kazandıkça marka toplar, çay, simit ya da semaver alırsın. Gerçek para yoktur.",
          "Wins earn tokens for tea, simit or your own samovar. There is no real money.",
        ],
      ],
      [
        ["Senin masan", "Your own table"],
        [
          "6 çuha rengi, 4 ahşap, 4 kart sırtı deseni ve 3 kart yüzü.",
          "6 felt colors, 4 woods, 4 card back patterns and 3 card faces.",
        ],
      ],
    ],
    stepsTitle: ["Mühendislik", "Engineering"],
    steps: [
      [
        ["Kurallar sahneden ayrı", "Rules apart from the scene"],
        [
          "Oyun motoru 3B sahneyi bilmez, bu yüzden tek başına test edilir.",
          "The game engine knows nothing about the 3D scene, so it is tested on its own.",
        ],
      ],
      [
        ["Hile yapmayan rakip", "Rivals that don't cheat"],
        [
          "101'de bot yalnızca kendi taşlarını ve masadaki açık taşları görür.",
          "In 101 a bot sees only its own tiles and what lies open on the table.",
        ],
        "https://github.com/onurcakal0/evkiraathanesi/blob/7f91cc3d575dbb25ee44abe580f6398bf6d17d10/Sources/Okey/OkeyBot.swift#L3-L18",
      ],
      [
        ["Binlerce oyunluk test", "Tested over thousands of games"],
        [
          "Testler 4.000 Pişti oyunu ve 800 Okey eli oynatıp kuralları denetler.",
          "The tests play 4,000 Pişti games and 800 Okey hands to check the rules.",
        ],
        "https://github.com/onurcakal0/evkiraathanesi/blob/7f91cc3d575dbb25ee44abe580f6398bf6d17d10/Tests/Pisti/main.swift#L78-L115",
      ],
      [
        ["Kodla çizilen masa", "A table drawn in code"],
        [
          "Kartlar, taşlar, ahşap ve masaya vuran el çalışırken üretilir.",
          "Cards, tiles, wood and the hand that slams the table are generated at run time.",
        ],
      ],
      [
        ["Tek betikle derleme", "One build script"],
        [
          "Xcode projesi yok. Tek komut uygulamayı derler, simgesini çizer ve kurar.",
          "There is no Xcode project. One command builds the app, draws its icon and installs it.",
        ],
      ],
      [
        ["Web sürümü", "Web version"],
        [
          "Pişti'nin Three.js sürümü, replikleri Mac sürümüyle aynı dosyadan okur.",
          "A Three.js version of Pişti reads its lines from the same files as the Mac app.",
        ],
      ],
    ],
    shots: [
      [
        "/assets/ek_lobby.webp",
        [
          "Ev Kıraathanesi girişi: yeşil çuhada iskambil kartları, ince belli çay ve okey ıstakası.",
          "Ev Kıraathanesi lobby: playing cards, a glass of tea and an Okey rack on green felt.",
        ],
      ],
      [
        "/assets/ek_okey.webp",
        [
          "101 Okey masası: önde oyuncunun iki sıra taşı, çevrede Elif, Kemal ve Murat.",
          "A 101 Okey table with the player's two rows of tiles in front and Elif, Kemal and Murat around it.",
        ],
      ],
      [
        "/assets/ek_pisti.webp",
        [
          "Dört kişilik Pişti masası: elde dört açık kart, ortada yerdeki kartlar.",
          "A four-player Pişti table with four open cards in hand and the pile in the middle.",
        ],
      ],
    ],
    spec: [
      [["Dil", "Language"], "Swift"],
      [["Arayüz", "Interface"], "SwiftUI"],
      [["3B sahne", "3D scene"], "SceneKit"],
      [["Web sürümü", "Web version"], "TypeScript, Three.js, esbuild"],
      [["Konuşmalar", "Voices"], "ElevenLabs"],
      ["Platform", ["macOS 13 ve üstü", "macOS 13 or later"]],
    ],
    links: [
      [["Tarayıcıda oyna", "Play in the browser"], "https://www.hangieasy.com/kiraathane"],
      ["GitHub", "https://github.com/onurcakal0/evkiraathanesi"],
    ],
  },
  {
    id: "rich",
    repo: "rich-personal-tracking-app",
    name: "Rich",
    logo: "/assets/logo-rich.webp",
    state: ["Sürüm 1.0", "Version 1.0"],
    role: ["Tek başıma, yapay zekâ desteğiyle geliştirdim", "Solo project, built with AI assistance"],
    lead: ["Mac ve iPhone'da çalışan kişisel takip uygulaması.", "A personal tracking app for Mac and iPhone."],
    about: [
      "Derslerimi, sporumu, bütçemi, günlük işlerimi ve projelerimi tek yerde görmek için yaptım. Telefonda işaretlediğim bir şey Mac'te de anında işaretlenir. Hesap ve sunucu yok, veriler cihazda durur.",
      "I built it to see my courses, training, budget, daily tasks and projects in one place. What I tick on the phone is ticked on the Mac right away. There is no account and no server, so the data stays on the devices.",
    ],
    cover: "/assets/rich_kapak.webp",
    coverAlt: [
      "Rich'in Mac ve iPhone uygulamaları yan yana, üstünde 'Mac'te aynı anda' yazıyor.",
      "Rich on Mac and iPhone side by side, captioned 'On the Mac at the same moment'.",
    ],
    facts: [
      ["2", ["cihaz, anında eşitleme", "devices in instant sync"]],
      ["0", ["sunucu", "servers"]],
      ["60", ["seviye", "levels"]],
      ["23", ["tema", "themes"]],
    ],
    pointsTitle: ["Uygulamada ne var", "What is in the app"],
    points: [
      [
        ["Ana sayfa", "Home"],
        ["Kartlarını kendin seçer, sürükler ve boyutlandırırsın.", "You pick the cards, drag them and set their size."],
      ],
      [
        ["Commit şehri", "Commit city"],
        [
          "GitHub geçmişi pikselli bir İstanbul olur. Her bina bir hafta, her yanan pencere bir commit.",
          "Your GitHub history becomes a pixel Istanbul. Each building is a week, each lit window a commit.",
        ],
      ],
      [
        ["Seviye ve zincir", "Levels and streaks"],
        [
          "Biten her iş XP kazandırır, her gün zincire bir halka ekler.",
          "Finished work earns XP and each day adds a link to the chain.",
        ],
      ],
      [
        ["Proje yönetimi", "Project management"],
        [
          "Her projenin yapılacakları, eksikleri, hedefleri ve notları kendi sayfasında.",
          "Each project keeps its to-dos, gaps, goals and notes on its own page.",
        ],
      ],
    ],
    stepsTitle: ["Mühendislik", "Engineering"],
    steps: [
      [
        ["Sunucusuz eşitleme", "Sync without a server"],
        [
          "Cihazlar aynı Wi-Fi'da Bonjour ile birbirini bulur ve TLS üzerinden konuşur.",
          "Devices find each other with Bonjour on the same Wi-Fi and talk over TLS.",
        ],
        "https://github.com/onurcakal0/rich-personal-tracking-app/blob/d26f7b945c52bc4e9660168358c7774c9f6c63e7/native/sync.swift",
      ],
      [
        ["Çakışma çözümü", "Conflict handling"],
        [
          "Her parça kendi zaman damgasını taşır. En yenisi kazanır, silinenler geri gelmez.",
          "Every piece carries its own timestamp. The newest wins and deleted items stay deleted.",
        ],
        "https://github.com/onurcakal0/rich-personal-tracking-app/blob/d26f7b945c52bc4e9660168358c7774c9f6c63e7/src/lib/cells.ts",
      ],
      [
        ["Tek arayüz, iki uygulama", "One interface, two apps"],
        [
          "Mac ve iPhone uygulamaları Swift ile yazıldı, aynı React arayüzünü WebKit içinde açar.",
          "The Mac and iPhone apps are written in Swift and open the same React interface in WebKit.",
        ],
      ],
      [
        ["Rastgele senaryolu test", "Randomized tests"],
        [
          "Çevrimdışı değişiklikler 400 rastgele senaryoda birleştirildi, iki taraf hepsinde aynı sonuca ulaştı.",
          "Offline edits were merged in 400 random scenarios and both sides agreed every time.",
        ],
      ],
    ],
    shots: [
      [
        "/assets/rich_anasayfa.webp",
        [
          "Rich ana sayfası: günün tarihi, alışkanlıklar, görevler ve seviye kartları.",
          "Rich home page with today's date and cards for habits, quests and level.",
        ],
      ],
      [
        "/assets/rich_esitleme.webp",
        [
          "Mac ve iPhone'da yan yana Rich: aynı üç alışkanlık iki cihazda da işaretli.",
          "Rich side by side on Mac and iPhone, with the same three habits ticked on both.",
        ],
      ],
      [
        "/assets/rich_sehir.webp",
        [
          "Rich'in projeler sayfası: commit'lerden çizilmiş pikselli gece İstanbul'u.",
          "Rich projects page with a pixel Istanbul at night drawn from commits.",
        ],
      ],
      [
        "/assets/rich_temalar.webp",
        ["Farklı renk temalarıyla açılmış beş iPhone ekranı.", "Five iPhone screens, each in a different color theme."],
      ],
    ],
    tall: true,
    spec: [
      [["Arayüz", "Interface"], "React, TypeScript, Vite, Motion"],
      [["Durum yönetimi", "State"], "Zustand, Immer"],
      [["Uygulamalar", "Apps"], "Swift, WebKit"],
      [["Eşitleme", "Sync"], "Bonjour, TLS"],
      ["Platform", ["macOS 13.3 ve üstü, iOS", "macOS 13.3 or later, iOS"]],
    ],
    links: [
      [
        ["Mac için indir", "Download for Mac"],
        "https://github.com/onurcakal0/rich-personal-tracking-app/raw/main/indir/Rich-mac.zip",
      ],
      [["Eşitleme nasıl çalışıyor?", "How sync works (in Turkish)"], "/yazi/rich-esitleme.html"],
      ["GitHub", "https://github.com/onurcakal0/rich-personal-tracking-app"],
    ],
  },
];
