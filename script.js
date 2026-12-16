const root = document.documentElement;
const body = document.body;
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = themeToggle.querySelector("i");
const themeMeta = document.querySelector('meta[name="theme-color"]');
const langToggle = document.getElementById("lang-toggle");
const menuToggle = document.getElementById("menu-toggle");
const menuIcon = menuToggle.querySelector("i");
const navLinks = document.getElementById("nav-links");

const savedTheme = localStorage.getItem("theme");
const preferredDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
setTheme(savedTheme || (preferredDark ? "dark" : "light"));

function setTheme(theme) {
    root.setAttribute("data-theme", theme);
    themeIcon.classList.toggle("ph-moon", theme !== "dark");
    themeIcon.classList.toggle("ph-sun", theme === "dark");
    themeToggle.setAttribute("aria-label", theme === "dark" ? "Açık temaya geç" : "Koyu temaya geç");
    themeMeta.setAttribute("content", theme === "dark" ? "#07111f" : "#f8fafc");
}

themeToggle.addEventListener("click", () => {
    const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    localStorage.setItem("theme", nextTheme);
});

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuIcon.classList.toggle("ph-list", !isOpen);
    menuIcon.classList.toggle("ph-x", isOpen);
});

navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuIcon.classList.add("ph-list");
        menuIcon.classList.remove("ph-x");
    });
});

const translations = {
    tr: {
        nav_approach: "Yaklaşım",
        hero_btn_approach: "Yaklaşımım",
        tag_web: "Web Site tasarımları",
        tag_mobile: "Mobil Uygulama Geliştirme",
        tag_saas: "SaaS Projeleri",
        badge_featured: "Öne Çıkan Proje",
        badge_flagship: "Amiral Gemisi Platform",
        proj1_subtitle: "Türkiye'nin Etkileşimli Bilgi Yarışması, Turnuva ve Oyun Ekosistemi",
        proj1_desc: "15'ten fazla oyun modu, 100+ etkileşimli test, canlı yayıncı odaları, 5 kademeli haftalık ligler ve HE-Coin ekonomisiyle sıradan bir quiz sitesinden çok daha fazlası. Kim HE-Coin'er Olmak İster?'den 81 il interaktif haritasına, O mu Bu mu? turnuvalarından Boss Arenası'na kadar yüksek eşzamanlılıkta çalışan tam kapsamlı bir eğlence platformu.",
        he_shot_1: "Ana Sayfa & Hikâyeler",
        he_shot_2: "Kim HE-Coin'er Olmak İster?",
        he_shot_3: "81 İl İnteraktif Harita",
        he_m1_val: "15+ Oyun Modu",
        he_m1_lbl: "Milyoner · O mu Bu mu · Harita · Wordle",
        he_m2_val: "100+ Test & Özel Oyun",
        he_m2_lbl: "81 İl · 172 LoL · 26 Valorant · Parolla",
        he_m3_val: "Canlı Yayıncı Odaları",
        he_m3_lbl: "Oda Koduyla Anlık Seyirci Oylaması",
        he_m4_val: "Lig & HE-Coin Ekonomisi",
        he_m4_lbl: "Bronz → Elmas · Mağaza · Boss Arenası",
        he_mode_1: "💰 Milyoner",
        he_mode_2: "⚔️ O mu, Bu mu?",
        he_mode_3: "🎲 Kör Sıralama",
        he_mode_4: "🗺️ 81 İl & Dünya Haritası",
        he_mode_5: "👹 Boss Arenası",
        he_mode_6: "🧩 Dörtlü Gruplar & Wordle",
        he_mode_7: "🎙️ Sesli Quiz & Passaparola",
        he_mode_8: "📡 Canlı Yayıncı Modu",
        he_btn_milyoner: "Milyoner Oyna",
        he_btn_map: "81 İl Haritası",
        he_btn_lig: "Haftalık Lig",
        he_btn_stories: "Hikâyeler",
        he_btn_data: "Türkiye Verileri",
        tag_game: "Oyun",
        proj2_subtitle: "Muhammet Taha Altun ile birlikte",
        proj2_desc: "Binlerce anlık isteği (RPS) kaldırabilen, AI entegreli ve çoklu kiracı (multi-tenancy) mimarisine sahip B2B/B2C yeni nesil eğitim (SaaS) ekosistemi.",
        proj3_subtitle: "Ülvi Quluzadə için geliştirildi · Kurucu Kreatif",
        proj3_desc: "Yaratıcılığa kapı açan, resmi Adobe ve yapay zeka destekli eğitim platformu. Grafik tasarım, motion tasarım ve UI/UX alanlarında sektörel portfolyo odaklı modern akademi web sitesi.",
        proj4_title: "Hangi Hikaye",
        proj4_subtitle: "Kendi Dizisini Yazan, Seslendiren ve Yayınlayan Video Otomasyonu",
        proj4_desc: "Türkçe dikey animasyon dizileri üreten uçtan uca otonom sistem. Konu araştırmasından sezon planına, senaryodan seslendirmeye, kapaktan videoya ve yayına kadar bütün zinciri günde iki kez (12:00 & 20:00) kendisi çalıştırır. Stok görüntü yok — karakterler, mekânlar ve efektlerin tamamı kodla çizilir.",
        badge_ai_engine: "Otonom Dizi Motoru",
        hh_schedule: "12:00 · 20:00",
        hh_pipe_1: "Araştırma",
        hh_pipe_2: "Sezon Planı",
        hh_pipe_3: "Bölüm Senaryosu",
        hh_pipe_4: "Seslendirme",
        hh_pipe_5: "Kapak",
        hh_pipe_6: "Video",
        hh_pipe_7: "Yayın",
        hh_pipe_8: "Hafıza",
        hh_m1_val: "14 Bölüm / Sezon",
        hh_m1_lbl: "7 Gün · Günde 2 Bölüm",
        hh_m2_val: "17 Mekân · 5 Tema",
        hh_m2_lbl: "Kodla Çizilen Dünya",
        hh_m3_val: "1080×1920 Dikey",
        hh_m3_lbl: "Remotion + React",
        hh_m4_val: "0 Stok Görüntü",
        hh_m4_lbl: "%100 Otonom Zincir",
        btn_watch_hangieasy: "HangiEasy'de İzle",
        proj5_title: "Komplike Futbol",
        proj5_subtitle: "Komplike Futbol Video Otomasyonu · Maç Verisinden Dikey Videoya",
        proj5_desc: "Maç verisinden sosyal medyaya hazır dikey videoya giden tam otomatik üretim sistemi. Ekip üyesi web formunu doldurur; sistem verilerden şablonla metni yazar, ElevenLabs ile seslendirir, 1080×1920 videoyu ve kapağı otomatik üretir.",
        badge_kf_engine: "Spor Video Otomasyonu",
        kf_leagues: "4 Lig Teması",
        kf_pipe_1: "Web Paneli",
        kf_pipe_2: "Otomatik Servis",
        kf_pipe_3: "Şablon Metin",
        kf_pipe_4: "AI Seslendirme",
        kf_pipe_5: "1080×1920 + Kapak",
        kf_pipe_6: "YouTube Yayın",
        kf_m1_val: "4 Lig Teması",
        kf_m1_lbl: "Süper Lig · UCL · UEL · UECL",
        kf_m2_val: "2 Video Formatı",
        kf_m2_lbl: "Maç Analizi & Haftalık Tahmin",
        kf_m3_val: "1080×1920 Dikey",
        kf_m3_lbl: "Remotion + Flask + ElevenLabs",
        kf_m4_val: "0 Uydurma Veri",
        kf_m4_lbl: "Şablon Tabanlı Gerçek İstatistik",
        btn_more_info: "Daha Fazla Bilgi",
        btn_go_to_site: "Siteye Git",
        badge_live: "Canlı",
        approach_eyebrow: "360 Derece İş İnsanı Vizyonu",
        approach_title: "Projelere Yaklaşımım",
        approach_desc1: "Projelerime sadece kod yazmak veya öylesine bir görev tamamlamak için değil; her birini devasa potansiyeli olan ticari birer ürün olarak görerek yaklaşıyorum.",
        approach_desc2: "OLTVIA, HangiEasy veya Komplike Futbol gibi girişimlerimde sadece yazılım mimarisini kurgulamakla kalmıyor; marka tescilinden, arayüz tasarımına, yayıncı gelir modellerinden içerik otomasyonlarına kadar işin her boyutunu 360 derece düşünen bir iş insanı vizyonuyla hareket ediyorum. Mühendislik disiplinimi (C++, Python, FastAPI), yaratıcı ve ticari bir girişimci ruhuyla harmanlayarak sistemli bir şekilde büyüyorum.",
        app_step1_title: "Vizyon ve İhtiyaç Analizi",
        app_step1_desc: "Bir projeye başlarken önce pazarın neye ihtiyacı olduğunu ve benim bu projeyle (örneğin yapay zeka destekli bir eğitim platformu veya interaktif bir turnuva sitesi) nasıl bir ticari değer yaratacağımı net bir şekilde tanımlıyorum.",
        app_step2_title: "Mimari ve Teknoloji Kurgusu",
        app_step2_desc: "Projenin ölçeğine göre en doğru ve güçlü araçları (Python, FastAPI, C++ veya Raylib) belirliyor, veritabanı yönetiminden siber güvenliğe (JWT, SQL injection koruması) kadar sistemin omurgasını sağlam temeller üzerine inşa ediyorum.",
        app_step3_title: "Markalaşma ve Kurumsal Kimlik",
        app_step3_desc: "Sadece arka plan kodlarıyla yetinmiyor; projenin logosunu, görsel varlıklarını ve kullanıcı arayüzünü (örneğin Selek Asansör için hazırladığım tasarımlar veya TÜRKPATENT başvurularım gibi) profesyonel bir şirket standartlarında hazırlıyorum.",
        app_step4_title: "Geliştirme ve Otomasyon",
        app_step4_desc: "Planladığım mimariyi adım adım hayata geçiriyor, zamanımı en verimli şekilde kullanmak için tekrarlayan işleri (YouTube ve TikTok kanallarım için kurduğum video render ve paylaşım pipeline'ları gibi) scriptlerle otomatikleştirerek hız kazanıyorum.",
        app_step5_title: "Test ve Optimizasyon",
        app_step5_desc: "Geliştirdiğim sistemleri (42 İstanbul havuzunda edindiğim problem çözme disipliniyle) uç durumlarda test ediyor, web kazıma modüllerinden API uç noktalarına kadar her şeyin tıkır tıkır çalıştığından emin olana kadar iyileştirmeler yapıyorum.",

        nav_about: "Hakkımda", nav_projects: "Projeler", nav_services: "Hizmetler", nav_ai: "AI ile Çalışma", nav_education: "Eğitim", nav_contact: "İletişim",
        services_eyebrow: "İşletmeler için",
        services_title: "İşletmeniz için web sitesi veya yönetim yazılımı mı arıyorsunuz?",
        services_desc: "Sabit fiyatlı web sitesi paketleri, sektöre özel çözümler ve firmaya özel yönetim yazılımı. Net kapsam, net teslim süresi, sürpriz maliyet yok.",
        services_btn: "Hizmetleri ve Fiyatları Gör",
        hero_eyebrow: "Yazılım Mühendisliği Öğrencisi · Kurucu",
        hero_title: "Merhaba, ben Onur.",
        hero_subtitle: "Geleceğin teknolojilerini kodluyorum.",
        hero_desc: "Geleneksel mühendislik disiplinlerini modern teknolojilerle harmanlayarak dijital dünyada ölçeklenebilir ve yenilikçi ürünler inşa ediyorum. Bir geliştirici ve kurucu vizyonuyla; sadece kod yazmıyor, uçtan uca yüksek performanslı ve etkileyici kullanıcı deneyimleri kurguluyorum.",
        hero_btn_projects: "Projelerimi Gör", hero_btn_ai: "Nasıl Çalışıyorum?",
        projects_eyebrow: "Seçilmiş çalışmalar", title_projects: "Projeler", projects_intro: "Her proje; ihtiyaç analizi, geliştirme süreci ve ortaya çıkan çözüm üzerinden sunulmuştur.",
        featured_badge: "Öne Çıkan Proje", project_salon_title: "Güzellik Merkezi Yönetim Paneli", project_salon_summary: "Randevu, müşteri, personel, satış ve işletme raporlarını tek noktada yöneten kapsamlı web uygulaması.",
        tag_appointment: "Randevu", tag_cash: "Kasa", tag_reports: "Raporlar", tag_staff: "Personel",
        project_1_title: "Tekstil Firması Kurumsal Web Sitesi", project_1_summary: "Bir tekstil firmasının ürünlerini ve kurumsal kimliğini dijital ortamda sunan responsive tanıtım sitesi.",
        project_2_title: "Oto Çekici Demo Web Sitesi", project_2_summary: "Yerel hizmet işletmeleri için hızlı iletişim ve mobil kullanımı öne çıkaran konsept çalışma.",
        project_3_title: "Öğrenci Not Paylaşım Platformu", project_3_summary: "Öğrencilerin ders kaynaklarını yükleyip filtreleyerek paylaşabildiği işlevsel platform denemesi.", project_btn_text: "Projeyi İncele",
        ai_eyebrow: "Şeffaf çalışma yaklaşımı", ai_title: "Yapay zekâyı nasıl kullanıyorum?",
        ai_desc_1: "Yapay zekâyı yalnızca kod üretmek için değil; iş problemini anlamak, gereksinimleri çıkarmak, geliştirme aşamalarını planlamak, hata nedenlerini araştırmak, test senaryoları hazırlamak ve dokümantasyon oluşturmak için kullanıyorum.",
        ai_desc_2: "Projeleri tek komutla oluşturmaya çalışmak yerine küçük ve doğrulanabilir aşamalara ayırıyorum. Ürün kararları, testlerin yürütülmesi ve ortaya çıkan sonucun sorumluluğu bana ait.",
        step_1_title: "İhtiyacı anlama", step_1_desc: "Problemi, kullanıcıyı ve başarı ölçütünü netleştirme.", step_2_title: "Kapsam ve plan", step_2_desc: "Özellikleri, sınırları ve geliştirme sırasını belirleme.", step_3_title: "Aşamalı geliştirme", step_3_desc: "Her özelliği küçük, takip edilebilir adımlarla uygulama.", step_4_title: "Kontrol ve test", step_4_desc: "Normal kullanımın yanında hatalı ve uç durumları deneme.", step_5_title: "İyileştirme", step_5_desc: "Geri bildirimlere göre hataları ve kullanıcı deneyimini düzeltme.", step_6_title: "Yayına hazırlık", step_6_desc: "Son kontroller, dokümantasyon ve güvenli teslim.",
        ai_note: "AI geliştirme hızımı artıran bir araçtır; ortaya çıkan işi anlamak, kontrol etmek ve sorumluluğunu almak çalışma biçimimin temelidir.",
        education_eyebrow: "Öğrenme sürecim", title_education: "Eğitim",
        edu_1_title: "Doğuş Üniversitesi · Yazılım Mühendisliği", edu_1_status: "Lisans eğitimi · Devam ediyor", edu_2_title: "Udemy · HTML, CSS ve JavaScript", edu_2_status: "İleri düzey eğitim", edu_3_title: "Udemy · C ve C++ Programlama", edu_3_status: "İleri düzey eğitim", edu_4_title: "42 İstanbul · Havuz Eğitimi", edu_4_status: "Yoğunlaştırılmış program · 2026",
        contact_eyebrow: "İletişim", contact_title: "Bir proje veya fikir üzerine konuşalım.", contact_desc: "Projelerim, çalışma yöntemim veya freelance işler hakkında benimle aşağıdaki kanallardan iletişime geçebilirsiniz.",
        modal_eyebrow: "Proje özeti", footer_text: "Öğreniyor, geliştiriyor ve üretiyorum."
    },
    en: {
        nav_approach: "Approach",
        hero_btn_approach: "My Approach",
        tag_web: "Web Site Designs",
        tag_mobile: "Mobile App Development",
        tag_saas: "SaaS Projects",
        badge_featured: "Featured Project",
        badge_flagship: "Flagship Platform",
        proj1_subtitle: "Turkey's Interactive Quiz, Tournament & Gaming Ecosystem",
        proj1_desc: "Far more than a standard quiz site — featuring 15+ game modes, 100+ interactive quizzes, real-time streamer rooms, 5-tier weekly leagues, and the HE-Coin economy. From Who Wants to Be a HE-Coiner? and an interactive 81-province SVG map to bracket tournaments and Boss Arena, engineered for high-concurrency live play.",
        he_shot_1: "Homepage & Stories",
        he_shot_2: "Who Wants to Be a HE-Coiner?",
        he_shot_3: "81-Province Interactive Map",
        he_m1_val: "15+ Game Modes",
        he_m1_lbl: "Millionaire · Brackets · Maps · Wordle",
        he_m2_val: "100+ Quizzes & Mini-Games",
        he_m2_lbl: "81 Cities · 172 LoL · 26 Valorant · Parolla",
        he_m3_val: "Live Streamer Rooms",
        he_m3_lbl: "Real-Time Audience Voting by Room Code",
        he_m4_val: "Leagues & HE-Coin Economy",
        he_m4_lbl: "Bronze → Diamond · Store · Boss Arena",
        he_mode_1: "💰 Millionaire",
        he_mode_2: "⚔️ This or That?",
        he_mode_3: "🎲 Blind Ranking",
        he_mode_4: "🗺️ 81-City & World Maps",
        he_mode_5: "👹 Boss Arena",
        he_mode_6: "🧩 Connections & Wordle",
        he_mode_7: "🎙️ Audio Quiz & Passaparola",
        he_mode_8: "📡 Live Streamer Mode",
        he_btn_milyoner: "Play Millionaire",
        he_btn_map: "Turkey Map Game",
        he_btn_lig: "Weekly League",
        he_btn_stories: "Stories",
        he_btn_data: "Turkey Data Hub",
        tag_game: "Game",
        proj2_subtitle: "Co-founded with Muhammet Taha Altun",
        proj2_desc: "A massive B2B/B2C next generation education (SaaS) ecosystem capable of handling thousands of requests (RPS) with AI integration and multi-tenancy architecture.",
        proj3_subtitle: "Developed for Ülvi Quluzadə · Founder & Creative Director",
        proj3_desc: "An official Adobe and AI-powered creative education platform. A modern academy website focusing on real-world portfolio building in graphic design, motion design, and UI/UX.",
        proj4_title: "Hangi Hikaye",
        proj4_subtitle: "Autonomous Video Pipeline That Writes, Voices & Publishes Its Own Series",
        proj4_desc: "An end-to-end autonomous system producing Turkish vertical animated series. Runs the entire chain twice daily (12:00 & 20:00) — from topic research and season planning to scriptwriting, voiceover, cover art, rendering, and publishing. Zero stock footage — every character, environment, and effect is drawn in code.",
        badge_ai_engine: "Autonomous Series Engine",
        hh_schedule: "12:00 · 20:00",
        hh_pipe_1: "Research",
        hh_pipe_2: "Season Plan",
        hh_pipe_3: "Episode Script",
        hh_pipe_4: "Voiceover",
        hh_pipe_5: "Cover",
        hh_pipe_6: "Video",
        hh_pipe_7: "Publish",
        hh_pipe_8: "Memory",
        hh_m1_val: "14 Episodes / Season",
        hh_m1_lbl: "7 Days · 2 Episodes/Day",
        hh_m2_val: "17 Worlds · 5 Themes",
        hh_m2_lbl: "100% Code-Drawn",
        hh_m3_val: "1080×1920 Vertical",
        hh_m3_lbl: "Remotion + React",
        hh_m4_val: "0 Stock Footage",
        hh_m4_lbl: "End-to-End Autonomous",
        btn_watch_hangieasy: "Watch on HangiEasy",
        proj5_title: "Komplike Futbol",
        proj5_subtitle: "Komplike Futbol Video Automation · From Match Data to Vertical Video",
        proj5_desc: "An automated production system turning match data into social-ready vertical videos. A team member fills out the web form; the system builds the script from structured templates, voices it with ElevenLabs, and automatically renders the 1080×1920 video and cover art.",
        badge_kf_engine: "Sports Video Automation",
        kf_leagues: "4 League Themes",
        kf_pipe_1: "Web Panel",
        kf_pipe_2: "Auto Worker",
        kf_pipe_3: "Template Script",
        kf_pipe_4: "AI Voiceover",
        kf_pipe_5: "1080×1920 + Cover",
        kf_pipe_6: "YouTube Upload",
        kf_m1_val: "4 League Themes",
        kf_m1_lbl: "Süper Lig · UCL · UEL · UECL",
        kf_m2_val: "2 Video Formats",
        kf_m2_lbl: "Match Analysis & Weekly Picks",
        kf_m3_val: "1080×1920 Vertical",
        kf_m3_lbl: "Remotion + Flask + ElevenLabs",
        kf_m4_val: "Zero Hallucination",
        kf_m4_lbl: "Template-Driven Real Stats",
        btn_more_info: "More Info",
        btn_go_to_site: "Visit Site",
        badge_live: "Live",
        approach_eyebrow: "360-Degree Business Vision",
        approach_title: "My Approach to Projects",
        approach_desc1: "I don't approach my projects just to write code or complete a random task; I view each of them as commercial products with massive potential.",
        approach_desc2: "In my initiatives like OLTVIA, HangiEasy or Komplike Futbol, I don't just build the software architecture; I act with a 360-degree business vision that considers every aspect from trademark registration to UI design, publisher revenue models to content automation. I systematically grow by blending my engineering discipline (C++, Python, FastAPI) with a creative and commercial entrepreneurial spirit.",
        app_step1_title: "Vision and Requirements Analysis",
        app_step1_desc: "Before starting a project, I clearly define what the market needs and how I will create commercial value with this project (e.g., an AI-supported education platform or an interactive tournament site).",
        app_step2_title: "Architecture and Technology Setup",
        app_step2_desc: "I determine the most accurate and powerful tools according to the scale of the project (Python, FastAPI, C++ or Raylib) and build the backbone of the system on solid foundations from database management to cybersecurity (JWT, SQL injection protection).",
        app_step3_title: "Branding and Corporate Identity",
        app_step3_desc: "I don't settle for just backend codes; I prepare the project's logo, visual assets, and user interface (like the designs I prepared for Selek Elevator or my TURKPATENT applications) in professional corporate standards.",
        app_step4_title: "Development and Automation",
        app_step4_desc: "I bring the architecture I planned to life step by step, and to use my time most efficiently, I gain speed by automating repetitive tasks (like the video rendering and sharing pipelines I set up for my YouTube and TikTok channels) with scripts.",
        app_step5_title: "Testing and Optimization",
        app_step5_desc: "I test the systems I developed in edge cases (with the problem-solving discipline I acquired at the 42 Istanbul piscine), and I make improvements until I am sure that everything from web scraping modules to API endpoints works flawlessly.",

        nav_about: "About", nav_projects: "Projects", nav_services: "Services", nav_ai: "Working with AI", nav_education: "Education", nav_contact: "Contact",
        services_eyebrow: "For businesses",
        services_title: "Looking for a website or management software for your business?",
        services_desc: "Fixed-price website packages, industry-specific solutions, and custom management software. Clear scope, clear delivery time, no surprise costs.",
        services_btn: "See Services and Pricing",
        hero_eyebrow: "Software Engineering Student · Founder",
        hero_title: "Hello, I'm Onur.",
        hero_subtitle: "I code the technologies of the future.",
        hero_desc: "Blending engineering discipline with modern technologies, I build scalable and innovative products in the digital world. With the vision of a developer and founder, I don't just write code; I design high-performance, impactful, end-to-end user experiences.",
        hero_btn_projects: "View My Projects", hero_btn_ai: "How Do I Work?",
        projects_eyebrow: "Selected work", title_projects: "Projects", projects_intro: "Each project is presented through its need, development process, and resulting solution.",
        featured_badge: "Featured Project", project_salon_title: "Beauty Center Management Dashboard", project_salon_summary: "A comprehensive web application that manages appointments, customers, staff, sales, and business reports in one place.",
        tag_appointment: "Appointments", tag_cash: "Cash Flow", tag_reports: "Reports", tag_staff: "Staff",
        project_1_title: "Corporate Textile Website", project_1_summary: "A responsive website presenting a textile company's products and corporate identity online.",
        project_2_title: "Towing Service Demo Website", project_2_summary: "A concept project focused on quick contact and mobile use for local service businesses.",
        project_3_title: "Student Note-Sharing Platform", project_3_summary: "A functional platform prototype where students can upload, filter, and share course resources.", project_btn_text: "View Project",
        ai_eyebrow: "A transparent approach", ai_title: "How do I use artificial intelligence?",
        ai_desc_1: "I use AI not only to generate code, but also to understand business problems, extract requirements, plan development stages, investigate errors, prepare test scenarios, and create documentation.",
        ai_desc_2: "Instead of trying to create a project with a single prompt, I divide it into small, verifiable stages. Product decisions, testing, and responsibility for the final result remain mine.",
        step_1_title: "Understand the need", step_1_desc: "Clarify the problem, user, and success criteria.", step_2_title: "Scope and plan", step_2_desc: "Define features, boundaries, and development order.", step_3_title: "Iterative development", step_3_desc: "Implement each feature in small, traceable steps.", step_4_title: "Review and test", step_4_desc: "Test regular use along with invalid and edge cases.", step_5_title: "Improve", step_5_desc: "Refine errors and user experience based on feedback.", step_6_title: "Prepare for release", step_6_desc: "Run final checks, document, and hand over safely.",
        ai_note: "AI helps me develop faster; understanding the output, reviewing it, and taking responsibility for it are central to how I work.",
        education_eyebrow: "My learning path", title_education: "Education",
        edu_1_title: "Doğuş University · Software Engineering", edu_1_status: "Bachelor's degree · In progress", edu_2_title: "Udemy · HTML, CSS and JavaScript", edu_2_status: "Advanced training", edu_3_title: "Udemy · C and C++ Programming", edu_3_status: "Advanced training", edu_4_title: "42 Istanbul · Piscine", edu_4_status: "Intensive program · 2026",
        contact_eyebrow: "Contact", contact_title: "Let's talk about a project or an idea.", contact_desc: "You can reach me through the channels below about my projects, working process, or freelance work.",
        modal_eyebrow: "Project summary", footer_text: "Learning, building, and creating."
    }
};

let currentLang = localStorage.getItem("lang") === "en" ? "en" : "tr";

function changeLanguage(lang) {
    document.querySelectorAll("[data-lang-key]").forEach((element) => {
        const value = translations[lang][element.dataset.langKey];
        if (value) element.textContent = value;
    });
    root.lang = lang;
    langToggle.textContent = lang === "tr" ? "EN" : "TR";
    currentLang = lang;
    localStorage.setItem("lang", lang);
}

langToggle.addEventListener("click", () => changeLanguage(currentLang === "tr" ? "en" : "tr"));
changeLanguage(currentLang);
document.getElementById("current-year").textContent = new Date().getFullYear();

const modal = document.getElementById("modal");
const modalContent = modal.querySelector(".modal-content");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");
const modalSlider = document.getElementById("modal-slider");
const closeModalButton = modal.querySelector(".close-modal");
const previousButton = modal.querySelector(".slider-nav.prev");
const nextButton = modal.querySelector(".slider-nav.next");
let currentSlide = 0;
let totalSlides = 0;
let lastFocusedElement = null;

function updateSlider() {
    modalSlider.style.transform = `translateX(-${currentSlide * 100}%)`;
}

function stopModalVideos() {
    modalSlider.querySelectorAll("video").forEach((video) => video.pause());
}

function closeModal() {
    stopModalVideos();
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
    body.classList.remove("modal-open");
    lastFocusedElement?.focus();
}

document.querySelectorAll(".open-modal-btn").forEach((button) => {
    button.addEventListener("click", () => {
        lastFocusedElement = button;
        modalTitle.textContent = button.dataset[`title${currentLang === "tr" ? "Tr" : "En"}`];
        modalDesc.innerHTML = button.dataset[`desc${currentLang === "tr" ? "Tr" : "En"}`];
        modalSlider.replaceChildren();
        currentSlide = 0;
        const mediaItems = button.dataset.media.split(",").map((item) => item.trim()).filter(Boolean);

        mediaItems.forEach((item) => {
            const slide = document.createElement("div");
            slide.className = "slider-item";
            if (item.toLowerCase().endsWith(".mp4")) {
                const video = document.createElement("video");
                video.src = item;
                video.controls = true;
                video.muted = true;
                video.playsInline = true;
                video.preload = "metadata";
                slide.appendChild(video);
            } else {
                const image = document.createElement("img");
                image.src = item;
                image.alt = `${modalTitle.textContent} görseli`;
                image.loading = "lazy";
                slide.appendChild(image);
            }
            modalSlider.appendChild(slide);
        });

        totalSlides = mediaItems.length;
        previousButton.hidden = totalSlides < 2;
        modalSlider.parentElement.style.display = totalSlides === 0 ? "none" : "block";
        nextButton.hidden = totalSlides < 2;
        updateSlider();
        modal.classList.add("active");
        modal.setAttribute("aria-hidden", "false");
        body.classList.add("modal-open");
        modalContent.focus();
    });
});

nextButton.addEventListener("click", () => { currentSlide = (currentSlide + 1) % totalSlides; updateSlider(); });
previousButton.addEventListener("click", () => { currentSlide = (currentSlide - 1 + totalSlides) % totalSlides; updateSlider(); });

document.querySelectorAll(".he-preview-shot").forEach((shot) => {
    shot.addEventListener("click", () => {
        const card = shot.closest(".project-card");
        const openBtn = card?.querySelector(".open-modal-btn");
        if (!openBtn) return;
        openBtn.click();
        const targetSlide = Number(shot.dataset.slide || 0);
        if (!Number.isNaN(targetSlide) && targetSlide >= 0 && targetSlide < totalSlides) {
            currentSlide = targetSlide;
            updateSlider();
        }
    });
});
closeModalButton.addEventListener("click", closeModal);
modal.addEventListener("click", (event) => { if (event.target === modal) closeModal(); });
document.addEventListener("keydown", (event) => {
    if (!modal.classList.contains("active")) return;
    if (event.key === "Escape") closeModal();
    if (event.key === "ArrowRight" && totalSlides > 1) { currentSlide = (currentSlide + 1) % totalSlides; updateSlider(); }
    if (event.key === "ArrowLeft" && totalSlides > 1) { currentSlide = (currentSlide - 1 + totalSlides) % totalSlides; updateSlider(); }
});


