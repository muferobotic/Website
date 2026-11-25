export type Lang = 'en' | 'tr';

export type EventCategory = 'all' | 'workshops' | 'competitions' | 'seminars';

export interface EventItem {
  id: string;
  category: Exclude<EventCategory, 'all'>;
  dateBadge: { en: string; tr: string };
  seatsLeft: number;
  skillLevel: { en: string; tr: string };
  title: { en: string; tr: string };
  description: { en: string; tr: string };
  instructor: { en: string; tr: string };
  hardwareTag: string;
}

export interface TeamMember {
  id: string;
  tier: 1 | 2 | 3 | 4;
  name: string;
  initials: string;
  callsign: string;
  role: { en: string; tr: string };
  department: { en: string; tr: string };
  focus: { en: string; tr: string };
  github: string;
  linkedin: string;
  accent: 'cobalt' | 'cyan';
}

export interface PillarItem {
  id: string;
  code: string;
  accent: 'cobalt' | 'cyan';
  icon: 'cpu' | 'terminal' | 'trophy';
  title: { en: string; tr: string };
  subtitle: { en: string; tr: string };
  bullets: { en: string[]; tr: string[] };
  stat: { value: string; label: { en: string; tr: string } };
}

export const NAV_LINKS = [
  { href: '#home', label: { en: 'Home', tr: 'Ana Sayfa' } },
  { href: '#what-we-do', label: { en: 'What We Do', tr: 'Neler Yapıyoruz' } },
  { href: '#events', label: { en: 'Workshops & Events', tr: 'Atölyeler & Etkinlikler' } },
  { href: '#team', label: { en: 'Team', tr: 'Ekip' } },
  { href: '#join', label: { en: 'Join Us', tr: 'Bize Katıl' } },
] as const;

export const PILLARS: PillarItem[] = [
  {
    id: 'competitive',
    code: '01 // PROJE & YARIŞMA TAKIMLARI',
    accent: 'cobalt',
    icon: 'cpu',
    title: {
      en: 'Yarışma Takımlarımız',
      tr: 'Yarışma Takımlarımız',
    },
    subtitle: {
      en: 'Fikir aşamasından saha testlerine kadar tamamen öğrenciler tarafından geliştirilen robotik sistemler.',
      tr: 'Fikir aşamasından saha testlerine kadar tamamen öğrenciler tarafından geliştirilen robotik sistemler.',
    },
    bullets: {
      en: [
        'Otonom İHA ve görüntü işleme tabanlı hava araçları',
        'Zorlu arazi koşullarına uygun İnsansız Kara Araçları (İKA)',
        'ODTÜ Robot Günleri, İTÜ Robot Olimpiyatları ve TEKNOFEST hazırlıkları',
      ],
      tr: [
        'Otonom İHA ve görüntü işleme tabanlı hava araçları',
        'Zorlu arazi koşullarına uygun İnsansız Kara Araçları (İKA)',
        'ODTÜ Robot Günleri, İTÜ Robot Olimpiyatları ve TEKNOFEST hazırlıkları',
      ],
    },
    stat: {
      value: '12+',
      label: { en: 'ULUSAL DERECE', tr: 'ULUSAL DERECE' },
    },
  },
  {
    id: 'workshops',
    code: '02 // EĞİTİM & GELİŞİM',
    accent: 'cyan',
    icon: 'terminal',
    title: {
      en: 'Uygulamalı Teknik Atölyeler',
      tr: 'Uygulamalı Teknik Atölyeler',
    },
    subtitle: {
      en: 'Sıfırdan başlayanları bile proje geliştirecek seviyeye taşıyan akran odaklı mühendislik eğitimleri.',
      tr: 'Sıfırdan başlayanları bile proje geliştirecek seviyeye taşıyan akran odaklı mühendislik eğitimleri.',
    },
    bullets: {
      en: [
        'Gömülü sistemler, C/C++ ve mikrodenetleyici programlama',
        'Elektronik devre kurulumu ve uygulamalı lehimleme eğitimleri',
        'SolidWorks ile 3B CAD tasarım ve montaj modelleme eğitimleri',
      ],
      tr: [
        'Gömülü sistemler, C/C++ ve mikrodenetleyici programlama',
        'Elektronik devre kurulumu ve uygulamalı lehimleme eğitimleri',
        'SolidWorks ile 3B CAD tasarım ve montaj modelleme eğitimleri',
      ],
    },
    stat: {
      value: '40+ Saat',
      label: { en: 'YILLIK EĞİTİM & ATÖLYE', tr: 'YILLIK EĞİTİM & ATÖLYE' },
    },
  },
  {
    id: 'flagship',
    code: '03 // ETKİNLİK & TOPLULUK',
    accent: 'cobalt',
    icon: 'trophy',
    title: {
      en: 'Organizasyon ve Zirveler',
      tr: 'Organizasyon ve Zirveler',
    },
    subtitle: {
      en: "Türkiye'nin dört bir yanından teknoloji meraklılarını ve sektör profesyonellerini kampüsümüzde buluşturuyoruz.",
      tr: "Türkiye'nin dört bir yanından teknoloji meraklılarını ve sektör profesyonellerini kampüsümüzde buluşturuyoruz.",
    },
    bullets: {
      en: [
        'Geleneksel Uluslararası Marmara Robot Olimpiyatları',
        'Sektör mühendisleriyle teknik söyleşiler ve kariyer buluşmaları',
        'Kulüp içi tanışma buluşmaları ve çeşitli sosyal etkinlikler',
      ],
      tr: [
        'Geleneksel Uluslararası Marmara Robot Olimpiyatları',
        'Sektör mühendisleriyle teknik söyleşiler ve kariyer buluşmaları',
        'Kulüp içi tanışma buluşmaları ve çeşitli sosyal etkinlikler',
      ],
    },
    stat: {
      value: "2010'dan Beri",
      label: { en: 'KÖKLÜ DENEYİM', tr: 'KÖKLÜ DENEYİM' },
    },
  },
];

export const INITIAL_EVENTS: EventItem[] = [
  {
    id: 'evt-ros2-nav',
    category: 'workshops',
    dateBadge: { en: 'NOV 28 • 18:00 • LAB B-204', tr: '28 KAS • 18:00 • LAB B-204' },
    seatsLeft: 14,
    skillLevel: { en: 'Intermediate', tr: 'Orta Seviye' },
    title: {
      en: 'ROS 2 Humble & Autonomous Navigation Bootcamp',
      tr: 'ROS 2 Humble & Otonom Navigasyon Atölyesi',
    },
    description: {
      en: 'Configure Nav2 stacks, URDF robot models, and live LiDAR odometry in Gazebo & real lab rovers.',
      tr: 'Gazebo ve laboratuvar rover platformlarında Nav2, URDF modelleme ve canlı LiDAR odometri kurulumu.',
    },
    instructor: { en: 'Autonomous Systems Div.', tr: 'Otonom Sistemler Birimi' },
    hardwareTag: 'ROS 2 // LIDAR',
  },
  {
    id: 'evt-stm32-pcb',
    category: 'workshops',
    dateBadge: { en: 'DEC 03 • 17:30 • LAB B-204', tr: '03 ARA • 17:30 • LAB B-204' },
    seatsLeft: 9,
    skillLevel: { en: 'Hardware', tr: 'Donanım' },
    title: {
      en: 'Embedded C++ & Custom STM32 Motor Driver PCB',
      tr: 'Gömülü C++ & Özel STM32 Motor Sürücü PCB',
    },
    description: {
      en: 'From KiCad 4-layer schematic capture to PWM PID closed-loop motor control on bare-metal STM32.',
      tr: 'KiCad 4 katmanlı şematik çiziminden STM32 üzerinde kapalı çevrim PWM PID motor kontrolüne.',
    },
    instructor: { en: 'Embedded & Electronics Lab', tr: 'Gömülü & Elektronik Lab' },
    hardwareTag: 'STM32 // KICAD',
  },
  {
    id: 'evt-mro-kickoff',
    category: 'competitions',
    dateBadge: { en: 'DEC 14 • 10:00 • RTE COMPLEX', tr: '14 ARA • 10:00 • RTE KÜLLİYESİ' },
    seatsLeft: 32,
    skillLevel: { en: 'Beginner', tr: 'Başlangıç' },
    title: {
      en: 'Marmara Robot Olympics & Fall Qualifier Briefing',
      tr: 'Marmara Robot Olimpiyatları & Güz Eleme Brifingi',
    },
    description: {
      en: 'Rulebook walkthrough, track inspection, and team registration for Mini Sumo, Line Follower, and Autonomous Rover.',
      tr: 'Mini Sumo, Çizgi İzleyen ve Otonom Rover kategorileri için kural kitabı, pist incelemesi ve takım kaydı.',
    },
    instructor: { en: 'MUFE Organizing Committee', tr: 'MUFE Organizasyon Komitesi' },
    hardwareTag: 'MRO-2026 // ARENA',
  },
  {
    id: 'evt-cad-fusion',
    category: 'workshops',
    dateBadge: { en: 'DEC 19 • 18:00 • CAD STUDIO M-108', tr: '19 ARA • 18:00 • CAD STÜDYO M-108' },
    seatsLeft: 18,
    skillLevel: { en: 'Beginner', tr: 'Başlangıç' },
    title: {
      en: 'Fusion 360 Chassis Design & Carbon-Fiber Prototyping',
      tr: 'Fusion 360 Şasi Tasarımı & Karbon-Fiber Prototipleme',
    },
    description: {
      en: 'Parametric assembly modeling, FEA stress analysis, and preparing tolerances for CNC & 3D printing.',
      tr: 'Parametrik montaj modelleme, FEA gerilim analizi ve CNC / 3D yazıcı tolerans hazırlığı.',
    },
    instructor: { en: 'Mechanical & Rover Team', tr: 'Mekanik & Rover Takımı' },
    hardwareTag: 'CAD // FEA',
  },
  {
    id: 'evt-defense-seminar',
    category: 'seminars',
    dateBadge: { en: 'JAN 08 • 16:00 • CONF. HALL A', tr: '08 OCA • 16:00 • KONFERANS SALONU A' },
    seatsLeft: 45,
    skillLevel: { en: 'Beginner', tr: 'Başlangıç' },
    title: {
      en: 'Industry Tech Talk: Swarm Autonomy & Edge AI in UAVs',
      tr: 'Sektör Söyleşisi: İHA’larda Sürü Otonomisi & Uç Yapay Zeka',
    },
    description: {
      en: 'Live engineering Q&A with senior guidance & perception architects on deploying TensorRT models on Jetson Orin.',
      tr: 'Kıdemli güdüm ve algılama mimarlarıyla Jetson Orin üzerinde TensorRT modelleri üzerine teknik söyleşi.',
    },
    instructor: { en: 'Guest R&D Engineers', tr: 'Konuk Ar-Ge Mühendisleri' },
    hardwareTag: 'EDGE AI // UAV',
  },
  {
    id: 'evt-robolig-sprint',
    category: 'competitions',
    dateBadge: { en: 'JAN 18 • 09:30 • ARENA TRACK', tr: '18 OCA • 09:30 • ARENA PİSTİ' },
    seatsLeft: 11,
    skillLevel: { en: 'Hardware', tr: 'Donanım' },
    title: {
      en: 'ODTÜ Robot Günleri & İZTECH Robolig Hardware Trial',
      tr: 'ODTÜ Robot Günleri & İZTECH Robolig Donanım Testi',
    },
    description: {
      en: 'Timed telemetry stress tests, battery thermal validation, and autonomous failsafe checks before national travel.',
      tr: 'Ulusal yarışmalar öncesi zamanlı telemetri testleri, batarya termal doğrulama ve otonom failsafe kontrolleri.',
    },
    instructor: { en: 'Competition Captains', tr: 'Yarışma Kaptanları' },
    hardwareTag: 'TELEMETRY // QA',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  // Tier 1: Top Command (1 person)
  {
    id: 'pres',
    tier: 1,
    name: 'Kerem Yılmaz',
    initials: 'KY',
    callsign: 'CMD-01 // PRES',
    role: { en: 'Club President', tr: 'Kulüp Başkanı' },
    department: { en: 'Mechatronics Engineering', tr: 'Mekatronik Mühendisliği' },
    focus: {
      en: 'Club Strategy, Marmara Robot Olympics & Industry Partnerships',
      tr: 'Kulüp Stratejisi, Marmara Robot Olimpiyatları & Sanayi İş Birlikleri',
    },
    github: 'https://github.com/muferobotics',
    linkedin: 'https://linkedin.com',
    accent: 'cobalt',
  },

  // Tier 2: Executive Vice Presidents (2 people)
  {
    id: 'vp-tech',
    tier: 2,
    name: 'Selin Karaca',
    initials: 'SK',
    callsign: 'EXEC-02 // R&D',
    role: { en: 'Vice President — R&D', tr: 'Başkan Yardımcısı — Ar-Ge' },
    department: { en: 'Electrical & Electronics Eng.', tr: 'Elektrik-Elektronik Müh.' },
    focus: {
      en: 'Technical Division Oversight, Lab B-204 Inventory & Competition Readiness',
      tr: 'Teknik Birim Koordinasyonu, Lab B-204 Envanteri & Yarışma Hazırlığı',
    },
    github: 'https://github.com/muferobotics',
    linkedin: 'https://linkedin.com',
    accent: 'cyan',
  },
  {
    id: 'vp-ops',
    tier: 2,
    name: 'Mert Özdemir',
    initials: 'MÖ',
    callsign: 'EXEC-03 // OPS',
    role: { en: 'Vice President — Operations', tr: 'Başkan Yardımcısı — Operasyon' },
    department: { en: 'Industrial Engineering', tr: 'Endüstri Mühendisliği' },
    focus: {
      en: 'Sponsorships, University Relations, Budget & National Travel Logistics',
      tr: 'Sponsorluklar, Üniversite İlişkileri, Bütçe & Yarışma Lojistiği',
    },
    github: 'https://github.com/muferobotics',
    linkedin: 'https://linkedin.com',
    accent: 'cobalt',
  },

  // Tier 3: Core Technical Division Leads (4 people)
  {
    id: 'auto',
    tier: 3,
    name: 'Zeynep Aksoy',
    initials: 'ZA',
    callsign: 'DIV-01 // NAV',
    role: { en: 'Autonomous Systems Captain', tr: 'Otonom Sistemler Kaptanı' },
    department: { en: 'Electrical & Electronics Eng.', tr: 'Elektrik-Elektronik Müh.' },
    focus: {
      en: 'ROS 2 Navigation, Sensor Fusion, PX4 Flight Control & SLAM',
      tr: 'ROS 2 Navigasyon, Sensör Füzyonu, PX4 Uçuş Kontrolü & SLAM',
    },
    github: 'https://github.com/muferobotics',
    linkedin: 'https://linkedin.com',
    accent: 'cyan',
  },
  {
    id: 'mech',
    tier: 3,
    name: 'Emirhan Kaya',
    initials: 'EK',
    callsign: 'DIV-02 // CAD',
    role: { en: 'Mechanical & Rover Lead', tr: 'Mekanik & Rover Lideri' },
    department: { en: 'Mechanical Engineering', tr: 'Makine Mühendisliği' },
    focus: {
      en: 'Rocker-Bogie Suspension, Carbon Composites & CNC Prototyping',
      tr: 'Rocker-Bogie Süspansiyon, Karbon Kompozit & CNC Prototipleme',
    },
    github: 'https://github.com/muferobotics',
    linkedin: 'https://linkedin.com',
    accent: 'cobalt',
  },
  {
    id: 'emb',
    tier: 3,
    name: 'Burak Şahin',
    initials: 'BŞ',
    callsign: 'DIV-03 // PCB',
    role: { en: 'Embedded & Electronics Lead', tr: 'Gömülü & Elektronik Lideri' },
    department: { en: 'Mechatronics Engineering', tr: 'Mekatronik Mühendisliği' },
    focus: {
      en: 'STM32 Firmware, Multi-Layer KiCad PCBs, BMS & Power Distribution',
      tr: 'STM32 Yazılımı, Çok Katmanlı KiCad PCB, BMS & Güç Dağıtımı',
    },
    github: 'https://github.com/muferobotics',
    linkedin: 'https://linkedin.com',
    accent: 'cyan',
  },
  {
    id: 'soft',
    tier: 3,
    name: 'Defne Demir',
    initials: 'DD',
    callsign: 'DIV-04 // SYS',
    role: { en: 'Software / IT Coordinator', tr: 'Yazılım / BT Koordinatörü' },
    department: { en: 'Computer Engineering', tr: 'Bilgisayar Mühendisliği' },
    focus: {
      en: 'Computer Vision, Edge AI Pipelines, Telemetry UI & CI/CD',
      tr: 'Bilgisayarlı Görü, Uç Yapay Zeka, Telemetri Arayüzü & CI/CD',
    },
    github: 'https://github.com/muferobotics',
    linkedin: 'https://linkedin.com',
    accent: 'cobalt',
  },

  // Tier 4: Team Captains & Club Operations (4 people)
  {
    id: 'uav',
    tier: 4,
    name: 'Kaan Arslan',
    initials: 'KA',
    callsign: 'OPS-05 // UAV',
    role: { en: 'Autonomous UAV Captain', tr: 'Otonom İHA Kaptanı' },
    department: { en: 'Mechanical Engineering', tr: 'Makine Mühendisliği' },
    focus: {
      en: 'Fixed-Wing & Quadrotor Aerodynamics, Vision-Guided Drop Systems',
      tr: 'Sabit Kanat & Çok Rotorlu Aerodinamik, Görüntü Tabanlı Görev Sistemleri',
    },
    github: 'https://github.com/muferobotics',
    linkedin: 'https://linkedin.com',
    accent: 'cobalt',
  },
  {
    id: 'robolig',
    tier: 4,
    name: 'Ece Aydın',
    initials: 'EA',
    callsign: 'OPS-06 // BOT',
    role: { en: 'Combat & Robolig Captain', tr: 'Robolig & Savaş Robotu Kaptanı' },
    department: { en: 'Mechatronics Engineering', tr: 'Mekatronik Mühendisliği' },
    focus: {
      en: 'High-Torque Line Followers, Mini Sumo & İZTECH Robolig Units',
      tr: 'Yüksek Torklu Çizgi İzleyen, Mini Sumo & İZTECH Robolig Birimleri',
    },
    github: 'https://github.com/muferobotics',
    linkedin: 'https://linkedin.com',
    accent: 'cyan',
  },
  {
    id: 'mro',
    tier: 4,
    name: 'Yusuf Çelik',
    initials: 'YÇ',
    callsign: 'OPS-07 // MRO',
    role: { en: 'MRO & Events Coordinator', tr: 'MRO & Etkinlik Koordinatörü' },
    department: { en: 'Industrial Engineering', tr: 'Endüstri Mühendisliği' },
    focus: {
      en: 'Marmara Robot Olympics Track Ops, Refereeing & STEM Outreach',
      tr: 'Marmara Robot Olimpiyatları Pist Operasyonu, Hakemlik & STEM',
    },
    github: 'https://github.com/muferobotics',
    linkedin: 'https://linkedin.com',
    accent: 'cobalt',
  },
  {
    id: 'media',
    tier: 4,
    name: 'İrem Koç',
    initials: 'İK',
    callsign: 'OPS-08 // COM',
    role: { en: 'Media & Community Lead', tr: 'Medya & Topluluk Lideri' },
    department: { en: 'Computer Engineering', tr: 'Bilgisayar Mühendisliği' },
    focus: {
      en: 'Technical Documentation, Social Channels & Workshop Onboarding',
      tr: 'Teknik Dokümantasyon, Sosyal Medya & Atölye Katılım Süreçleri',
    },
    github: 'https://github.com/muferobotics',
    linkedin: 'https://linkedin.com',
    accent: 'cyan',
  },
];

export const INTEREST_TRACKS = [
  {
    id: 'embedded',
    label: { en: 'Embedded & Electronics', tr: 'Gömülü & Elektronik' },
    tag: 'STM32 / PCB',
  },
  {
    id: 'software',
    label: { en: 'Software & AI', tr: 'Yazılım & Yapay Zeka' },
    tag: 'ROS 2 / CV',
  },
  {
    id: 'mechanical',
    label: { en: 'Mechanical & CAD', tr: 'Mekanik & CAD' },
    tag: 'FUSION / FEA',
  },
  {
    id: 'org',
    label: { en: 'Organization & Media', tr: 'Organizasyon & Medya' },
    tag: 'MRO / PR',
  },
] as const;

export const COPY = {
  navbar: {
    cta: { en: 'Join the Club', tr: 'Kulübe Katıl' },
  },
  hero: {
    badge: {
      en: 'EST. 2010 • MARMARA UNIVERSITY ENGINEERING',
      tr: 'KURULUŞ 2010 • MARMARA ÜNİVERSİTESİ MÜHENDİSLİK',
    },
    headline: {
      en: 'Engineering Autonomous Systems & Next-Gen Robotics',
      tr: 'Otonom Sistemler & Yeni Nesil Robotik Mühendisliği',
    },
    subheadline: {
      en: 'Marmara University Faculty of Engineering Robotics Club unites competitive autonomous teams, hands-on hardware workshops, and flagship national tech events under one precision lab.',
      tr: 'Marmara Üniversitesi Mühendislik Fakültesi Robot Kulübü; ulusal yarışma takımlarını, uygulamalı donanım atölyelerini ve öncü teknoloji etkinliklerini tek bir Ar-Ge laboratuvarında birleştirir.',
    },
    countdownLabel: {
      en: '5th MARMARA ROBOT OLYMPICS',
      tr: '5. MARMARA ROBOT OLİMPİYATLARI',
    },
    countdownStatus: {
      en: 'TELEMETRY LIVE',
      tr: 'CANLI TELEMETRİ',
    },
    countdownUnits: {
      days: { en: 'DAYS', tr: 'GÜN' },
      hours: { en: 'HRS', tr: 'SAAT' },
      minutes: { en: 'MIN', tr: 'DAK' },
      seconds: { en: 'SEC', tr: 'SAN' },
    },
    ctaPrimary: { en: 'Apply for Membership', tr: 'Üyelik Başvurusu Yap' },
    ctaSecondary: { en: 'Explore Workshops', tr: 'Atölyeleri Keşfet' },
    telemetryRightTop: 'ROS 2 // EMBEDDED C++',
    telemetryRightBottom: { en: '15+ YEARS OF R&D', tr: '15+ YILLIK AR-GE' },
    telemetryLab: 'LAB B-204 // ONLINE',
  },
  whatWeDo: {
    eyebrow: {
      en: '01 // FAALİYET ALANLARIMIZ',
      tr: '01 // FAALİYET ALANLARIMIZ',
    },
    title: {
      en: 'ATÖLYEDE ÖĞRENİYOR, SAHADA YARIŞIYORUZ',
      tr: 'ATÖLYEDE ÖĞRENİYOR, SAHADA YARIŞIYORUZ',
    },
    subtitle: {
      en: 'Teorik mühendislik bilgisini gerçeğe dönüştürüyor; mekanik tasarımdan otonom yazılıma kadar her aşamayı birlikte geliştiriyoruz.',
      tr: 'Teorik mühendislik bilgisini gerçeğe dönüştürüyor; mekanik tasarımdan otonom yazılıma kadar her aşamayı birlikte geliştiriyoruz.',
    },
  },
  events: {
    eyebrow: { en: '02 // OPERATIONS SCHEDULE', tr: '02 // ETKİNLİK TAKVİMİ' },
    title: { en: 'Workshops & Event Calendar', tr: 'Atölyeler & Etkinlik Takvimi' },
    subtitle: {
      en: 'Filter upcoming lab bootcamps, national competition sprints, and industry seminars. Reserve your bench seat instantly.',
      tr: 'Yaklaşan laboratuvar kamplarını, yarışma hazırlıklarını ve sektör söyleşilerini filtreleyin; yerinizi hemen ayırtın.',
    },
    filters: {
      all: { en: 'All', tr: 'Tümü' },
      workshops: { en: 'Workshops', tr: 'Atölyeler' },
      competitions: { en: 'Competitions', tr: 'Yarışmalar' },
      seminars: { en: 'Seminars', tr: 'Seminerler' },
    },
    seatsSuffix: { en: 'SEATS LEFT', tr: 'KONTENJAN' },
    reserveBtn: { en: 'Reserve Spot', tr: 'Yer Ayırt' },
    reservedBtn: { en: 'Spot Reserved', tr: 'Kayıt Alındı' },
    rsvpModalTitle: { en: 'Quick Bench RSVP', tr: 'Hızlı Katılım Kaydı' },
    rsvpNamePlaceholder: { en: 'Your Full Name', tr: 'Adınız Soyadınız' },
    rsvpEmailPlaceholder: { en: 'name@marun.edu.tr', tr: 'ad.soyad@marun.edu.tr' },
    rsvpConfirm: { en: 'Confirm Seat', tr: 'Kaydı Onayla' },
    rsvpCancel: { en: 'Cancel', tr: 'İptal' },
    rsvpSuccessTitle: { en: 'RESERVATION CONFIRMED', tr: 'KAYIT ONAYLANDI' },
    rsvpSuccessBody: {
      en: 'Your lab pass & pre-workshop setup checklist have been queued for your student email.',
      tr: 'Laboratuvar giriş kartınız ve atölye öncesi kurulum rehberiniz öğrenci e-postanıza yönlendirildi.',
    },
  },
  team: {
    eyebrow: { en: '03 // COMMAND STRUCTURE', tr: '03 // YÖNETİM & BİRİMLER' },
    title: { en: 'Leadership & Technical Divisions', tr: 'Yönetim Kurulu & Teknik Birimler' },
    subtitle: {
      en: 'Multidisciplinary engineering leads guiding our autonomous vehicles, hardware labs, and club operations.',
      tr: 'Otonom araçlarımızı, donanım laboratuvarlarımızı ve kulüp operasyonlarımızı yöneten disiplinlerarası ekip liderlerimiz.',
    },
  },
  join: {
    eyebrow: { en: '04 // RECRUITMENT TERMINAL', tr: '04 // ÜYELİK TERMİNALİ' },
    title: { en: 'Join MUFE Robotics', tr: 'MUFE Robotics’e Katıl' },
    subtitle: {
      en: 'No prior robotics experience required — bring engineering curiosity, we provide the lab, tools, and mentorship.',
      tr: 'Önceden robotik deneyimi gerekmiyor — mühendislik merakınızı getirin; laboratuvar, ekipman ve mentorluk bizden.',
    },
    perksTitle: { en: 'Why Build With Us', tr: 'Neden MUFE Robotics?' },
    perks: {
      en: [
        {
          title: '24/7 Hardware Lab Access',
          desc: 'Dedicated benches with oscilloscopes, 3D printers, soldering stations, and CNC access at RTE Complex.',
        },
        {
          title: 'Prototyping & Component Support',
          desc: 'Access to Jetson Orin kits, LiDARs, STM32 dev boards, brushless drives, and carbon-fiber tooling.',
        },
        {
          title: 'Competition Travel & Sponsorship',
          desc: 'Backed logistics and registration support for TEKNOFEST, ODTÜ Robot Günleri, and İZTECH Robolig.',
        },
        {
          title: 'Peer & Alumni Mentorship',
          desc: 'Code reviews, PCB design critiques, and career guidance from senior leads and alumni in robotics R&D.',
        },
      ],
      tr: [
        {
          title: 'Laboratuvar & Ekipman Erişimi',
          desc: 'RTE Külliyesi’nde osiloskop, 3D yazıcı, lehimleme istasyonları ve prototipleme tezgahlarına erişim.',
        },
        {
          title: 'Prototipleme & Komponent Desteği',
          desc: 'Jetson Orin kitleri, LiDAR sensörleri, STM32 geliştirme kartları ve fırçasız motor sürücülerine erişim.',
        },
        {
          title: 'Yarışma Ulaşım & Sponsorluk',
          desc: 'TEKNOFEST, ODTÜ Robot Günleri ve İZTECH Robolig yarışmaları için lojistik ve kayıt desteği.',
        },
        {
          title: 'Kıdemli & Mezun Mentorluğu',
          desc: 'Kod incelemeleri, PCB tasarım değerlendirmeleri ve Ar-Ge sektöründeki mezunlardan kariyer rehberliği.',
        },
      ],
    },
    formTitle: { en: 'Quick Membership Application', tr: 'Hızlı Üyelik Başvuru Formu' },
    fullName: { en: 'Full Name', tr: 'Ad Soyad' },
    email: { en: 'University Email', tr: 'Üniversite E-posta' },
    department: { en: 'Engineering Department', tr: 'Mühendislik Bölümü' },
    classYear: { en: 'Class Year', tr: 'Sınıf' },
    tracksLabel: { en: 'Select Interest Tracks (Multi-Select)', tr: 'İlgi Alanlarını Seç (Çoklu Seçim)' },
    submitBtn: { en: 'Transmit Application', tr: 'Başvuruyu Gönder' },
    successBannerTitle: { en: 'APPLICATION TRANSMITTED // STATUS: RECEIVED', tr: 'BAŞVURU İLETİLDİ // DURUM: ALINDI' },
    successBannerText: {
      en: 'Welcome aboard! Our recruitment coordinators will invite you to the next Lab B-204 orientation session via your Marmara email.',
      tr: 'Aramıza hoş geldin! Koordinatörlerimiz bir sonraki Lab B-204 oryantasyon oturumu için Marmara e-postan üzerinden iletişime geçecek.',
    },
    resetFormBtn: { en: 'Submit Another Application', tr: 'Yeni Başvuru Oluştur' },
    validationTrack: {
      en: 'Select at least one technical or organization track.',
      tr: 'Lütfen en az bir teknik veya organizasyon alanı seçin.',
    },
  },
  footer: {
    addressTitle: { en: 'HEADQUARTERS // LAB', tr: 'MERKEZ // LABORATUVAR' },
    addressLine1: {
      en: 'Marmara University Recep Tayyip Erdoğan Complex',
      tr: 'Marmara Üniversitesi Recep Tayyip Erdoğan Külliyesi',
    },
    addressLine2: {
      en: 'Faculty of Engineering, Maltepe / İstanbul, Türkiye',
      tr: 'Mühendislik Fakültesi, Maltepe / İstanbul, Türkiye',
    },
    navTitle: { en: 'NAVIGATION', tr: 'HIZLI ERİŞİM' },
    connectTitle: { en: 'CHANNELS', tr: 'SOSYAL MEDYA' },
    rights: {
      en: '© 2026 MUFE Robotics — Marmara University Faculty of Engineering Robotics Club.',
      tr: '© 2026 MUFE Robotics — Marmara Üniversitesi Mühendislik Fakültesi Robot Kulübü.',
    },
  },
} as const;
