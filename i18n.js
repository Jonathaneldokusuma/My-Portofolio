/* EN / ID language switch. English is the source text in the HTML; this swaps text
   nodes to Indonesian and back. Dynamic panels (projects, world topics) are watched. */
(() => {
  "use strict";
  const ID = {
    // header / nav
    "Skip to content": "Langsung ke konten",
    "INDEPENDENT DEVELOPER": "DEVELOPER INDEPENDEN",
    "INDEX": "BERANDA",
    "01 / INTRODUCTION": "01 / PERKENALAN",
    "WORKS": "KARYA",
    "02 / PROJECT ARCHIVE": "02 / ARSIP PROYEK",
    "PROFILE": "PROFIL",
    "03 / THE DEVELOPER": "03 / SANG DEVELOPER",
    "WORLD": "DUNIA",
    "04 / TECH STACK": "04 / TEKNOLOGI",
    "CONTACT": "KONTAK",
    "05 / LET’S CONNECT": "05 / MARI TERHUBUNG",
    "MOTION ON": "GERAK AKTIF",
    "MOTION OFF": "GERAK MATI",
    "SOUND OFF": "SUARA MATI",
    "SOUND ON": "SUARA AKTIF",
    "01 / INDEX": "01 / BERANDA",
    "02 / WORKS": "02 / KARYA",
    "03 / PROFILE": "03 / PROFIL",
    "04 / EXPERTISE": "04 / KEAHLIAN",
    "05 / CONTACT": "05 / KONTAK",
    // hero
    "DRAG TO ROTATE · CLICK TO SHATTER": "GESER UNTUK MEMUTAR · KLIK UNTUK MEMECAH",
    "FIELD NOTES / 001": "CATATAN LAPANGAN / 001",
    "AVAILABLE FOR INTERNSHIPS": "TERBUKA UNTUK MAGANG",
    "DESIGN THE INTERFACE.": "RANCANG ANTARMUKA.",
    "ENGINEER THE EXPERIENCE.": "BANGUN PENGALAMANNYA.",
    "WEB & MOBILE DEVELOPER": "DEVELOPER WEB & MOBILE",
    "From the first wireframe to the final interaction.": "Dari wireframe pertama hingga interaksi terakhir.",
    "Building useful digital experiences, one project at a time.": "Membangun pengalaman digital yang berguna, satu proyek demi satu proyek.",
    "EXPLORE": "JELAJAHI",
    "SELECTED WORKS": "KARYA PILIHAN",
    "INFORMATICS / THIRD YEAR": "INFORMATIKA / TAHUN KETIGA",
    "SCROLL TO EXPLORE": "GULIR UNTUK MENJELAJAH",
    // works
    "02 / SELECTED WORKS": "02 / KARYA PILIHAN",
    "IDEAS → INTERFACES → APPLICATIONS": "IDE → ANTARMUKA → APLIKASI",
    "PROJECT": "ARSIP",
    "ARCHIVE": "PROYEK",
    "A selection of applications, experiments,": "Pilihan aplikasi, eksperimen,",
    "and problems turned into working software.": "dan masalah yang diubah menjadi perangkat lunak nyata.",
    "BOOKING & MANAGEMENT": "BOOKING & MANAJEMEN",
    "WEB & MOBILE PLATFORM": "PLATFORM WEB & MOBILE",
    "DONATION PLATFORM PROTOTYPE": "PROTOTIPE PLATFORM DONASI",
    "ANTI-JUDOL CHROME EXTENSION": "EKSTENSI CHROME ANTI-JUDOL",
    "TRANSCRIPTION & SUMMARIES": "TRANSKRIPSI & RINGKASAN",
    "INTERACTIVE WEB EXPERIENCE": "PENGALAMAN WEB INTERAKTIF",
    "INTERFACE STUDY / ILLUSTRATIVE PREVIEW": "STUDI ANTARMUKA / PRATINJAU ILUSTRASI",
    "FULL-STACK APPLICATION": "APLIKASI FULL-STACK",
    "WEB & MOBILE PLATFORM ": "PLATFORM WEB & MOBILE",
    "TRANSCRIPTION & SUMMARY TOOL": "ALAT TRANSKRIPSI & RINGKASAN",
    "INTERACTIVE WEB APPLICATION": "APLIKASI WEB INTERAKTIF",
    "VIEW SOURCE ↗": "LIHAT KODE ↗",
    "LIVE DEMO ↗": "DEMO LANGSUNG ↗",
    "ALSO BUILT /": "JUGA DIBUAT /",
    "ALL REPOSITORIES ↗": "SEMUA REPOSITORI ↗",
    "A music studio booking system connecting a client portal, an internal management dashboard, and a Laravel API. Built around bookings, quotations, invoices, and realtime project updates.":
      "Sistem booking studio musik yang menghubungkan portal klien, dasbor manajemen internal, dan API Laravel. Dibangun seputar booking, penawaran harga, invoice, dan pembaruan proyek secara realtime.",
    "A home services platform with a customer app, a worker app, and a Laravel admin panel. Includes booking workflows, worker verification and badges, payments, worker deposits, and two-way job completion confirmation.":
      "Platform jasa rumah tangga dengan aplikasi pelanggan, aplikasi pekerja, dan panel admin Laravel. Mencakup alur pemesanan, verifikasi dan lencana pekerja, pembayaran, deposit pekerja, serta konfirmasi penyelesaian pekerjaan dua arah.",
    "A Flutter and Node.js prototype for donation and assistance workflows. Includes role-based dashboards, campaign search, realtime chat, and simulated donation payments.":
      "Prototipe Flutter dan Node.js untuk alur donasi dan bantuan. Mencakup dasbor berbasis peran, pencarian kampanye, chat realtime, dan simulasi pembayaran donasi.",
    "An experimental, local-first Chrome extension that blocks online-gambling domains and gambling search queries, with optional on-device page analysis using bundled OCR. Rule-based detection can produce false positives.":
      "Ekstensi Chrome eksperimental berbasis lokal yang memblokir domain dan pencarian judi online, dengan analisis halaman opsional di perangkat menggunakan OCR bawaan. Deteksi berbasis aturan dapat menghasilkan false positive.",
    "A YouTube transcript and extractive summary tool with a browser dashboard, Vercel API route, and command-line fallback. Browser-based Whisper transcription provides an option for videos without captions.":
      "Alat transkrip dan ringkasan ekstraktif YouTube dengan dasbor browser, rute API Vercel, dan cadangan command-line. Transkripsi Whisper di browser menjadi pilihan untuk video tanpa teks.",
    "An interactive gacha simulator for exploring drop probabilities, soft and hard pity, and a 50/50 rate-up system — without spending real money.":
      "Simulator gacha interaktif untuk menjelajahi peluang drop, soft dan hard pity, serta sistem rate-up 50/50 — tanpa menghabiskan uang sungguhan.",
    // profile
    "03 / DEVELOPER PROFILE": "03 / PROFIL DEVELOPER",
    "BEHIND THE INTERFACE": "DI BALIK ANTARMUKA",
    "CURIOUS BY NATURE. BUILDER BY PRACTICE.": "PENASARAN SECARA ALAMI. PEMBANGUN LEWAT PRAKTIK.",
    "ALWAYS": "SELALU",
    "IN": "TERUS",
    "PROGRESS.": "BERKEMBANG.",
    "I’m Jonathan, a third-year Informatics student who enjoys turning ideas into things people can use.":
      "Saya Jonathan, mahasiswa Informatika tahun ketiga yang senang mengubah ide menjadi sesuatu yang bisa digunakan orang.",
    "At University Pignatelli Triputra, I’m developing my skills across web development, mobile applications, and interface design. My projects connect React interfaces, Flutter experiences, Laravel APIs, and realtime services.":
      "Di Universitas Pignatelli Triputra, saya mengembangkan kemampuan di bidang pengembangan web, aplikasi mobile, dan desain antarmuka. Proyek saya menghubungkan antarmuka React, pengalaman Flutter, API Laravel, dan layanan realtime.",
    "I’m also exploring practical AI tools, browser extensions, and game prototypes. I learn by building, testing ideas, and finding a better way to solve the next problem.":
      "Saya juga menjelajahi alat AI praktis, ekstensi browser, dan prototipe game. Saya belajar dengan membangun, menguji ide, dan mencari cara yang lebih baik untuk menyelesaikan masalah berikutnya.",
    "EDUCATION": "PENDIDIKAN",
    "S1 Informatics": "S1 Informatika",
    "University Pignatelli Triputra · 2024–present": "Universitas Pignatelli Triputra · 2024–sekarang",
    "COMMUNITY": "KOMUNITAS",
    "Former Google Student Ambassador": "Mantan Google Student Ambassador",
    "NEXT CHAPTER": "BAB BERIKUTNYA",
    "Internships & collaboration": "Magang & kolaborasi",
    "MORE ON LINKEDIN": "SELENGKAPNYA DI LINKEDIN",
    // skills / world
    "04 / TOOLS & TECHNOLOGIES": "04 / ALAT & TEKNOLOGI",
    "THE TOOLKIT KEEPS EVOLVING": "PERANGKAT YANG TERUS BERKEMBANG",
    "BUILT WITH": "DIBANGUN DENGAN",
    "INTENTION.": "TUJUAN.",
    "The right tools for the problem.": "Alat yang tepat untuk setiap masalah.",
    "Skills developed through hands-on project work.": "Keahlian yang diasah lewat pengerjaan proyek nyata.",
    "THE DEVELOPER’S WORLD": "DUNIA SANG DEVELOPER",
    "EXPLORE": "JELAJAHI",
    "MY UNIVERSE.": "SEMESTAKU.",
    "IDENTITY": "IDENTITAS",
    "THE DEVELOPER": "SANG DEVELOPER",
    "INTERFACES & EXPERIENCES": "ANTARMUKA & PENGALAMAN",
    "CROSS-PLATFORM APPLICATIONS": "APLIKASI LINTAS PLATFORM",
    "CONNECTED SYSTEMS": "SISTEM TERHUBUNG",
    "DESIGN": "DESAIN",
    "STRUCTURE & INTERACTION": "STRUKTUR & INTERAKSI",
    "EXPERIMENTS": "EKSPERIMEN",
    "CURIOSITY IN PRACTICE": "RASA INGIN TAHU DALAM PRAKTIK",
    "EXPLORE MORE ↗": "JELAJAHI LEBIH ↗",
    "← PREVIOUS": "← SEBELUMNYA",
    "NEXT →": "BERIKUTNYA →",
    "← ALL TOPICS": "← SEMUA TOPIK",
    "MOBILE EXPERIENCES": "PENGALAMAN MOBILE",
    "DESIGN & INTERACTION": "DESAIN & INTERAKSI",
    "STAYING CURIOUS": "TETAP PENASARAN",
    "Jonathan Eldo Kusuma. Third-year Informatics student, web and mobile developer, and curious interface designer. My JEK mark is the starting point for this little universe.":
      "Jonathan Eldo Kusuma. Mahasiswa Informatika tahun ketiga, developer web dan mobile, sekaligus desainer antarmuka yang selalu penasaran. Logo JEK adalah titik awal semesta kecil ini.",
    "I connect thoughtful interfaces with useful application logic. Tungku Studio brings React, a Laravel API, and Firebase together for music studio bookings and management.":
      "Saya menghubungkan antarmuka yang matang dengan logika aplikasi yang berguna. Tungku Studio memadukan React, API Laravel, dan Firebase untuk booking dan manajemen studio musik.",
    "Building applications across screens with Flutter and Dart. TOMAS connects customers and service providers, while NSD explores donation and assistance workflows.":
      "Membangun aplikasi lintas layar dengan Flutter dan Dart. TOMAS menghubungkan pelanggan dengan penyedia jasa, sementara NSD menjelajahi alur donasi dan bantuan.",
    "The logic behind the interface: APIs, authentication, role-based workflows, and realtime updates. My projects explore Laravel, Express, Firebase, and Socket.IO.":
      "Logika di balik antarmuka: API, autentikasi, alur berbasis peran, dan pembaruan realtime. Proyek saya menjelajahi Laravel, Express, Firebase, dan Socket.IO.",
    "Structure, hierarchy, and feedback turn a screen into an experience. I use Figma to explore interfaces and bring those ideas into responsive, interactive web layouts.":
      "Struktur, hierarki, dan umpan balik mengubah layar menjadi pengalaman. Saya memakai Figma untuk menjelajahi antarmuka lalu mewujudkannya menjadi tata letak web yang responsif dan interaktif.",
    "Experiments are where I learn. Browser extensions, transcription tools, probability simulators, and particle scenes let me try new ideas and understand how things work.":
      "Eksperimen adalah tempat saya belajar. Ekstensi browser, alat transkripsi, simulator peluang, dan adegan partikel membantu saya mencoba ide baru dan memahami cara kerja sesuatu.",
    "Interfaces with structure,": "Antarmuka yang terstruktur,",
    "clarity, and interaction.": "jelas, dan interaktif.",
    "Application logic that": "Logika aplikasi yang",
    "connects the experience.": "menghubungkan pengalaman.",
    "One idea. Multiple": "Satu ide. Banyak",
    "ways to experience it.": "cara untuk merasakannya.",
    "From initial concept": "Dari konsep awal",
    "to a shareable result.": "hingga hasil yang siap dibagikan.",
    "DESIGN & WORKFLOW": "DESAIN & ALUR KERJA",
    "Android & Web": "Android & Web",
    "API Integration": "Integrasi API",
    "Responsive Layouts": "Tata Letak Responsif",
    "UI Design & Prototyping": "Desain UI & Prototipe",
    // contact
    "05 / OPEN CHANNEL": "05 / SALURAN TERBUKA",
    "OPEN TO WHAT’S NEXT": "TERBUKA UNTUK LANGKAH BERIKUTNYA",
    "HAVE AN IDEA, AN OPPORTUNITY, OR A QUESTION?": "PUNYA IDE, PELUANG, ATAU PERTANYAAN?",
    "LET’S BUILD": "MARI MEMBANGUN",
    "SOMETHING.": "SESUATU.",
    "I’m looking for internships and collaborations in": "Saya mencari peluang magang dan kolaborasi di bidang",
    "web development, software engineering, and UI design.": "pengembangan web, rekayasa perangkat lunak, dan desain UI.",
    "COPY EMAIL": "SALIN EMAIL",
    "BACK TO TOP ↑": "KEMBALI KE ATAS ↑",
    "THE EXPERIENCE HAS A SOUNDTRACK.": "PENGALAMAN INI PUNYA SOUNDTRACK.",
    "PLAY SOUNDTRACK": "PUTAR SOUNDTRACK",
    "DOWNLOAD CV": "UNDUH CV",
    // PV layer (chapters, letters, cutscene)
    "Ideas become interfaces.": "Ide menjadi antarmuka.",
    "Every builder begins somewhere.": "Setiap pembangun berawal dari suatu tempat.",
    "Tools are only a way of holding the idea.": "Alat hanyalah cara untuk menggenggam ide.",
    "What should we build next?": "Apa yang sebaiknya kita bangun selanjutnya?",
    "CHAPTER 02 · WORKS": "BAB 02 · KARYA",
    "CHAPTER 03 · PROFILE": "BAB 03 · PROFIL",
    "CHAPTER 04 · TOOLKIT": "BAB 04 · PERANGKAT",
    "CHAPTER 05 · CONTACT": "BAB 05 · KONTAK",
    "Why do we build?": "Mengapa kita membangun?",
    "Why does an interface speak?": "Mengapa sebuah antarmuka berbicara?",
    "One idea. Many ways to hold it.": "Satu ide. Banyak cara menggenggamnya.",
    "PRESENTS": "MEMPERSEMBAHKAN",
    // typed questions
    "What turns an idea into an app?": "Apa yang mengubah ide menjadi aplikasi?",
    "Why learn by building?": "Mengapa belajar dengan membangun?",
    "Why Figma before code?": "Mengapa Figma sebelum kode?",
    "How does an API work?": "Bagaimana API bekerja?",
    "Why Laravel for the backend?": "Mengapa Laravel untuk backend?",
    "Flutter or native?": "Flutter atau native?",
    "How do websockets stay realtime?": "Bagaimana websocket tetap realtime?",
    "What makes an interface feel fast?": "Apa yang membuat antarmuka terasa cepat?",
    "Why React?": "Mengapa React?",
    "Where does the data live?": "Di mana data tinggal?",
  };

  const html = document.documentElement;
  let lang = "en";
  let saved = null;
  try { saved = localStorage.getItem("jekLang"); } catch {}
  lang = saved || ((navigator.language || "").toLowerCase().startsWith("id") ? "id" : "en");
  const REV = Object.fromEntries(Object.entries(ID).map(([k, v]) => [v, k]));
  const orig = new WeakMap(); // text node -> English source

  // exposed so typewriter / cutscene code can translate strings they type
  window.jekT = (s) => (lang === "id" && ID[s]) || s;
  window.jekLang = () => lang;

  function swap(node) {
    const raw = node.nodeValue;
    if (!raw || !raw.trim()) return;
    let en = orig.get(node);
    const cur = raw.trim();
    // text replaced by app code since last pass: treat the new text as the source
    if (!en || (cur !== en && cur !== ID[en])) { en = REV[cur] || cur; orig.set(node, en); }
    const want = lang === "id" ? ID[en] || en : en;
    if (cur !== want) node.nodeValue = raw.replace(cur, want);
  }
  function apply(root = document.body) {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => (n.parentElement?.closest("script,style,.relic-question,.question,.cv-tc") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
    });
    while (w.nextNode()) swap(w.currentNode);
  }
  // watch panels whose text is rewritten by other scripts
  let busy = false;
  const mo = new MutationObserver((ms) => {
    if (busy || lang === "en") return;
    busy = true;
    for (const m of ms) {
      if (m.type === "characterData") swap(m.target);
      else m.addedNodes.forEach((n) => (n.nodeType === 3 ? swap(n) : n.nodeType === 1 && apply(n)));
    }
    busy = false;
  });

  function setLang(next) {
    lang = next;
    try { localStorage.setItem("jekLang", lang); } catch {}
    html.lang = lang;
    apply();
    btn.innerHTML = `<b class="${lang === "en" ? "on" : ""}">EN</b><i>/</i><b class="${lang === "id" ? "on" : ""}">ID</b>`;
    btn.setAttribute("aria-label", lang === "en" ? "Ganti ke Bahasa Indonesia" : "Switch to English");
    document.querySelectorAll(".question[data-q]").forEach((q) => (q.textContent = window.jekT(q.dataset.q)));
    document.querySelectorAll("[data-cv]").forEach((a) => {
      a.href = lang === "id" ? "cv-id.pdf" : "cv-en.pdf";
      a.setAttribute("download", lang === "id" ? "CV_Jonathan_Eldo_Kusuma_ID.pdf" : "CV_Jonathan_Eldo_Kusuma_EN.pdf");
    });
    document.dispatchEvent(new CustomEvent("jek:lang", { detail: { lang } }));
  }

  const btn = document.createElement("button");
  btn.className = "lang-toggle";
  btn.type = "button";
  btn.addEventListener("click", () => setLang(lang === "en" ? "id" : "en"));
  const tools = document.querySelector(".header-tools");
  tools?.insertBefore(btn, tools.querySelector("#motionToggle"));

  const start = () => {
    setLang(lang);
    ["projectPanel", "worldDetail", "pvIntro", "contactStatus"].forEach((id) => {
      const n = document.getElementById(id);
      if (n) mo.observe(n, { childList: true, subtree: true, characterData: true });
    });
    mo.observe(document.body, { childList: true }); // pvIntro / chapter strips added later
    document.querySelectorAll("header, .hero").forEach((n) => mo.observe(n, { childList: true, subtree: true, characterData: true }));
  };
  // run after the other deferred scripts have built their DOM
  if (document.readyState === "complete") start();
  else addEventListener("load", start);
  setTimeout(() => apply(), 300);
})();
