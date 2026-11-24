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
  name: string;
  initials: string;
  callsign: string;
  role: { en: string; tr: string };
  department: { en: string; tr: string };
  focus: { en: string; tr: string };
  github: string;
  linkedin: string;
  accent: 'orange' | 'blue';
}

export interface PillarItem {
  id: string;
  code: string;
  accent: 'orange' | 'blue';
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
    code: 'DIV-01 // FIELD OPS',
    accent: 'orange',
    icon: 'cpu',
    title: {
      en: 'Competitive Robotics Teams',
      tr: 'Yarışma Robotik Takımları',
    },
    subtitle: {
      en: 'Mission-ready autonomous platforms engineered from chassis to flight & navigation stack.',
      tr: 'Şasiden uçuş ve navigasyon yazılımına kadar sıfırdan geliştirilen otonom platformlar.',
    },
    bullets: {
      en: [
        'Autonomous UAVs & multi-rotor vision-guided drones',
        'Unmanned Ground Vehicles (Rovers) with LiDAR SLAM',
        'Combat & Robolig units competing at ODTÜ Robot Günleri, İZTECH Robolig & TEKNOFEST',
      ],
      tr: [
        'Görüntü işlemeli Otonom İHA ve çok rotorlu sistemler',
        'LiDAR SLAM tabanlı İnsansız Kara Araçları (Rover)',
        'ODTÜ Robot Günleri, İZTECH Robolig ve TEKNOFEST yarışma birimleri',
      ],
    },
    stat: {
      value: '12+',
      label: { en: 'NATIONAL PODIUMS', tr: 'ULUSAL DERECE' },
    },
  },
  {
    id: 'workshops',
    code: 'DIV-02 // LAB TRAINING',
    accent: 'blue',
    icon: 'terminal',
    title: {
      en: 'Technical Workshops & Labs',
      tr: 'Teknik Atölyeler & Laboratuvar',
    },
    subtitle: {
      en: 'Hands-on peer-to-peer engineering bootcamps designed to take freshmen to hardware fluency.',
      tr: 'Yeni üyeleri temel seviyeden donanım uzmanlığına taşıyan uygulamalı mühendislik kampları.',
    },
    bullets: {
      en: [
        'Embedded C/C++, STM32 & real-time sensor interfacing',
        'ROS 2 middleware, Gazebo simulation & autonomous pathing',
        'Fusion 360 CAD, multi-layer PCB Design (KiCad) & Git workflows',
      ],
      tr: [
        'Gömülü C/C++, STM32 ve gerçek zamanlı sensör haberleşmesi',
        'ROS 2 ara katmanı, Gazebo simülasyonu ve otonom rota planlama',
        'Fusion 360 CAD, çok katmanlı PCB Tasarımı (KiCad) ve Git akışları',
      ],
    },
    stat: {
      value: '40+',
      label: { en: 'ANNUAL LAB HOURS', tr: 'YILLIK LAB SAATİ' },
    },
  },
  {
    id: 'flagship',
    code: 'DIV-03 // COMMUNITY HUB',
    accent: 'orange',
    icon: 'trophy',
    title: {
      en: 'Flagship Organizations',
      tr: 'Öncü Organizasyonlar',
    },
    subtitle: {
      en: 'Connecting university makers, defense & robotics industry leaders, and future STEM talent.',
      tr: 'Üniversiteli geliştiricileri, robotik endüstrisi liderlerini ve geleceğin mühendislerini buluşturuyoruz.',
    },
    bullets: {
      en: [
        'Host of the International Marmara Robot Olympics (Marmara Robot Olimpiyatları) since 2015',
        'Industry tech talks with R&D engineers from leading robotics labs',
        'High-school STEM outreach & open-hardware lab days',
      ],
      tr: [
        '2015’ten beri Uluslararası Marmara Robot Olimpiyatları ev sahipliği',
        'Öncü robotik ve savunma Ar-Ge mühendisleriyle teknik söyleşiler',
        'Lise düzeyinde STEM eğitimleri ve açık laboratuvar günleri',
      ],
    },
    stat: {
      value: '2,500+',
      label: { en: 'EVENT PARTICIPANTS', tr: 'ETKİNLİK KATILIMCISI' },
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
  {
    id: 'pres',
    name: 'Kerem Yılmaz',
    initials: 'KY',
    callsign: 'UNIT-01 // CMD',
    role: { en: 'Club President', tr: 'Kulüp Başkanı' },
    department: { en: 'Mechatronics Engineering', tr: 'Mekatronik Mühendisliği' },
    focus: {
      en: 'Club Strategy, Marmara Robot Olympics & Industry Partnerships',
      tr: 'Kulüp Stratejisi, Marmara Robot Olimpiyatları & Sanayi İş Birlikleri',
    },
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    accent: 'orange',
  },
  {
    id: 'auto',
    name: 'Zeynep Aksoy',
    initials: 'ZA',
    callsign: 'UNIT-02 // NAV',
    role: { en: 'Autonomous Systems Captain', tr: 'Otonom Sistemler Kaptanı' },
    department: { en: 'Electrical & Electronics Eng.', tr: 'Elektrik-Elektronik Müh.' },
    focus: {
      en: 'ROS 2 Navigation, Sensor Fusion, PX4 Flight Control & SLAM',
      tr: 'ROS 2 Navigasyon, Sensör Füzyonu, PX4 Uçuş Kontrolü & SLAM',
    },
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    accent: 'blue',
  },
  {
    id: 'mech',
    name: 'Emirhan Kaya',
    initials: 'EK',
    callsign: 'UNIT-03 // CAD',
    role: { en: 'Mechanical & Rover Lead', tr: 'Mekanik & Rover Lideri' },
    department: { en: 'Mechanical Engineering', tr: 'Makine Mühendisliği' },
    focus: {
      en: 'Rocker-Bogie Suspension, Carbon Composites & CNC Prototyping',
      tr: 'Rocker-Bogie Süspansiyon, Karbon Kompozit & CNC Prototipleme',
    },
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    accent: 'orange',
  },
  {
    id: 'soft',
    name: 'Defne Demir',
    initials: 'DD',
    callsign: 'UNIT-04 // SYS',
    role: { en: 'Software / IT Coordinator', tr: 'Yazılım / BT Koordinatörü' },
    department: { en: 'Computer Engineering', tr: 'Bilgisayar Mühendisliği' },
    focus: {
      en: 'Computer Vision, Edge AI Pipelines, Telemetry UI & CI/CD',
      tr: 'Bilgisayarlı Görü, Uç Yapay Zeka, Telemetri Arayüzü & CI/CD',
    },
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    accent: 'blue',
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
      en: 'Marmara University Faculty of Engineering Robotics Club unites competitive autonomous teams, hands-on hardware workshops, and flagship national robotics organizations under one precision lab.',
      tr: 'Marmara Üniversitesi Mühendislik Fakültesi Robot Kulübü; ulusal yarışma takımlarını, uygulamalı donanım atölyelerini ve öncü robotik organizasyonlarını tek bir Ar-Ge laboratuvarında birleştirir.',
    },
    countdownLabel: {
      en: 'MARMARA ROBOT OLYMPICS & FALL RECRUITMENT',
      tr: 'MARMARA ROBOT OLİMPİYATLARI & GÜZ ÜYE ALIMI',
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
    eyebrow: { en: '01 // CORE PILLARS', tr: '01 // TEMEL SÜTUNLAR' },
    title: { en: 'What We Do', tr: 'Neler Yapıyoruz' },
    subtitle: {
      en: 'From raw aluminum billets and custom PCBs to autonomous field missions — every system is built by students.',
      tr: 'Ham alüminyumdan özel PCB tasarımına ve otonom saha görevlerine kadar her sistem öğrenciler tarafından üretilir.',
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
