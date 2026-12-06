/**
 * ============================================================================
 * PORTFOLIO CONFIGURATION & BILINGUAL CONTENT — HANIN HARBAOUI
 * ============================================================================
 * Electrical & Automation Engineering Student (EPS) & Master Research (ENISo).
 * Supports instant English (en) / French (fr) switching.
 */

window.PORTFOLIO_DATA = {
  profile: {
    initials: "HH",
    fullName: "Hanin Harbaoui",
    photoUrl: "assets/hanin-portrait-dark.jpg",
    email: "haninharbaoui34@gmail.com",
    phone: "+216 92 978 717",
    location: {
      en: "Sousse, Tunisia 4054",
      fr: "Sousse, Tunisie 4054"
    },
    availability: {
      en: "ELECTRICAL & AUTOMATION ENGINEER · EPS · SOUSSE, TN",
      fr: "INGÉNIEURE GÉNIE ÉLECTRIQUE & AUTOMATIQUE · EPS · SOUSSE"
    },
    social: {
      linkedin: "https://www.linkedin.com/in/hanin-harbaoui",
      github: "https://github.com/hanin-harbaoui"
    }
  },

  ui: {
    en: {
      nav: {
        about: "Overview",
        sandbox: "Live Lab",
        experience: "Experience",
        projects: "Projects",
        skills: "Tech Stack",
        contact: "Contact"
      },
      hero: {
        eyebrow: "ELECTRICAL & AUTOMATION ENGINEERING · EPS",
        headlinePrefix: "Hanin Harbaoui —",
        headlineAccent: "Automation, PCB & IoT Systems",
        subtitle:
          "Electrical & Automation Engineering student passionate about industrial automation, PCB design, and embedded electronics. Rigorous and analytical, applying expertise across LEONI Wiring Systems, NextLevel Tech, MATLAB/Simulink, LabVIEW, ESP32, and MQTT.",
        ctaPrimary: "Explore Projects",
        ctaSecondary: "Launch Live Lab",
        ctaContact: "Get in Touch",
        metrics: [
          { value: "5", label: "Industrial Internships", detail: "LEONI · NextLevel · MSI · STEG · Citroën" },
          { value: "5", label: "MathWorks Certs", detail: "MATLAB · Simulink · Simscape · Stateflow" },
          { value: "5", label: "Spoken Languages", detail: "AR · EN (C1) · FR (C1) · IT · DE" }
        ],
        scopeTitle: "SIGNAL & CONTROL MONITOR",
        scopeModes: {
          pid: "PID Step Response",
          ac3: "3-Phase AC Grid",
          mqtt: "MQTT Pulse Bus"
        }
      },
      sandbox: {
        tag: "INTERACTIVE ARCHITECTURE",
        title: "Real-Time Automation & Cloud Telemetry Lab",
        subtitle:
          "Click any stage in the signal pipeline or adjust the setpoint below to simulate how field sensors, ESP32/LabVIEW processing, RS485/MQTT communication, and cloud dashboards synchronize in real time.",
        setpointLabel: "Target Setpoint (RPM / °C)",
        noiseLabel: "Grid Noise Level",
        injectFault: "Inject Load Disturbance",
        resetLoop: "Stabilize Loop",
        packetTitle: "LIVE MQTT → FIREBASE PAYLOAD",
        stages: [
          {
            id: "field",
            badge: "STAGE 01 · FIELD",
            title: "Sensors & Pneumatic Actuators",
            tech: "24V Capacitive / Relays / Opto",
            description:
              "Industrial 24 V capacitive sensors, optocoupler-isolated relays, and pneumatic solenoid valves wired with GRAFCET safety interlocks."
          },
          {
            id: "daq",
            badge: "STAGE 02 · EMBEDDED & SIM",
            title: "ESP32, LabVIEW & MATLAB",
            tech: "ESP32 / Simulink / LabVIEW",
            description:
              "Custom Altium Designer PCB interfacing analog/digital I/Os with ESP32 firmware (PlatformIO/C++) and MATLAB/Simulink/Stateflow control validation."
          },
          {
            id: "mqtt",
            badge: "STAGE 03 · TRANSPORT",
            title: "RS485/Modbus & MQTT Bus",
            tech: "RS485 / MQTT / Wi-Fi / BLE",
            description:
              "Industrial RS485/Modbus field bus bridged over Wi-Fi and MQTT publish/subscribe topics (QoS 1) for deterministic low-latency telemetry."
          },
          {
            id: "firebase",
            badge: "STAGE 04 · SUPERVISION",
            title: "Node-RED & Cloud Sync",
            tech: "Node-RED / Firebase / Web",
            description:
              "Live telemetry dashboards, historical logging, threshold alerting, and remote supervision across browser and industrial HMI."
          }
        ]
      },
      experience: {
        tag: "INDUSTRIAL TRACK RECORD",
        title: "Engineering Experience",
        subtitle:
          "Five progressive industrial internships spanning safety-machine automation, Altium PCB & ESP32 firmware design, power generation, and electrical maintenance."
      },
      projects: {
        tag: "ACADEMIC & INDUSTRIAL SYSTEMS",
        title: "Featured Engineering Projects",
        subtitle:
          "Hands-on hardware, PCB, automation, and NF C 15-100 electrical engineering builds.",
        filters: {
          all: "All Systems",
          automation: "Automation & Sensors",
          iot: "ESP32 & MQTT IoT",
          electrical: "PCB & Electrical Power"
        },
        viewCase: "Inspect Architecture",
        modalClose: "Close",
        modalProblem: "Engineering Objective",
        modalSolution: "Architecture & Implementation",
        modalImpact: "Technical Highlights",
        modalStack: "Tools & Technologies"
      },
      skills: {
        tag: "TECHNICAL MATRIX",
        title: "Engineering Stack, Languages & Soft Skills",
        subtitle:
          "Full-stack electrical and automation skill set spanning embedded firmware, Altium/KiCad PCB layout, PLC/GRAFCET, and MathWorks simulation."
      },
      education: {
        tag: "ACADEMIC & CERTIFICATIONS",
        title: "Education & MathWorks Certifications"
      },
      certificationsTitle: "Certifications (04/2026)",
      languagesTitle: "Languages",
      softSkillsTitle: "Soft Skills",
      contact: {
        tag: "INITIATE CONNECTION",
        title: "Let's Build Reliable Systems Together",
        subtitle:
          "Seeking engineering internships, PFE / research collaborations, or automation & embedded electronics projects. Reach out directly.",
        copyEmail: "Copy Email",
        copied: "Email copied to clipboard!",
        formName: "Your Name",
        formEmail: "Email Address",
        formSubject: "Internship, Research, or Project Topic",
        formMessage: "Tell me about your team, system, or opportunity...",
        formSubmit: "Transmit Message",
        formSuccess: "Draft prepared! Opening your mail client with your message details.",
        printCv: "Print / Save PDF Summary"
      },
      footer: {
        note: "Hanin Harbaoui · Electrical & Automation Engineering Portfolio · Sousse, Tunisia"
      }
    },

    fr: {
      nav: {
        about: "Aperçu",
        sandbox: "Labo Live",
        experience: "Expériences",
        projects: "Projets",
        skills: "Compétences",
        contact: "Contact"
      },
      hero: {
        eyebrow: "INGÉNIEURE EN GÉNIE ÉLECTRIQUE & AUTOMATIQUE — EPS",
        headlinePrefix: "Hanin Harbaoui —",
        headlineAccent: "Automatisation, PCB & IoT",
        subtitle:
          "Étudiante en cycle ingénieur en Génie Électrique & Automatique, passionnée par l'automatisation et l'électronique. Rigoureuse et analytique, mettant en pratique ses compétences entre LEONI Wiring Systems, NextLevel Tech, MATLAB/Simulink, LabVIEW, ESP32 et MQTT.",
        ctaPrimary: "Voir les Projets",
        ctaSecondary: "Ouvrir le Labo Live",
        ctaContact: "Me Contacter",
        metrics: [
          { value: "5", label: "Stages Industriels", detail: "LEONI · NextLevel · MSI · Radès · Citroën" },
          { value: "5", label: "Certifications MathWorks", detail: "MATLAB · Simulink · Simscape · Stateflow" },
          { value: "5", label: "Langues Parlées", detail: "AR · EN (C1) · FR (C1) · IT · DE" }
        ],
        scopeTitle: "MONITEUR DE SIGNAL & COMMANDE",
        scopeModes: {
          pid: "Réponse PID",
          ac3: "Réseau Triphasé",
          mqtt: "Bus Impulsions MQTT"
        }
      },
      sandbox: {
        tag: "ARCHITECTURE INTERACTIVE",
        title: "Laboratoire Temps Réel : Automatique & Télémétrie IoT",
        subtitle:
          "Cliquez sur une étape de la chaîne ou ajustez la consigne ci-dessous pour simuler la synchronisation entre capteurs, ESP32/LabVIEW, bus RS485/MQTT et supervision cloud.",
        setpointLabel: "Consigne Cible (RPM / °C)",
        noiseLabel: "Niveau de Bruit Réseau",
        injectFault: "Injecter Perturbation",
        resetLoop: "Stabiliser la Boucle",
        packetTitle: "FLUX LIVE MQTT → FIREBASE",
        stages: [
          {
            id: "field",
            badge: "ÉTAPE 01 · TERRAIN",
            title: "Capteurs & Actionneurs Pneumatiques",
            tech: "Capacitif 24V / Relais / Opto",
            description:
              "Capteurs capacitifs industriels 24 V, relais isolés par optocoupleurs et électrovannes pneumatiques commandés selon une logique GRAFCET sécurisée."
          },
          {
            id: "daq",
            badge: "ÉTAPE 02 · EMBARQUÉ & SIM",
            title: "ESP32, LabVIEW & MATLAB",
            tech: "ESP32 / Simulink / LabVIEW",
            description:
              "Cartes PCB conçues sous Altium Designer interfaçant E/S analogiques/numériques avec firmware ESP32 (PlatformIO/C++) et validation MATLAB/Simulink/Stateflow."
          },
          {
            id: "mqtt",
            badge: "ÉTAPE 03 · TRANSPORT",
            title: "Bus RS485/Modbus & MQTT",
            tech: "RS485 / MQTT / Wi-Fi / BLE",
            description:
              "Communication industrielle RS485/Modbus relayée en Wi-Fi via protocole MQTT (QoS 1) pour une télémétrie fiable et structurée."
          },
          {
            id: "firebase",
            badge: "ÉTAPE 04 · SUPERVISION",
            title: "Node-RED & Supervision Cloud",
            tech: "Node-RED / Firebase / Web",
            description:
              "Tableaux de bord temps réel, historisation des mesures, alertes de seuil et supervision distante depuis navigateur web."
          }
        ]
      },
      experience: {
        tag: "PARCOURS INDUSTRIEL",
        title: "Expériences Professionnelles",
        subtitle:
          "Cinq stages industriels progressifs couvrant l'automatisation machine, la conception PCB Altium & ESP32, la production d'énergie et la maintenance électrique."
      },
      projects: {
        tag: "RÉALISATIONS TECHNIQUES",
        title: "Projets Académiques & Industriels",
        subtitle:
          "Projets concrets en électronique embarquée, conception PCB, automatisation et dimensionnement électrique NF C 15-100.",
        filters: {
          all: "Tous les Projets",
          automation: "Automatisme & Capteurs",
          iot: "IoT ESP32 & MQTT",
          electrical: "PCB & Électricité BT"
        },
        viewCase: "Inspecter l'Architecture",
        modalClose: "Fermer",
        modalProblem: "Objectif Technique",
        modalSolution: "Architecture & Implémentation",
        modalImpact: "Points Clés & Réalisations",
        modalStack: "Outils & Technologies"
      },
      skills: {
        tag: "MATRICE DE COMPÉTENCES",
        title: "Compétences Techniques, Langues & Soft Skills",
        subtitle:
          "Maîtrise transversale du matériel au logiciel : firmware embarqué, routage PCB (Altium/KiCad), automatisme (TIA Portal/GRAFCET) et simulation MathWorks."
      },
      education: {
        tag: "FORMATION & CERTIFICATIONS",
        title: "Formation Académique & Certifications"
      },
      certificationsTitle: "Certifications MathWorks (04/2026)",
      languagesTitle: "Langues",
      softSkillsTitle: "Soft Skills",
      contact: {
        tag: "INITIALISER LE CONTACT",
        title: "Construisons des Systèmes Fiables Ensemble",
        subtitle:
          "À la recherche de stages d'ingénierie, projets de recherche ou opportunités en automatisme, électronique embarquée et conception PCB.",
        copyEmail: "Copier l'Email",
        copied: "Adresse email copiée !",
        formName: "Votre Nom",
        formEmail: "Adresse Email",
        formSubject: "Sujet (Stage, Recherche ou Projet)",
        formMessage: "Décrivez votre équipe, besoin technique ou opportunité...",
        formSubmit: "Transmettre le Message",
        formSuccess: "Message préparé ! Ouverture de votre client mail avec les détails.",
        printCv: "Imprimer / Sauvegarder PDF"
      },
      footer: {
        note: "Hanin Harbaoui · Portfolio Génie Électrique & Automatique · Sousse, Tunisie"
      }
    }
  },

  experiences: [
    {
      period: { en: "06/2026 — 07/2026", fr: "06/2026 — 07/2026" },
      role: {
        en: "2nd Year Engineering Intern — Industrial Automation",
        fr: "Stage 2ème année ingénieur — Automatisation Industrielle"
      },
      company: {
        en: "LEONI Wiring Systems",
        fr: "LEONI Wiring Systems"
      },
      location: { en: "Sousse, Tunisia", fr: "Sousse, Tunisie" },
      highlights: {
        en: [
          "Automated a safety gate system for an industrial wire-twisting machine.",
          "Programmed Arduino Uno controller integrating 24 V capacitive sensors and pneumatic solenoid valves.",
          "Designed GRAFCET control logic and complete wiring schematics using relays and optocouplers."
        ],
        fr: [
          "Automatisation d'une porte de sécurité pour une machine de torsadage.",
          "Programmation Arduino Uno, intégration de capteurs capacitifs 24 V et commande d'électrovannes pneumatiques.",
          "Conception du GRAFCET et du schéma de câblage avec relais et optocoupleurs."
        ]
      },
      tags: ["GRAFCET", "Arduino Uno", "Capteurs 24 V", "Pneumatique", "Optocoupleurs", "Relais"]
    },
    {
      period: { en: "06/2025 — 08/2025", fr: "06/2025 — 08/2025" },
      role: {
        en: "1st Year Engineering Intern — PCB & Embedded IoT",
        fr: "Stage 1ère année ingénieur — PCB & IoT Embarqué"
      },
      company: {
        en: "NextLevel Tech",
        fr: "NextLevel Tech"
      },
      location: { en: "Tunis, Tunisia", fr: "Tunis, Tunisie" },
      highlights: {
        en: [
          "Designed schematic and PCB layout using Altium Designer.",
          "Integrated analog and digital I/Os, relay outputs, RS485 bus, and Wi-Fi connectivity.",
          "Developed ESP32 embedded firmware (Web interface & MQTT telemetry) and validated hardware prototype."
        ],
        fr: [
          "Conception schéma/PCB sous Altium Designer.",
          "Intégration E/S analogiques et numériques, relais, RS485 et Wi-Fi.",
          "Développement firmware ESP32 (Web & MQTT) et validation du prototype."
        ]
      },
      tags: ["Altium Designer", "ESP32", "MQTT", "RS485", "Wi-Fi", "Hardware Validation"]
    },
    {
      period: { en: "02/2024 — 06/2024", fr: "02/2024 — 06/2024" },
      role: {
        en: "Final Year Bachelor Internship (PFE)",
        fr: "Stage de fin d'études (PFE)"
      },
      company: {
        en: "MSI Consulting",
        fr: "MSI Consulting"
      },
      location: { en: "Tunis, Tunisia", fr: "Tunis, Tunisie" },
      highlights: {
        en: [
          "Applied industrial electrical engineering principles in real consulting and technical field workflows."
        ],
        fr: [
          "Application pratique des connaissances en génie électrique."
        ]
      },
      tags: ["Industrial Electricity", "Electrical Engineering"]
    },
    {
      period: { en: "01/2023 — 02/2023", fr: "01/2023 — 02/2023" },
      role: {
        en: "Advanced Technical Intern — Power Generation",
        fr: "Stage de perfectionnement — Production d'Énergie"
      },
      company: {
        en: "Centrale à Cycle Combiné, Radès",
        fr: "Centrale à Cycle Combiné, Radès"
      },
      location: { en: "Radès, Tunisia", fr: "Radès, Tunisie" },
      highlights: {
        en: [
          "Studied combined-cycle power generation systems, turbines, electrical protection, and plant distribution."
        ],
        fr: [
          "Étude des systèmes de production d'énergie à cycle combiné."
        ]
      },
      tags: ["Power Generation", "Combined Cycle", "Energy Systems"]
    },
    {
      period: { en: "01/2022 — 02/2022", fr: "01/2022 — 02/2022" },
      role: {
        en: "Introductory Engineering Intern",
        fr: "Stage d'initiation"
      },
      company: {
        en: "Citroën Tunisie",
        fr: "Citroën Tunisie"
      },
      location: { en: "Le Kef, Tunisia", fr: "Le Kef, Tunisie" },
      highlights: {
        en: [
          "Analyzed onboard automotive electrical systems, production lines, and preventive maintenance procedures."
        ],
        fr: [
          "Analyse des systèmes électriques embarqués, lignes de production et procédures de maintenance préventive."
        ]
      },
      tags: ["Embedded Electrical", "Preventive Maintenance", "Production Lines"]
    }
  ],

  projects: [
    {
      id: "esp32-modular-io",
      category: "iot",
      code: "PRJ-01 · PCB & IOT",
      title: {
        en: "Modular ESP32 I/O Controller Board",
        fr: "Carte I/O Modulaire ESP32"
      },
      summary: {
        en: "End-to-end PCB design and embedded firmware supporting Wi-Fi, MQTT telemetry, and industrial RS485 communication.",
        fr: "Conception PCB complète et développement firmware embarqué intégrant Wi-Fi, MQTT et bus industriel RS485."
      },
      problem: {
        en: "Industrial monitoring nodes require isolated I/Os, reliable RS485 fieldbus bridging, and wireless MQTT/Web connectivity on a compact board.",
        fr: "Les nœuds de supervision industrielle nécessitent des entrées/sorties fiables, un bus RS485 et une connectivité sans fil MQTT/Web sur une carte compacte."
      },
      solution: {
        en: "Designed full schematics and multi-layer PCB layout, then developed ESP32 firmware handling analog/digital I/O acquisition, RS485 communication, and MQTT publish/subscribe topics.",
        fr: "Conception complète du schéma et routage PCB, suivie du développement firmware ESP32 gérant l'acquisition E/S, la communication RS485 et les échanges Wi-Fi/MQTT."
      },
      impact: {
        en: [
          "Unified Wi-Fi, MQTT, and RS485 communication on one modular PCB",
          "Analog & digital I/O conditioning with relay switching support",
          "Validated hardware prototype and embedded web interface"
        ],
        fr: [
          "Unification Wi-Fi, MQTT et RS485 sur une carte PCB modulaire unique",
          "Conditionnement E/S analogiques/numériques et commande de relais",
          "Prototype matériel et interface web embarquée validés"
        ]
      },
      stack: ["ESP32", "Altium Designer", "MQTT", "RS485", "Wi-Fi", "C/C++"],
      accent: "cyan"
    },
    {
      id: "leoni-safety-gate",
      category: "automation",
      code: "PRJ-02 · AUTOMATION",
      title: {
        en: "Automated Safety Gate — Wire-Twisting Machine (LEONI)",
        fr: "Automatisation Porte de Sécurité — Machine de Torsadage (LEONI)"
      },
      summary: {
        en: "Industrial machine safety automation combining GRAFCET logic, 24 V capacitive sensors, optocouplers, and pneumatic actuators.",
        fr: "Automatisation industrielle combinant GRAFCET, capteurs capacitifs 24 V, optocoupleurs et électrovannes pneumatiques."
      },
      problem: {
        en: "Operator protection on a high-speed twisting machine required deterministic gate interlocking before pneumatic cycle actuation.",
        fr: "La sécurisation opérateur d'une machine de torsadage nécessitait un verrouillage déterministe de la porte avant actionnement pneumatique."
      },
      solution: {
        en: "Modeled the cycle via GRAFCET, designed the 24 V interface schematic with optocoupler isolation and relays, and programmed Arduino Uno control for capacitive sensors and pneumatic valves.",
        fr: "Modélisation du cycle par GRAFCET, conception du schéma de câblage 24 V avec relais et optocoupleurs, et programmation Arduino Uno pour capteurs capacitifs et électrovannes."
      },
      impact: {
        en: [
          "Galvanic isolation between 24 V industrial sensors and 5 V logic via optocouplers",
          "GRAFCET-verified safety interlock before pneumatic actuation",
          "Full electrical wiring documentation ready for shop-floor deployment"
        ],
        fr: [
          "Isolation galvanique entre capteurs 24 V et logique de commande via optocoupleurs",
          "Verrouillage sécurisé validé par GRAFCET avant pilotage pneumatique",
          "Dossier de câblage électrique complet prêt pour l'atelier"
        ]
      },
      stack: ["GRAFCET", "Arduino Uno", "24V Capacitive Sensors", "Pneumatics", "Optocouplers"],
      accent: "amber"
    },
    {
      id: "dc-electronic-load",
      category: "electrical",
      code: "PRJ-03 · POWER ELECTRONICS",
      title: {
        en: "Programmable DC Electronic Load",
        fr: "Charge Électronique DC"
      },
      summary: {
        en: "Electrical schematic engineering and PCB routing for a controlled DC electronic load testing bench.",
        fr: "Conception du schéma électrique et routage PCB complet pour une charge électronique DC de test."
      },
      problem: {
        en: "Testing DC power supplies and batteries requires controlled current sinking with thermal and trace-width safety on the PCB.",
        fr: "Le test d'alimentations DC et batteries exige une absorption de courant maîtrisée avec un routage PCB adapté à la puissance."
      },
      solution: {
        en: "Engineered the analog/power schematic and routed the PCB layout with proper high-current copper traces, feedback sensing, and component thermal spacing.",
        fr: "Élaboration du schéma électronique de puissance/commande et routage PCB intégrant pistes de fort courant, boucle de mesure et dissipation thermique."
      },
      impact: {
        en: [
          "Complete electrical schematic capture and DRC-verified PCB routing",
          "High-current copper layout optimization for reliable DC load testing"
        ],
        fr: [
          "Schéma électrique complet et routage PCB vérifié sans erreur DRC",
          "Optimisation des pistes de puissance pour tests d'alimentations DC"
        ]
      },
      stack: ["PCB Routing", "Schematic Design", "KiCad / Altium", "Power Electronics"],
      accent: "emerald"
    },
    {
      id: "pharma-electrical-nfc15100",
      category: "electrical",
      code: "PRJ-04 · NF C 15-100",
      title: {
        en: "Pharmaceutical Facility LV Electrical & Lighting Study",
        fr: "Installation Électrique Pharmaceutique (NF C 15-100)"
      },
      summary: {
        en: "Low-voltage electrical sizing, cable/breaker selection, and photometric lighting design compliant with NF C 15-100.",
        fr: "Dimensionnement basse tension (BT) et étude d'éclairage complète conforme à la norme NF C 15-100."
      },
      problem: {
        en: "Pharmaceutical production spaces require strict electrical protection coordination, voltage-drop compliance, and regulated lux illumination.",
        fr: "Les locaux pharmaceutiques imposent une sélectivité électrique stricte, la maîtrise des chutes de tension et des niveaux d'éclairement normalisés."
      },
      solution: {
        en: "Performed full LV load balance, cable cross-section and circuit-breaker sizing under NF C 15-100, paired with DIALux lighting simulations and AutoCAD Electrical plans.",
        fr: "Réalisation du bilan de puissance BT, dimensionnement des câbles et protections selon NF C 15-100, complété par l'étude d'éclairage sous DIALux et schémas AutoCAD Électrique."
      },
      impact: {
        en: [
          "100% compliant LV protection and voltage-drop calculation (NF C 15-100)",
          "Photometric illumination levels validated across cleanroom zones"
        ],
        fr: [
          "Calculs de protections et chutes de tension conformes à la norme NF C 15-100",
          "Niveaux d'éclairement photométriques validés pour zones pharmaceutiques"
        ]
      },
      stack: ["NF C 15-100", "AutoCAD Électrique", "DIALux", "LV Sizing"],
      accent: "cyan"
    },
    {
      id: "arduino-ultrasonic-sonar",
      category: "automation",
      code: "PRJ-05 · SENSORS",
      title: {
        en: "Arduino Ultrasonic Distance & Sonar System",
        fr: "Sonar Ultrasonique Arduino"
      },
      summary: {
        en: "Real-time ultrasonic distance measurement system built with HC-SR04 transducer and live LCD telemetry display.",
        fr: "Système de mesure de distance temps réel basé sur capteur ultrasonique HC-SR04 et affichage sur écran LCD."
      },
      problem: {
        en: "Accurate non-contact distance sensing requires clean echo pulse timing, noise filtering, and clear real-time visual feedback.",
        fr: "La mesure de distance sans contact exige une capture précise du temps d'écho, le filtrage des rebonds et un affichage clair."
      },
      solution: {
        en: "Interfaced the HC-SR04 ultrasonic sensor with Arduino in C/C++, computing time-of-flight distance and outputting real-time measurements to an LCD module.",
        fr: "Interfaçage du capteur HC-SR04 avec Arduino en C/C++, calcul du temps de vol et restitution en temps réel sur écran LCD."
      },
      impact: {
        en: [
          "Real-time non-contact ultrasonic range measurement",
          "Clean embedded C/C++ timing and LCD telemetry readout"
        ],
        fr: [
          "Mesure de distance sans contact en temps réel",
          "Acquisition temporelle précise en C/C++ et affichage LCD"
        ]
      },
      stack: ["Arduino", "HC-SR04", "LCD Display", "C/C++", "Embedded"],
      accent: "amber"
    }
  ],

  skills: [
    {
      category: {
        en: "Simulation & Industrial Automation",
        fr: "Simulation & Automatisme Industriel"
      },
      items: [
        { name: "MATLAB / Simulink / Simscape", level: 92 },
        { name: "LabVIEW", level: 88 },
        { name: "TIA Portal & Ladder / GRAFCET", level: 88 },
        { name: "AutoCAD Électrique & DIALux", level: 86 }
      ]
    },
    {
      category: {
        en: "PCB Design & Embedded Systems",
        fr: "Conception PCB & Systèmes Embarqués"
      },
      items: [
        { name: "Altium Designer / KiCad / Proteus", level: 90 },
        { name: "ESP32 / Arduino / PlatformIO", level: 92 },
        { name: "C / C++ / Python / VHDL", level: 88 },
        { name: "SnapEDA & Git", level: 85 }
      ]
    },
    {
      category: {
        en: "IoT Communication & Protocols",
        fr: "Communication IoT & Protocoles"
      },
      items: [
        { name: "MQTT & Wi-Fi / BLE", level: 90 },
        { name: "RS485 / Modbus", level: 88 },
        { name: "Node-RED & Firebase", level: 85 },
        { name: "Java & Web Telemetry", level: 80 }
      ]
    }
  ],

  languages: [
    { name: { en: "Arabic", fr: "Arabe" }, level: { en: "Native", fr: "Langue maternelle" }, pct: 100 },
    { name: { en: "English", fr: "Anglais" }, level: { en: "C1 — Advanced", fr: "C1" }, pct: 90 },
    { name: { en: "French", fr: "Français" }, level: { en: "C1 — Advanced", fr: "C1" }, pct: 90 },
    { name: { en: "Italian", fr: "Italien" }, level: { en: "A2 — Elementary", fr: "A2" }, pct: 45 },
    { name: { en: "German", fr: "Allemand" }, level: { en: "A1 — Beginner", fr: "A1" }, pct: 30 }
  ],

  softSkills: {
    en: [
      "Analytical Thinking",
      "Problem Solving",
      "Adaptability",
      "Teamwork",
      "Communication",
      "Leadership",
      "Initiative & Autonomy",
      "Time Management"
    ],
    fr: [
      "Pensée analytique",
      "Résolution de problèmes",
      "Adaptabilité",
      "Travail en équipe",
      "Communication",
      "Leadership",
      "Initiative & autonomie",
      "Gestion du temps"
    ]
  },

  education: [
    {
      period: { en: "2024 — Present", fr: "2024 — présent" },
      degree: {
        en: "Engineering Degree in Electrical & Automation Engineering",
        fr: "Cycle d'ingénieur en Génie Électrique & Automatisation"
      },
      institution: {
        en: "École Polytechnique de Sousse (EPS)",
        fr: "EPS — École Polytechnique de Sousse"
      },
      detail: {
        en: "Engineering track focused on industrial automation, electronics, and embedded systems.",
        fr: "Formation d'ingénieur orientée automatisation, électronique et systèmes embarqués."
      }
    },
    {
      period: { en: "2024 — 2025", fr: "2024 — 2025" },
      degree: {
        en: "Research Master in Advanced Technologies",
        fr: "Master Recherche en Technologies Avancées"
      },
      institution: {
        en: "École Nationale d'Ingénieurs de Sousse (ENISo)",
        fr: "École Nationale d'Ingénieurs de Sousse (ENISo)"
      },
      detail: {
        en: "Applied research on advanced engineering and intelligent systems.",
        fr: "Recherche appliquée sur les systèmes avancés."
      }
    },
    {
      period: { en: "2021 — 2024", fr: "2021 — 2024" },
      degree: {
        en: "Bachelor's Degree in Electrical Engineering",
        fr: "Licence en Génie Électrique"
      },
      institution: {
        en: "Institut Supérieur des Études Technologiques de Radès (ISET Radès)",
        fr: "Institut Supérieur des Études Technologiques de Radès"
      },
      detail: {
        en: "Specialization in Industrial Electricity.",
        fr: "Licence en Génie Électrique — Spécialité Électricité Industrielle."
      }
    }
  ],

  certifications: [
    { name: "Simulink Onramp", issuer: "MathWorks", date: "04/2026" },
    { name: "Simscape Onramp", issuer: "MathWorks", date: "04/2026" },
    { name: "Stateflow Onramp", issuer: "MathWorks", date: "04/2026" },
    { name: "MATLAB Onramp", issuer: "MathWorks", date: "04/2026" },
    { name: "Control Design Onramp", issuer: "MathWorks", date: "04/2026" }
  ]
};
