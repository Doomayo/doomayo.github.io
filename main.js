/* ==========================================================================
   Waheed Abdulbaki Shurbaji — Portfolio Logic
   - Bilingual DE / EN content (verified against repo documents)
   - Word-by-word About reveal on scroll
   - Hero visual subtle scale/fade on scroll
   - GSAP ScrollTrigger pinned section (desktop + no-reduced-motion only)
   - Lazy-loaded muted videos with poster images
   - Accessible project detail modal + mobile full-screen menu
   ========================================================================== */

(function () {
  "use strict";

  const CONTENT = {
    de: {
      skip: "Zum Inhalt springen",
      nav: {
        about: "Über mich",
        featured: "Fokus",
        experience: "Erfahrung",
        projects: "Projekte",
        skills: "Skills",
        contact: "Kontakt",
      },
      hero: {
        eyebrow: "Lübeck, Deutschland • Medizinische Informatik",
        title: "Waheed Abdulbaki Shurbaji",
        subtitle: "Medizinische Informatik, klinische KI-Pipelines und medizinische Bildverarbeitung.",
        ctaProjects: "Projekte ansehen",
        ctaContact: "Kontakt aufnehmen",
      },
      about: {
        eyebrow: "Über mich",
        statement:
          "Ich bin B.Sc.-Student der Medizinischen Informatik an der Universität zu Lübeck. Als Werkstudent in der Klinik für Psychiatrie am UKSH Lübeck arbeite ich an großskaliger Textannotation, KI-Pipelines für prädiktive Gesundheitsmodelle und Risikoprävention. Zuvor unterstützte ich bei Baader Projekte in der medizinischen Bildverarbeitung und Automatisierung — ergänzt durch meine selbstständige Tätigkeit als IT-Berater.",
        meta: {
          studyLabel: "Studium",
          studyValue: "B.Sc. Medizinische Informatik, Universität zu Lübeck",
          researchLabel: "Forschung",
          researchValue: "Klinik für Psychiatrie, UKSH Lübeck",
          locationLabel: "Standort",
          locationValue: "Lübeck, Deutschland",
        },
      },
      featured: {
        eyebrow: "Ausgewähltes Projekt",
        title: "Hirntumor-Segmentierung aus MRT-Scans",
        lead: "Zweistufige klassische Bildverarbeitungs-Pipeline auf multimodalen BraTS-2020-MRT-Daten (FLAIR & T1ce) — von der Normalisierung bis zur Dice-Evaluation.",
        cta: "Vollständige Dokumentation & Demos öffnen",
        steps: [
          {
            num: "01",
            title: "Preprocessing & Ödem-Segmentierung (FLAIR)",
            text: "1.–99.-Perzentil-Clipping und Min-Max-Normalisierung auf [0, 255]. Seed-Extraktion (253–255), Region Growing, morphologische Operatoren (Opening, Closing, Fillhole, Erosion) und Extraktion der größten Komponente.",
            mediaType: "image",
            src: "assets/media/tumor_thumbnail.jpg",
            alt: "Übersicht der MRT-Hirntumorsegmentierung",
          },
          {
            num: "02",
            title: "Tumorkern-Extraktion innerhalb des Ödems (T1ce)",
            text: "Übertragung der Ödem-Maske auf T1ce-Scans zum Zuschneiden der Zielregion, gefolgt von einer zweistufigen Tumorsegmentierung mit Postprocessing und anschließender Fusion beider Ergebnisse.",
            mediaType: "video",
            src: "assets/media/tumor_demo1.mp4",
            poster: "assets/media/tumor_demo1_poster.jpg",
            alt: "Demo 1 der MRT-Tumorsegmentierung",
          },
          {
            num: "03",
            title: "Quantitative Evaluation (Dice-Koeffizient)",
            text: "Getrennte Auswertung gegen BraTS-2020-Ground-Truth: Tumor-Label erreicht 0,8–0,9 Dice; diffuse Ödemgrenzen bleiben herausfordernder (< 0,5) und zeigen klar die Grenzen rein klassischer Seed-Verfahren.",
            mediaType: "video",
            src: "assets/media/tumor_demo2.mp4",
            poster: "assets/media/tumor_demo2_poster.jpg",
            alt: "Demo 2 der MRT-Tumorsegmentierung",
          },
        ],
      },
      experience: {
        eyebrow: "Werdegang",
        title: "Erfahrung",
        lead: "Forschung, industrielle Bildverarbeitung und IT-Beratung.",
        items: [
          {
            role: "Wissenschaftliche Hilfskraft / Werkstudent",
            org: "Klinik für Psychiatrie, UKSH Lübeck",
            period: "05/2026 – 09/2026",
            bullets: [
              "Großskalige Textannotation klinischer Datensätze.",
              "Aufbau von KI-Pipelines für prädiktive Gesundheitsmodelle.",
              "Forschung im Bereich Risikoprävention und datenbasierter Früherkennung.",
            ],
          },
          {
            role: "Werkstudent — Bildverarbeitung & Automatisierung",
            org: "Baader, Lübeck",
            period: "05/2023 – 04/2025",
            bullets: [
              "Verarbeitung und Qualitätssicherung großer Bilddatensätze für bildbasierte Algorithmen.",
              "Entwicklung und Optimierung von Automatisierungs-Pipelines.",
              "Mitarbeit an Entwicklungsprojekten in der industriellen und medizinischen Bildverarbeitung.",
            ],
          },
          {
            role: "Selbstständiger IT-Berater",
            org: "PC-Hardware & Systemberatung (Selbstständig)",
            period: "2012 – heute",
            bullets: [
              "Beratung, Zusammenbau und Wartung individueller Desktop-Systeme (macOS & Windows).",
              "Fehleranalyse, Kühlungskonzepte und praxisnahe Systemoptimierung.",
            ],
          },
        ],
      },
      projects: {
        eyebrow: "Ausgewählte Arbeiten",
        title: "Projekte",
        lead: "Jede Karte öffnet Details, Dokumentation und Medien.",
        openLabel: "Details öffnen",
        highlightsTitle: "Verifizierte Highlights",
        mediaTitle: "Medien & Dokumentation",
        pdfLabel: "PDF-Dokumentation öffnen",
        placeholderTag: "PLACEHOLDER",
        items: [
          {
            id: "polar-chess",
            span: "bento-card--wide",
            tag: "Translationale Psychiatrie • Biosignale • 2 Presseartikel",
            title: "Chess Meets Science — Multimodale Schach-Biometrie-Plattform",
            shortDesc:
              "Echtzeit-FastAPI- & macOS-Plattform zur Synchronisation von 4 Polar-H10-EKG-/HRV-Sensoren, 4-Kanal-PLUX-EDA und 2 elektronischen DGT-Schachbrettern.",
            longDesc:
              "Entwickelt für die Studie ‚Chess Meets Science‘ der Klinik für Psychiatrie und Psychotherapie (Translationale Psychiatrie, Universität zu Lübeck / UKSH) in Kooperation mit dem Lübecker Schachverein (LSV). Während Schnellschach-Partien (10+5) verankert die Plattform bis zu 4 Polar-H10-BLE-Brustgurte (130 Hz EKG, 200 Hz 3-Achsen-Beschleunigung, HR/RR, laufende HRV RMSSD/SDNN), 4-Kanal-PLUX-Hautleitfähigkeit (50 Hz, 16-Bit) sowie 2 elektronische DGT-Schachbretter samt Uhren (nativer 9600-Baud-Direct-USB-Binärtreiber 0x8E + LiveChess-WebSocket) auf einer gemeinsamen monotonen Host-Uhr — trennt kognitive Bedenkzeit von physischer Zugausführung und exportiert zugsynchronisierte Pre5s/Think/Post5s-CSVs sowie annotierte PGNs.",
            tech: "Python 3.13 • FastAPI • WebSockets • Bleak BLE • PLUX EDA • PySerial DGT USB • python-chess • PyObjC macOS",
            highlights: [
              "Paralleles 4-Spieler-Streaming: Polar H10 (130 Hz EKG, 200 Hz ACC, HR/RR/HRV) + 4-Kanal-PLUX-EDA (50 Hz) auf time.monotonic_ns() (~2–3,5 ms Taktstabilität)",
              "Nativer Direct-USB-Binärtreiber für DGT-Bretter & Uhren (0x86/0x8E/0x8D) mit Trennung von kognitiver Denkzeit und physischer Hand-Transit-Zeit",
              "Standalone-macOS-Cocoa-App (.app/.dmg) mit LAN-Live-Dashboard, 60-s-Signaltest und zugsynchronisierten CSV-/PGN-Exporten (6,33 % Ø CPU im 15-Min.-Volllasttest)",
              "Dokumentiert in den Berichten des Lübecker Schachvereins (Generalprobe & erstes Studienturnier)",
            ],
            cover: "assets/media/chess_dashboard_live.jpg",
            pdf: null,
            links: [
              {
                label: "LSV-Artikel: Teil II — Generalprobe",
                url: "https://lsv1873.de/2026/11/18/schach-trifft-wissenschaft-teil-ii-generalprobe/",
                primary: true,
              },
              {
                label: "LSV-Artikel: Teil III — Erstes Turnier der Uni-Studie",
                url: "https://lsv1873.de/2026/12/21/schach-trifft-wissenschaft-teil-iii-erstes-turnier-der-uni-studie/",
                primary: false,
              },
            ],
            videos: [],
            images: [
              {
                src: "assets/media/chess_dashboard_live.jpg",
                alt: "Live Dual-Board DGT E-Board #1 & #2 + Polar H10 Synchronized Move Monitor (Denkzeit vs. Hand-Transit)",
                wide: true,
              },
              {
                src: "assets/media/chess_lab_setup.jpg",
                alt: "4-Spieler-Messaufbau der CBBM-/LSV-Studie (2 DGT-Bretter & Uhren, 4 Polar H10, 4 Kameras & Live-Workstation)",
              },
              {
                src: "assets/media/chess_use_case_diagram.jpg",
                alt: "Systemarchitektur & Use-Case-Diagramm der multimodalen Messplattform",
              },
            ],
          },
          {
            id: "kis",
            span: "bento-card--narrow",
            tag: "Health-IT • JavaFX • HL7",
            title: "Krankenhausinformationssystem (KIS) & HL7",
            shortDesc:
              "JavaFX-17-MVC-Desktop-Anwendung für Patientenaufnahme, Fallverwaltung, Stationsübersicht und HL7-Schnittstelle.",
            longDesc:
              "Dokumentierte KIS-Anwendung mit rollenbasierter Anmeldung und Session-Tracking (AppSession), Patientenaufnahme inkl. Auto-Complete-Suche, Mehrfach-Kostenträger-Validierung (exakt 100 % Deckung), Fall- und OP-Statusübersicht sowie einer konfigurierbaren HL7-Schnittstelle (IP/Port, Standard localhost:39069) mit Nachrichtenverlauf. Persistenz über H2-SQL-Datenbank und SLF4J-Logging.",
            tech: "JavaFX 17+ • MVC & DI • Maven • H2 SQL • SLF4J • HL7",
            highlights: [
              "Rollenbasierter Login, AppSession-Auditing und nicht-skalierbares Klinik-Layout (1030×600)",
              "Patienten- & Fallaufnahme mit Kostenträger-100%-Validierung und Stationsübersicht",
              "HL7-Kommunikationsschnittstelle mit konfigurierbarem Ziel-Port und Nachrichten-Log",
            ],
            cover: "assets/media/mirth_connect_cover.png",
            pdf: "KIS Documentation.pdf",
            videos: [],
            images: [{ src: "assets/media/mirth_connect_cover.png", alt: "Mirth Connect / HL7 KIS Interoperability" }],
          },
          {
            id: "mad-machines",
            span: "bento-card--narrow",
            tag: "Softwarepraktikum • JavaFX",
            title: "Mad Machines — 2D-Physik-Puzzlespiel",
            shortDesc:
              "2D-Physik-Puzzlespiel (Java 11+, JavaFX, Maven) mit Editier- und Simulationsmodus zur Evaluierung physikalischen Denkens.",
            longDesc:
              "Im Softwarepraktikum (Team aus 4 Entwicklern, Release II – 25.06.2025) entwickeltes, von Crazy Machines inspiriertes 2D-Puzzlespiel für Menschen und KI-Agenten. Bietet Drag-and-Drop-Editiermodus, Physik-Simulation, RestrictedZone-Sperrbereiche, Sandbox, Level-Editor und interaktive Objekte wie Kette, Förderband, Zahnrad, Launcher und Schaufelrad.",
            tech: "Java 11+ • JavaFX • Maven • 2D-Physik • Level-Editor",
            highlights: [
              "Editiermodus (Drag & Drop), Simulationsmodus, Sandbox und Level-Editor",
              "Physikobjekte: Ball, Planke, Domino, Chain, ConveyorBelt, Gear, Launcher, PaddleWheel",
              "RestrictedZone-Validierung und reproduzierbarer Start über mvn clean javafx:run",
            ],
            cover: "assets/media/game_screenshot_1.jpg",
            pdf: "GameEngine_Manual.pdf",
            videos: [],
            images: [
              { src: "game_main_menu.png", alt: "Mad Machines Hauptmenü" },
              { src: "game_level_editor.png", alt: "Mad Machines Level-Editor" },
              { src: "assets/media/game_sandbox.jpg", alt: "Mad Machines Sandbox-Modus" },
              { src: "assets/media/game_instructions.jpg", alt: "Mad Machines Level-Anleitung" },
            ],
          },
          {
            id: "tumor",
            span: "bento-card--wide",
            tag: "Medical Imaging • BraTS 2020",
            title: "Hirntumor-Segmentierung aus MRT-Scans",
            shortDesc:
              "Zweistufige klassische Segmentierungs-Pipeline für Ödem (FLAIR) und Tumor (T1ce) mit Region Growing, Morphologie und Dice-Evaluation.",
            longDesc:
              "Gruppenprojekt in der Medizinischen Bildverarbeitung (Gruppe C, Universität zu Lübeck). Die Pipeline vereinheitlicht MRT-Intensitäten per 1.–99.-Perzentil-Clipping und Min-Max-Normalisierung, isoliert das Ödem in FLAIR-Scans mittels Seed-Extraktion, Region Growing und morphologischer Operatoren, überträgt die ROI auf T1ce und fusioniert zwei Tumorsegmentierungs-Durchläufe. Evaluiert auf BraTS-2020-Fällen per Dice-Koeffizient (Tumor: 0,8–0,9).",
            tech: "FLAIR / T1ce MRT • Region Growing • Morphologie • BraTS 2020 • Dice-Score",
            highlights: [
              "1.–99.-Perzentil-Clipping und Min-Max-Normalisierung [0, 255]",
              "FLAIR-Ödemsegmentierung (Seeds 253–255, Region Growing, Opening/Closing/Fillhole/Erosion)",
              "T1ce-Tumorkern-Segmentierung mit Fusion; Tumor-Dice-Score 0,8–0,9 auf BraTS 2020",
            ],
            cover: "assets/media/tumor_thumbnail.jpg",
            pdf: "MedizinischeBildverarbeitung_GruppeC.pdf",
            videos: [
              { src: "assets/media/tumor_demo1.mp4", poster: "assets/media/tumor_demo1_poster.jpg", label: "Segmentierungs-Demo 1" },
              { src: "assets/media/tumor_demo2.mp4", poster: "assets/media/tumor_demo2_poster.jpg", label: "Segmentierungs-Demo 2" },
            ],
            images: [],
          },
          {
            id: "job-agent",
            span: "bento-card--half",
            tag: "KI-Automatisierung • Externes Repo",
            title: "Automatisierte Bewerbungs- & CV-Pipeline",
            shortDesc:
              "Lokal betriebene n8n-Automatisierung für Stellensuche, Profil-Matching, Human-in-the-Loop-Freigabe und Terminabgleich.",
            longDesc:
              "Persönliches Automatisierungsprojekt (Code liegt außerhalb dieses Website-Repositories): Kombiniert einen lokalen Docker-Stack (n8n, Crawl4AI, SearXNG) mit LLM-gestützter Entwurfserstellung, Freigabe-Workflow über Messenger, automatisiertem PDF-Versand sowie Kalender-Konfliktprüfung.",
            tech: "n8n • Docker • Crawl4AI • LLM API • SMTP • Calendar Sync",
            highlights: [
              "Automatisierte Stellensuche und Profil-Abgleich in einem lokalen Docker-Stack",
              "Human-in-the-Loop-Freigabe vor jedem Versand",
              "Hinweis: Quellcode und Screenshots befinden sich in einem separaten privaten Projekt",
            ],
            cover: "assets/media/job_pipeline_cover.jpg",
            pdf: null,
            videos: [],
            images: [{ src: "assets/media/job_pipeline_cover.jpg", alt: "Automatisierte Bewerbungs- & CV-Pipeline Workflow" }],
          },
          {
            id: "shaghil-mokhak",
            span: "bento-card--half",
            tag: "Full-Stack Web • Externes Repo",
            title: "Shaghil Mokhak — Quiz- & Scharade-Web-App",
            shortDesc:
              "Interaktive Flask-Webanwendung für Team-Quizrunden und Scharaden mit Admin-Dashboard und Medienverwaltung.",
            longDesc:
              "Full-Stack-Webanwendung auf Basis von Flask und SQLAlchemy (Code liegt außerhalb dieses Website-Repositories). Enthält Kategorien, Team-Spielmechaniken, Medienfragen, ein Admin-CMS sowie Datenbank-Export und -Import.",
            tech: "Python • Flask • SQLAlchemy • JavaScript",
            highlights: [
              "Flask- und SQLAlchemy-Backend mit Admin-CMS und Datenbank-Backup/Import",
              "Unterstützung für Text-, Bild-, Audio- und Videofragen",
              "Hinweis: Quellcode und Screenshots befinden sich in einem separaten Projekt",
            ],
            cover: "assets/media/shaghil_mokhak_cover.jpg",
            pdf: null,
            videos: [],
            images: [{ src: "assets/media/shaghil_mokhak_cover.jpg", alt: "Shaghil Mokhak Quiz- & Scharade-Web-App" }],
          },
        ],
      },
      skills: {
        eyebrow: "Kompetenzen",
        title: "Skills & Technologien",
        lead: "Strukturiert nach Fachgebieten — ohne Prozentbalken.",
        groups: [
          { title: "Programmierung", items: ["Python", "Julia", "Java", "JavaScript", "Bash / Zsh"] },
          { title: "KI & Medizinische Bildverarbeitung", items: ["PyTorch", "DICOM", "CT / MRT-Segmentierung", "Textannotation", "Prädiktive Risikomodelle"] },
          { title: "Health-IT & Daten", items: ["HL7", "KIS-Schnittstellen", "SQL / H2", "Relationale & EAV-Modelle", "Datenschutz-Grundlagen"] },
          { title: "Automatisierung & Web", items: ["n8n", "Docker", "Flask", "JavaFX", "REST APIs"] },
          { title: "Engineering & Tools", items: ["Git", "Maven", "Jupyter", "Unit Testing", "Technische Dokumentation"] },
          { title: "Sprachen", items: ["Deutsch (Verhandlungssicher)", "Englisch (Fließend)", "Arabisch (Muttersprache)"] },
        ],
      },
      contact: {
        eyebrow: "Kontakt",
        title: "Lass uns sprechen.",
        sub: "Offen für Aufgaben in Medizinischer Informatik, KI-Engineering, medizinischer Bildverarbeitung und Softwareentwicklung.",
        emailBtn: "E-Mail schreiben",
        copyBtn: "waheedshurbaji@icloud.com kopieren",
        copied: "E-Mail-Adresse kopiert",
        location: "Lübeck, Schleswig-Holstein, Deutschland",
      },
    },

    en: {
      skip: "Skip to content",
      nav: {
        about: "About",
        featured: "Featured",
        experience: "Experience",
        projects: "Projects",
        skills: "Skills",
        contact: "Contact",
      },
      hero: {
        eyebrow: "Lübeck, Germany • Medical Informatics",
        title: "Waheed Abdulbaki Shurbaji",
        subtitle: "Medical Informatics, clinical AI pipelines, and medical imaging.",
        ctaProjects: "View projects",
        ctaContact: "Contact me",
      },
      about: {
        eyebrow: "About",
        statement:
          "I am a B.Sc. Medical Informatics student at the University of Lübeck. As a Research Assistant (working student) at the Department of Psychiatry, UKSH Lübeck, I work on large-scale text annotation, AI pipelines for predictive healthcare models, and risk-prevention research. Previously, I worked as a working student at Baader on medical imaging and automation — alongside self-employed IT consulting.",
        meta: {
          studyLabel: "Education",
          studyValue: "B.Sc. Medical Informatics, University of Lübeck",
          researchLabel: "Research",
          researchValue: "Department of Psychiatry, UKSH Lübeck",
          locationLabel: "Location",
          locationValue: "Lübeck, Germany",
        },
      },
      featured: {
        eyebrow: "Featured Project",
        title: "Brain Tumor Segmentation from MRI Scans",
        lead: "Two-stage classical image processing pipeline on multimodal BraTS 2020 MRI scans (FLAIR & T1ce) — from intensity normalization to Dice evaluation.",
        cta: "Open full documentation & demos",
        steps: [
          {
            num: "01",
            title: "Preprocessing & Edema Segmentation (FLAIR)",
            text: "1st–99th percentile clipping and Min-Max normalization to [0, 255]. Seed extraction (253–255), region growing, morphological operations (opening, closing, fill-hole, erosion), and largest connected component extraction.",
            mediaType: "image",
            src: "assets/media/tumor_thumbnail.jpg",
            alt: "MRI brain tumor segmentation overview",
          },
          {
            num: "02",
            title: "Tumor Core Extraction Inside Edema (T1ce)",
            text: "Maps the FLAIR edema mask onto T1ce scans to crop the region of interest, followed by two-pass tumor segmentation, postprocessing, and fusion of the resulting masks.",
            mediaType: "video",
            src: "assets/media/tumor_demo1.mp4",
            poster: "assets/media/tumor_demo1_poster.jpg",
            alt: "MRI tumor segmentation demo 1",
          },
          {
            num: "03",
            title: "Quantitative Evaluation (Dice Coefficient)",
            text: "Evaluated separately per label against BraTS 2020 ground truth: tumor core reaches 0.8–0.9 Dice, while diffuse edema boundaries remain harder (< 0.5), highlighting the sensitivity of seed-based classical methods.",
            mediaType: "video",
            src: "assets/media/tumor_demo2.mp4",
            poster: "assets/media/tumor_demo2_poster.jpg",
            alt: "MRI tumor segmentation demo 2",
          },
        ],
      },
      experience: {
        eyebrow: "Career",
        title: "Experience",
        lead: "Clinical research, medical imaging & automation, and IT consulting.",
        items: [
          {
            role: "Research Assistant (Working Student)",
            org: "Department of Psychiatry, UKSH Lübeck",
            period: "05/2026 – 09/2026",
            bullets: [
              "Large-scale text annotation of clinical datasets.",
              "Building AI pipelines for predictive healthcare models.",
              "Risk-prevention research and data-driven early detection.",
            ],
          },
          {
            role: "Working Student — Medical Imaging & Automation",
            org: "Baader, Lübeck",
            period: "05/2023 – 04/2025",
            bullets: [
              "Processing and quality assurance of large image datasets for vision algorithms.",
              "Developing and optimizing automation pipelines.",
              "Collaborating on R&D projects in medical and industrial image processing.",
            ],
          },
          {
            role: "Self-Employed IT Consultant",
            org: "PC Hardware & Systems Consulting (Self-Employed)",
            period: "2012 – Present",
            bullets: [
              "Consulting, assembly, and maintenance of custom desktop systems (macOS & Windows).",
              "Troubleshooting, cooling setups, and practical system optimization.",
            ],
          },
        ],
      },
      projects: {
        eyebrow: "Selected Work",
        title: "Projects",
        lead: "Select any card to inspect verified details, documentation, and media.",
        openLabel: "View details",
        highlightsTitle: "Verified Highlights",
        mediaTitle: "Media & Documentation",
        pdfLabel: "Open PDF documentation",
        placeholderTag: "PLACEHOLDER",
        items: [
          {
            id: "polar-chess",
            span: "bento-card--wide",
            tag: "Translational Psychiatry • Biosignals • 2 Press Articles",
            title: "Chess Meets Science — Multimodal Chess Biometrics Platform",
            shortDesc:
              "Real-time FastAPI & macOS platform synchronizing 4 Polar H10 ECG/HRV straps, 4-channel PLUX EDA, and 2 DGT Electronic Chessboards for cognitive stress research.",
            longDesc:
              "Built for the 'Chess Meets Science' study at the Department of Psychiatry and Psychotherapy (Translational Psychiatry, University of Lübeck / UKSH) in collaboration with Lübecker Schachverein (LSV). Across rapid chess tournaments (10+5), the platform anchors up to 4 Polar H10 BLE straps (130 Hz ECG, 200 Hz 3-axis accelerometer, HR/RR, rolling HRV RMSSD/SDNN), 4-channel PLUX electrodermal activity (50 Hz, 16-bit), and 2 physical DGT Electronic Chessboards & Clocks (native 9600-baud Direct USB 0x8E binary driver + LiveChess WebSocket fallback) onto a single host monotonic clock — separating cognitive think time from physical hand-transit delay and exporting move-aligned Pre5s/Think/Post5s CSVs and annotated PGNs.",
            tech: "Python 3.13 • FastAPI • WebSockets • Bleak BLE • PLUX EDA • PySerial DGT USB • python-chess • PyObjC macOS",
            highlights: [
              "Concurrent 4-player biometric streaming: Polar H10 (130 Hz ECG, 200 Hz ACC, HR/RR/HRV) + 4-channel PLUX 50 Hz EDA aligned on time.monotonic_ns() (~2–3.5 ms clock stability)",
              "Native Direct USB binary DGT E-Board & Clock driver (0x86/0x8E/0x8D) separating cognitive deliberation time from physical piece-transit delay",
              "Packaged as a standalone macOS Cocoa .app/.dmg with LAN live dashboard, 60 s pre-session signal check, and move-locked CSV/PGN exports (6.33% avg CPU in 15-min full-load test)",
              "Featured in Lübecker Schachverein reports (Dress Rehearsal & First University Study Tournament)",
            ],
            cover: "assets/media/chess_dashboard_live.jpg",
            pdf: null,
            links: [
              {
                label: "LSV Article: Part II — Dress Rehearsal",
                url: "https://lsv1873.de/2026/11/18/schach-trifft-wissenschaft-teil-ii-generalprobe/",
                primary: true,
              },
              {
                label: "LSV Article: Part III — First University Study Tournament",
                url: "https://lsv1873.de/2026/12/21/schach-trifft-wissenschaft-teil-iii-erstes-turnier-der-uni-studie/",
                primary: false,
              },
            ],
            videos: [],
            images: [
              {
                src: "assets/media/chess_dashboard_live.jpg",
                alt: "Live Dual-Board DGT E-Board #1 & #2 + Polar H10 Synchronized Move Monitor (Think Time vs. Hand-Transit Delay)",
                wide: true,
              },
              {
                src: "assets/media/chess_lab_setup.jpg",
                alt: "4-Player CBBM / LSV Tournament & Laboratory Setup (2 DGT Boards & Clocks, 4 Polar H10 Straps, 4 Cameras & Live Workstation)",
              },
              {
                src: "assets/media/chess_use_case_diagram.jpg",
                alt: "System Architecture & Multimodal Hardware Use-Case Diagram",
              },
            ],
          },
          {
            id: "kis",
            span: "bento-card--narrow",
            tag: "Health-IT • JavaFX • HL7",
            title: "Hospital Information System (KIS) & HL7",
            shortDesc:
              "JavaFX 17+ MVC desktop application for patient admission, case management, ward overview, and HL7 messaging.",
            longDesc:
              "Documented KIS desktop application featuring role-based login and session tracking (AppSession), patient admission with auto-complete search, multi-insurance validation (enforcing exactly 100% coverage allocation), ward and surgery overview, and a configurable HL7 interface (IP/port, default localhost:39069) with sent-message history. Uses H2 SQL persistence and SLF4J logging.",
            tech: "JavaFX 17+ • MVC & DI • Maven • H2 SQL • SLF4J • HL7",
            highlights: [
              "Role-based login, AppSession auditing, and fixed workstation layout (1030×600)",
              "Patient & case admission with 100% insurance allocation validation and ward overview",
              "HL7 communication interface with configurable destination port and message history log",
            ],
            cover: "assets/media/mirth_connect_cover.png",
            pdf: "KIS Documentation.pdf",
            videos: [],
            images: [{ src: "assets/media/mirth_connect_cover.png", alt: "Mirth Connect / HL7 HIS Interoperability" }],
          },
          {
            id: "mad-machines",
            span: "bento-card--narrow",
            tag: "Software Engineering • JavaFX",
            title: "Mad Machines — 2D Physics Puzzle Game",
            shortDesc:
              "2D physics-based puzzle game (Java 11+, JavaFX, Maven) with edit and simulation modes built to evaluate physical reasoning.",
            longDesc:
              "Developed in a 4-person software engineering team (Release II – 25.06.2025) and inspired by Crazy Machines, designed to evaluate physical reasoning in humans and AI agents. Features drag-and-drop editing, 2D physics simulation, RestrictedZone enforcement, sandbox mode, level editor, and interactive objects including chains, conveyor belts, gears, launchers, and paddle wheels.",
            tech: "Java 11+ • JavaFX • Maven • 2D Physics • Level Editor",
            highlights: [
              "Edit mode (drag & drop), simulation mode, sandbox, and level editor",
              "Physics objects: Ball, Plank, Domino, Chain, ConveyorBelt, Gear, Launcher, PaddleWheel",
              "RestrictedZone validation and reproducible launch via mvn clean javafx:run",
            ],
            cover: "assets/media/game_screenshot_1.jpg",
            pdf: "GameEngine_Manual.pdf",
            videos: [],
            images: [
              { src: "game_main_menu.png", alt: "Mad Machines main menu" },
              { src: "game_level_editor.png", alt: "Mad Machines level editor" },
              { src: "assets/media/game_sandbox.jpg", alt: "Mad Machines sandbox mode" },
              { src: "assets/media/game_instructions.jpg", alt: "Mad Machines level instructions" },
            ],
          },
          {
            id: "tumor",
            span: "bento-card--wide",
            tag: "Medical Imaging • BraTS 2020",
            title: "Brain Tumor Segmentation from MRI Scans",
            shortDesc:
              "Two-stage classical segmentation pipeline for edema (FLAIR) and tumor core (T1ce) using region growing, morphology, and Dice evaluation.",
            longDesc:
              "University of Lübeck Medical Image Processing group project (Group C). Standardizes MRI intensities via 1st–99th percentile clipping and Min-Max normalization, isolates hyperintense edema in FLAIR via seed extraction, region growing, and morphological operators, crops the ROI on T1ce, and fuses two tumor segmentation passes. Evaluated on BraTS 2020 cases with Dice coefficient (0.8–0.9 on tumor core).",
            tech: "FLAIR / T1ce MRI • Region Growing • Morphology • BraTS 2020 • Dice Score",
            highlights: [
              "1st–99th percentile clipping and Min-Max normalization to [0, 255]",
              "FLAIR edema isolation (seeds 253–255, region growing, opening/closing/fill-hole/erosion)",
              "T1ce tumor core extraction with fusion; 0.8–0.9 tumor Dice score on BraTS 2020",
            ],
            cover: "assets/media/tumor_thumbnail.jpg",
            pdf: "MedizinischeBildverarbeitung_GruppeC.pdf",
            videos: [
              { src: "assets/media/tumor_demo1.mp4", poster: "assets/media/tumor_demo1_poster.jpg", label: "Segmentation Demo 1" },
              { src: "assets/media/tumor_demo2.mp4", poster: "assets/media/tumor_demo2_poster.jpg", label: "Segmentation Demo 2" },
            ],
            images: [],
          },
          {
            id: "job-agent",
            span: "bento-card--half",
            tag: "AI Automation • External Repo",
            title: "Automated Job Application & CV Pipeline",
            shortDesc:
              "Self-hosted n8n automation for job discovery, profile matching, human-in-the-loop approval, and interview scheduling.",
            longDesc:
              "Personal automation project (source code lives outside this website repository): combines a local Docker stack (n8n, Crawl4AI, SearXNG) with LLM-assisted drafting, messenger approval before sending, automated PDF email dispatch, and calendar conflict checking.",
            tech: "n8n • Docker • Crawl4AI • LLM API • SMTP • Calendar Sync",
            highlights: [
              "Automated job discovery and profile scoring on a local Docker stack",
              "Human-in-the-loop approval step before dispatching any application",
              "Note: Source code and screenshots live in a separate private project",
            ],
            cover: "assets/media/job_pipeline_cover.jpg",
            pdf: null,
            videos: [],
            images: [{ src: "assets/media/job_pipeline_cover.jpg", alt: "Automated Job Application & CV Pipeline Workflow" }],
          },
          {
            id: "shaghil-mokhak",
            span: "bento-card--half",
            tag: "Full-Stack Web • External Repo",
            title: "Shaghil Mokhak — Trivia & Charades Web App",
            shortDesc:
              "Interactive Flask web application for team trivia and charades featuring an admin dashboard and media management.",
            longDesc:
              "Full-stack web application built with Flask and SQLAlchemy (source code lives outside this website repository). Supports categorized team trivia, media questions, an admin CMS, and database export/import.",
            tech: "Python • Flask • SQLAlchemy • JavaScript",
            highlights: [
              "Flask + SQLAlchemy backend with admin CMS and database backup/import",
              "Supports text, image, audio, and video questions",
              "Note: Source code and screenshots live in a separate project",
            ],
            cover: "assets/media/shaghil_mokhak_cover.jpg",
            pdf: null,
            videos: [],
            images: [{ src: "assets/media/shaghil_mokhak_cover.jpg", alt: "Shaghil Mokhak Trivia & Charades Web App" }],
          },
        ],
      },
      skills: {
        eyebrow: "Capabilities",
        title: "Skills & Technologies",
        lead: "Grouped by domain — no percentage bars.",
        groups: [
          { title: "Programming", items: ["Python", "Julia", "Java", "JavaScript", "Bash / Zsh"] },
          { title: "AI & Medical Imaging", items: ["PyTorch", "DICOM", "CT / MRI Segmentation", "Text Annotation", "Predictive Risk Models"] },
          { title: "Health-IT & Data", items: ["HL7", "HIS / KIS Interfaces", "SQL / H2", "Relational & EAV Modeling", "Data Privacy Basics"] },
          { title: "Automation & Web", items: ["n8n", "Docker", "Flask", "JavaFX", "REST APIs"] },
          { title: "Engineering & Tools", items: ["Git", "Maven", "Jupyter", "Unit Testing", "Technical Documentation"] },
          { title: "Languages", items: ["German (Fluent)", "English (Fluent)", "Arabic (Native)"] },
        ],
      },
      contact: {
        eyebrow: "Contact",
        title: "Let’s talk.",
        sub: "Open to opportunities in Medical Informatics, AI engineering, medical imaging, and software development.",
        emailBtn: "Send an email",
        copyBtn: "Copy waheedshurbaji@icloud.com",
        copied: "Email address copied",
        location: "Lübeck, Schleswig-Holstein, Germany",
      },
    },
  };

  let currentLang = localStorage.getItem("lang") === "en" ? "en" : "de";
  let revealObserver = null;
  let videoObserver = null;
  let featuredTrigger = null;
  let activeFeaturedIdx = 0;
  let refreshRaf = null;
  let lastFocusedEl = null;

  const prefersReducedMotion = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ========================================================================
     RENDERING
     ======================================================================== */
  function getByPath(obj, path) {
    return path.split(".").reduce((acc, part) => (acc ? acc[part] : ""), obj);
  }

  function renderAll(isLangSwitch = false) {
    const t = CONTENT[currentLang];
    document.documentElement.lang = currentLang;

    // Update static data-i18n elements
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const value = getByPath(t, el.getAttribute("data-i18n"));
      if (typeof value === "string") el.textContent = value;
    });

    // Update language buttons
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === currentLang));
    });

    renderAboutWords(t.about.statement);
    renderFeaturedSteps(t.featured.steps);
    renderExperience(t.experience.items);
    renderProjects(t.projects);
    renderSkills(t.skills.groups);

    setupRevealObserver(isLangSwitch);
    setupLazyVideos();
    setupPinnedFeatured(true);
    updateAboutWordReveal();
  }

  function renderAboutWords(statement) {
    const container = document.getElementById("aboutStatement");
    if (!container) return;
    const words = statement.split(/\s+/);
    const reduced = prefersReducedMotion();
    container.innerHTML = words
      .map((w) => `<span class="about-word${reduced ? " is-lit" : ""}">${escapeHtml(w)}</span>`)
      .join(" ");
  }

  function renderFeaturedSteps(steps) {
    const container = document.getElementById("featuredSteps");
    if (!container) return;
    const total = String(steps.length).padStart(2, "0");
    container.innerHTML = steps
      .map((step, idx) => {
        const mobileMedia =
          step.mediaType === "video"
            ? `<div class="featured-step-media-mobile">
                 <video class="lazy-video" autoplay loop muted playsinline preload="none" poster="${step.poster}" data-src="${step.src}" aria-label="${escapeHtml(step.alt)}"></video>
               </div>`
            : `<div class="featured-step-media-mobile">
                 <img src="${step.src}" alt="${escapeHtml(step.alt)}" loading="lazy">
               </div>`;

        return `
          <article class="featured-step${idx === 0 ? " is-active" : ""}" data-step="${idx}">
            ${mobileMedia}
            <div class="featured-step-body">
              <span class="featured-step-num">${step.num} / ${total}</span>
              <h3>${escapeHtml(step.title)}</h3>
              <p>${escapeHtml(step.text)}</p>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderExperience(items) {
    const list = document.getElementById("experienceList");
    if (!list) return;
    list.innerHTML = items
      .map(
        (item, idx) => `
        <li class="timeline-item reveal stagger-${(idx % 3) + 1}">
          <div class="timeline-header">
            <h3 class="timeline-role">${escapeHtml(item.role)}</h3>
            <span class="timeline-period">${escapeHtml(item.period)}</span>
          </div>
          <div class="timeline-org">${escapeHtml(item.org)}</div>
          <ul class="timeline-bullets">
            ${item.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
          </ul>
        </li>
      `
      )
      .join("");
  }

  function renderProjects(projectsData) {
    const grid = document.getElementById("projectsGrid");
    if (!grid) return;
    grid.innerHTML = projectsData.items
      .map((proj, idx) => {
        const mediaHtml = proj.cover
          ? `<div class="bento-media">
               <img src="${proj.cover}" alt="${escapeHtml(proj.title)}" loading="lazy">
             </div>`
          : `<div class="bento-media">
               <div class="placeholder-box">
                 <span class="placeholder-tag">${escapeHtml(projectsData.placeholderTag)}</span>
                 <span class="placeholder-caption">${escapeHtml(proj.placeholder || "")}</span>
               </div>
             </div>`;

        return `
          <button type="button" class="bento-card ${proj.span} reveal stagger-${(idx % 3) + 1}" data-project-id="${proj.id}">
            <div>
              ${mediaHtml}
              <span class="bento-tag">${escapeHtml(proj.tag)}</span>
              <h3 class="bento-title">${escapeHtml(proj.title)}</h3>
              <p class="bento-desc">${escapeHtml(proj.shortDesc)}</p>
            </div>
            <div class="bento-foot">
              <span>${escapeHtml(projectsData.openLabel)}</span>
              <span class="bento-arrow" aria-hidden="true">&#8594;</span>
            </div>
          </button>
        `;
      })
      .join("");

    grid.querySelectorAll("[data-project-id]").forEach((btn) => {
      btn.addEventListener("click", () => openProjectModal(btn.dataset.projectId));
    });
  }

  function renderSkills(groups) {
    const grid = document.getElementById("skillsGrid");
    if (!grid) return;
    grid.innerHTML = groups
      .map(
        (group, idx) => `
        <div class="skill-group reveal stagger-${(idx % 3) + 1}">
          <h3>${escapeHtml(group.title)}</h3>
          <ul class="skill-list">
            ${group.items.map((item) => `<li class="skill-pill">${escapeHtml(item)}</li>`).join("")}
          </ul>
        </div>
      `
      )
      .join("");
  }

  /* ========================================================================
     MODALS
     ======================================================================== */
  function openProjectModal(projectId) {
    const t = CONTENT[currentLang].projects;
    const proj = t.items.find((p) => p.id === projectId);
    if (!proj) return;

    lastFocusedEl = document.activeElement;
    const modal = document.getElementById("projectModal");
    const body = document.getElementById("modalBody");

    const pdfHtml = proj.pdf
      ? `<a class="btn btn--coral modal-pdf-link" href="${encodeURI(proj.pdf)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t.pdfLabel)} &#8599;</a>`
      : "";

    const extLinksHtml = (proj.links || [])
      .map(
        (lnk) =>
          `<a class="btn ${lnk.primary ? "btn--coral" : "btn--outline-light"} modal-pdf-link" href="${escapeHtml(lnk.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(lnk.label)} &#8599;</a>`
      )
      .join("");

    const actionLinksHtml =
      pdfHtml || extLinksHtml
        ? `<div class="modal-links-row">${pdfHtml}${extLinksHtml}</div>`
        : "";

    const videosHtml = (proj.videos || [])
      .map(
        (v) => `
        <div class="modal-media-item">
          <video autoplay loop muted playsinline poster="${v.poster}" aria-label="${escapeHtml(v.label)}">
            <source src="${v.src}" type="video/mp4">
          </video>
        </div>
      `
      )
      .join("");

    const imagesHtml = (proj.images || [])
      .map(
        (img) => `
        <figure class="modal-media-item${img.wide ? " modal-media-item--wide" : ""}">
          <img src="${img.src}" alt="${escapeHtml(img.alt)}" loading="lazy">
          ${img.alt ? `<figcaption class="modal-media-caption">${escapeHtml(img.alt)}</figcaption>` : ""}
        </figure>
      `
      )
      .join("");

    const hasMedia = Boolean(actionLinksHtml || videosHtml || imagesHtml);

    body.innerHTML = `
      <div class="modal-tech">${escapeHtml(proj.tech)}</div>
      <h3 class="modal-title" id="modalTitle">${escapeHtml(proj.title)}</h3>
      <p class="modal-desc">${escapeHtml(proj.longDesc)}</p>

      <div class="modal-highlights">
        <h4>${escapeHtml(t.highlightsTitle)}</h4>
        <ul>
          ${proj.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
        </ul>
      </div>

      ${
        hasMedia
          ? `<div class="modal-media-stack">
               ${actionLinksHtml}
               ${videosHtml ? `<div class="modal-media-grid">${videosHtml}</div>` : ""}
               ${imagesHtml ? `<div class="modal-media-grid">${imagesHtml}</div>` : ""}
             </div>`
          : ""
      }
    `;

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (!prefersReducedMotion()) {
      modal.querySelectorAll("video").forEach((v) => {
        v.muted = true;
        v.loop = true;
        const p = v.play();
        if (p && typeof p.catch === "function") p.catch(() => {});
      });
    }
    document.getElementById("modalClose").focus();
  }

  function closeProjectModal() {
    const modal = document.getElementById("projectModal");
    if (!modal.classList.contains("is-open")) return;
    modal.querySelectorAll("video").forEach((v) => v.pause());
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  /* ========================================================================
     INTERSECTION OBSERVER — REVEALS & LAZY VIDEOS
     ======================================================================== */
  function setupRevealObserver(immediate = false) {
    if (revealObserver) revealObserver.disconnect();
    const els = document.querySelectorAll(".reveal");

    if (immediate || prefersReducedMotion() || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const vh = window.innerHeight || 800;
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -20px 0px" }
    );

    els.forEach((el) => {
      if (el.getBoundingClientRect().top < vh * 0.95) {
        el.classList.add("is-visible");
      } else {
        revealObserver.observe(el);
      }
    });
  }

  function tryAutoplayVideo(video) {
    if (!video || prefersReducedMotion()) return;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    const playNow = () => {
      const p = video.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    };
    if (video.readyState >= 2) {
      playNow();
    } else {
      video.addEventListener("canplay", playNow, { once: true });
      playNow();
    }
  }

  function loadVideoSource(video) {
    if (!video || video.dataset.loaded === "true") return;
    const src = video.dataset.src;
    if (!src) return;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.addEventListener("loadedmetadata", scheduleFeaturedRefresh, { once: true });
    const source = document.createElement("source");
    source.src = src;
    source.type = "video/mp4";
    video.appendChild(source);
    video.dataset.loaded = "true";
    video.load();
  }

  function setupLazyVideos() {
    if (videoObserver) videoObserver.disconnect();
    const videos = document.querySelectorAll("video.lazy-video");
    if (!("IntersectionObserver" in window)) {
      videos.forEach((v) => {
        loadVideoSource(v);
        tryAutoplayVideo(v);
      });
      return;
    }
    videoObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;
          const inPinnedStage = Boolean(video.closest(".featured-stage"));
          if (entry.isIntersecting) {
            loadVideoSource(video);
            if (!inPinnedStage) {
              tryAutoplayVideo(video);
            } else {
              const slide = video.closest(".featured-slide");
              if (slide && slide.classList.contains("is-active")) {
                tryAutoplayVideo(video);
              }
            }
          } else if (!inPinnedStage && video.dataset.loaded === "true") {
            video.pause();
          }
        });
      },
      { rootMargin: "500px 0px" }
    );
    videos.forEach((v) => videoObserver.observe(v));
  }

  /* ========================================================================
     SCROLL-DRIVEN EFFECTS (Hero visual + Word-by-word About)
     ======================================================================== */
  let scrollTicking = false;

  function updateHeroOnScroll() {
    const heroVisual = document.getElementById("heroVisual");
    if (!heroVisual || prefersReducedMotion()) return;
    const y = window.scrollY;
    const progress = Math.min(1, Math.max(0, y / 520));
    const scale = 1 - progress * 0.08;
    const opacity = 1 - progress * 0.55;
    heroVisual.style.transform = `scale(${scale.toFixed(3)})`;
    heroVisual.style.opacity = opacity.toFixed(3);
  }

  function updateAboutWordReveal() {
    const section = document.getElementById("about");
    if (!section) return;
    const words = section.querySelectorAll(".about-word");
    if (!words.length) return;

    if (prefersReducedMotion()) {
      words.forEach((w) => w.classList.add("is-lit"));
      return;
    }

    const rect = section.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    const start = vh * 0.85;
    const end = vh * 0.2;
    const progress = Math.min(1, Math.max(0, (start - rect.top) / (start - end + rect.height * 0.35)));
    const litCount = Math.ceil(progress * words.length);

    words.forEach((w, idx) => {
      w.classList.toggle("is-lit", idx < litCount);
    });
  }

  function onScroll() {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
      updateHeroOnScroll();
      updateAboutWordReveal();
      scrollTicking = false;
    });
  }

  /* ========================================================================
     GSAP SCROLLTRIGGER — PINNED FEATURED STAGE (>=900×700, fits, no reduced motion)
     ======================================================================== */
  function getNavHeight() {
    const header = document.querySelector(".site-header");
    return header ? header.offsetHeight : 56;
  }

  function setActiveFeaturedSlide(index) {
    const slides = document.querySelectorAll(".featured-slide");
    const steps = document.querySelectorAll(".featured-step");
    const dots = document.querySelectorAll(".featured-dot");

    slides.forEach((slide, i) => {
      const active = i === index;
      slide.classList.toggle("is-active", active);
      const video = slide.querySelector("video");
      if (video) {
        if (active) {
          loadVideoSource(video);
          tryAutoplayVideo(video);
        } else {
          video.pause();
        }
      }
    });

    steps.forEach((step, i) => {
      step.classList.toggle("is-active", i === index);
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle("is-active", i === index);
    });
  }

  function destroyFeaturedTrigger() {
    if (featuredTrigger) {
      featuredTrigger.kill(true);
      featuredTrigger = null;
    }
    const pinStage = document.getElementById("featuredPinStage");
    if (pinStage && typeof window.gsap !== "undefined") {
      window.gsap.set(pinStage, { clearProps: "all" });
    }
  }

  function canPinFeatured(section, stageEl, rightCol) {
    if (prefersReducedMotion()) return false;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    if (vw < 900 || vh < 700) return false;

    const hadClass = section.classList.contains("is-pinned");
    if (!hadClass) section.classList.add("is-pinned");
    const available = vh - getNavHeight();
    const contentHeight = Math.max(stageEl.offsetHeight, rightCol.offsetHeight);
    const fits = contentHeight > 0 && contentHeight <= available - 16;
    if (!fits && !hadClass) {
      section.classList.remove("is-pinned");
    }
    return fits;
  }

  function setupPinnedFeatured(forceRebuild = false) {
    const section = document.getElementById("featured");
    const pinStage = document.getElementById("featuredPinStage");
    const stageEl = document.getElementById("featuredStage");
    const rightCol = document.getElementById("featuredRightCol");
    if (!section || !pinStage || !stageEl || !rightCol) return;

    if (typeof window.gsap === "undefined" || typeof window.ScrollTrigger === "undefined") {
      destroyFeaturedTrigger();
      section.classList.remove("is-pinned");
      return;
    }

    window.gsap.registerPlugin(window.ScrollTrigger);

    const eligible = canPinFeatured(section, stageEl, rightCol);

    if (!forceRebuild && eligible && featuredTrigger) {
      window.ScrollTrigger.refresh();
      const idx = Math.min(2, Math.max(0, Math.floor(featuredTrigger.progress * 2.9999)));
      if (idx !== activeFeaturedIdx) {
        activeFeaturedIdx = idx;
        setActiveFeaturedSlide(idx);
      }
      return;
    }

    if (!forceRebuild && !eligible && !featuredTrigger) {
      section.classList.remove("is-pinned");
      window.ScrollTrigger.refresh();
      return;
    }

    destroyFeaturedTrigger();

    if (!eligible) {
      section.classList.remove("is-pinned");
      window.ScrollTrigger.refresh();
      return;
    }

    section.classList.add("is-pinned");
    activeFeaturedIdx = 0;
    setActiveFeaturedSlide(0);

    featuredTrigger = window.ScrollTrigger.create({
      trigger: pinStage,
      start: () => "top " + getNavHeight() + "px",
      end: () => "+=" + Math.round(Math.max(1100, window.innerHeight * 1.75)),
      pin: pinStage,
      pinSpacing: true,
      scrub: true,
      invalidateOnRefresh: true,
      onUpdate(self) {
        const idx = Math.min(2, Math.max(0, Math.floor(self.progress * 2.9999)));
        if (idx !== activeFeaturedIdx) {
          activeFeaturedIdx = idx;
          setActiveFeaturedSlide(idx);
        }
      },
    });

    window.ScrollTrigger.refresh();
    if (featuredTrigger) {
      const idx = Math.min(2, Math.max(0, Math.floor(featuredTrigger.progress * 2.9999)));
      activeFeaturedIdx = idx;
      setActiveFeaturedSlide(idx);
    }
  }

  function scheduleFeaturedRefresh() {
    if (refreshRaf) cancelAnimationFrame(refreshRaf);
    refreshRaf = requestAnimationFrame(() => {
      refreshRaf = null;
      setupPinnedFeatured(false);
    });
  }

  /* ========================================================================
     UTILITIES & EVENT BINDINGS
     ======================================================================== */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(msg) {
    const toast = document.getElementById("toast");
    toast.textContent = msg;
    toast.classList.add("is-visible");
    clearTimeout(window._toastTimeout);
    window._toastTimeout = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2400);
  }

  function initEvents() {
    // Language switcher
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const lang = btn.dataset.lang;
        if (lang && lang !== currentLang) {
          currentLang = lang;
          localStorage.setItem("lang", lang);
          renderAll(true);
        }
      });
    });

    // Mobile full-screen menu
    const menuToggle = document.getElementById("menuToggle");
    const mobileMenu = document.getElementById("mobileMenu");
    function setMenuOpen(open) {
      mobileMenu.classList.toggle("is-open", open);
      mobileMenu.setAttribute("aria-hidden", String(!open));
      menuToggle.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    }
    menuToggle.addEventListener("click", () => {
      setMenuOpen(!mobileMenu.classList.contains("is-open"));
    });
    mobileMenu.querySelectorAll("[data-mobile-link]").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    // Featured CTA opens Tumor Segmentation project modal
    document.getElementById("openFeaturedBtn").addEventListener("click", () => {
      openProjectModal("tumor");
    });

    // Copy email button
    document.getElementById("copyEmailBtn").addEventListener("click", () => {
      navigator.clipboard.writeText("waheedshurbaji@icloud.com").then(() => {
        showToast(CONTENT[currentLang].contact.copied);
      });
    });

    // Modal close handlers
    document.getElementById("modalClose").addEventListener("click", closeProjectModal);
    document.getElementById("projectModal").addEventListener("click", (e) => {
      if (e.target.id === "projectModal") closeProjectModal();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeProjectModal();
        setMenuOpen(false);
      }
    });

    // Smooth anchor scrolling (kept out of CSS `html` so ScrollTrigger.refresh() measures synchronously)
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", (e) => {
        const href = anchor.getAttribute("href");
        if (!href || href === "#") return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        setMenuOpen(false);
        target.scrollIntoView({
          behavior: prefersReducedMotion() ? "auto" : "smooth",
          block: "start",
        });
        history.pushState(null, "", href);
      });
    });

    window.addEventListener("scroll", onScroll, { passive: true });

    let resizeTimer;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        scheduleFeaturedRefresh();
      }, 120);
    });

    window.addEventListener("load", scheduleFeaturedRefresh);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(scheduleFeaturedRefresh);
    }

    document.querySelectorAll("#featured img").forEach((img) => {
      if (!img.complete) {
        img.addEventListener("load", scheduleFeaturedRefresh, { once: true });
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initEvents();
    renderAll();
  });
})();
