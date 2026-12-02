export type Lang = 'en' | 'tr';

export const MEMBERSHIP_URL = 'https://esks.marmara.edu.tr/kulup/uyelik.html';

export type EventCategory = 'all' | 'workshops' | 'competitions' | 'seminars';

export interface EventItem {
  id: string;
  category: Exclude<EventCategory, 'all'>;
  dateBadge: { en: string; tr: string };
  skillLevel: { en: string; tr: string };
  title: { en: string; tr: string };
  description: { en: string; tr: string };
  instructor: { en: string; tr: string };
  hardwareTag: string;
  registrationUrl?: string;
}

export interface TeamMember {
  id: string;
  tier: 1 | 2 | 3 | 4 | 5;
  name: string;
  initials: string;
  photo: string;
  photoPosition?: string;
  callsign: string;
  role: { en: string; tr: string };
  github: string;
  linkedin: string;
  accent: 'cobalt' | 'cyan';
}

export interface PillarItem {
  id: string;
  code: { en: string; tr: string };
  accent: 'cobalt' | 'cyan';
  icon: 'cpu' | 'terminal' | 'trophy';
  title: { en: string; tr: string };
  subtitle: { en: string; tr: string };
  bullets: { en: string[]; tr: string[] };
  stat: { value: { en: string; tr: string }; label: { en: string; tr: string } };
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
    code: {
      en: '01 // PROJECT & COMPETITION TEAMS',
      tr: '01 // PROJE & YARIŞMA TAKIMLARI',
    },
    accent: 'cobalt',
    icon: 'cpu',
    title: {
      en: 'Competition Teams',
      tr: 'Yarışma Takımlarımız',
    },
    subtitle: {
      en: 'Robotic systems developed entirely by students from initial concept to field testing.',
      tr: 'Fikir aşamasından saha testlerine kadar tamamen öğrenciler tarafından geliştirilen robotik sistemler.',
    },
    bullets: {
      en: [
        'Autonomous UAVs and computer-vision-guided aerial vehicles',
        'Unmanned Ground Vehicles (UGVs) engineered for rugged terrain',
        'Preparations for ODTÜ Robot Günleri, İTÜ Robot Olimpiyatları & TEKNOFEST',
      ],
      tr: [
        'Otonom İHA ve görüntü işleme tabanlı hava araçları',
        'Zorlu arazi koşullarına uygun İnsansız Kara Araçları (İKA)',
        'ODTÜ Robot Günleri, İTÜ Robot Olimpiyatları ve TEKNOFEST hazırlıkları',
      ],
    },
    stat: {
      value: { en: '12+', tr: '12+' },
      label: { en: 'NATIONAL PODIUMS', tr: 'ULUSAL DERECE' },
    },
  },
  {
    id: 'workshops',
    code: {
      en: '02 // TRAINING & DEVELOPMENT',
      tr: '02 // EĞİTİM & GELİŞİM',
    },
    accent: 'cyan',
    icon: 'terminal',
    title: {
      en: 'Hands-On Technical Workshops',
      tr: 'Uygulamalı Teknik Atölyeler',
    },
    subtitle: {
      en: 'Peer-led engineering trainings that take even complete beginners to project-ready proficiency.',
      tr: 'Sıfırdan başlayanları bile proje geliştirecek seviyeye taşıyan akran odaklı mühendislik eğitimleri.',
    },
    bullets: {
      en: [
        'Embedded systems, C/C++, and microcontroller programming',
        'Electronic circuit assembly and hands-on soldering trainings',
        '3D CAD design and assembly modeling workshops with SolidWorks',
      ],
      tr: [
        'Gömülü sistemler, C/C++ ve mikrodenetleyici programlama',
        'Elektronik devre kurulumu ve uygulamalı lehimleme eğitimleri',
        'SolidWorks ile 3B CAD tasarım ve montaj modelleme eğitimleri',
      ],
    },
    stat: {
      value: { en: '40+ Hours', tr: '40+ Saat' },
      label: { en: 'ANNUAL WORKSHOPS & TRAINING', tr: 'YILLIK EĞİTİM & ATÖLYE' },
    },
  },
  {
    id: 'flagship',
    code: {
      en: '03 // EVENTS & COMMUNITY',
      tr: '03 // ETKİNLİK & TOPLULUK',
    },
    accent: 'cobalt',
    icon: 'trophy',
    title: {
      en: 'Organizations & Summits',
      tr: 'Organizasyon ve Zirveler',
    },
    subtitle: {
      en: 'Bringing together tech enthusiasts and industry professionals from across Türkiye on our campus.',
      tr: "Türkiye'nin dört bir yanından teknoloji meraklılarını ve sektör profesyonellerini kampüsümüzde buluşturuyoruz.",
    },
    bullets: {
      en: [
        'Traditional International Marmara Robot Olympics (Marmara Robot Olimpiyatları)',
        'Technical talks and career meetups with industry engineers',
        'Club welcome meetups and community social events',
      ],
      tr: [
        'Geleneksel Uluslararası Marmara Robot Olimpiyatları',
        'Sektör mühendisleriyle teknik söyleşiler ve kariyer buluşmaları',
        'Kulüp içi tanışma buluşmaları ve çeşitli sosyal etkinlikler',
      ],
    },
    stat: {
      value: { en: 'Since 2010', tr: "2010'dan Beri" },
      label: { en: 'PROVEN HERITAGE', tr: 'KÖKLÜ DENEYİM' },
    },
  },
];

export const INITIAL_EVENTS: EventItem[] = [
  {
    id: 'evt-mini-sumo',
    category: 'competitions',
    dateBadge: { en: 'DEC 16 • 12:00 • M1 CENTRAL HALL', tr: '16 ARA • 12:00 • M1 ORTA ALANI' },
    skillLevel: { en: 'Team: 3 Members', tr: 'Takım: 3 Kişi' },
    title: {
      en: 'Mini Sumo Tournament',
      tr: 'Mini Sumo Turnuvası',
    },
    description: {
      en: 'Training is behind us — time to bring theory to the arena! Showcase your mechanical, electronics, and software skills, form your 3-person team, and compete on the dohyo. Details will be announced via our WhatsApp channel.',
      tr: 'Eğitim sürecini geride bıraktık, şimdi teoriyi piste dökme vakti! Mekanik, elektronik ve yazılım becerilerini sergile, 3 kişilik takımını kur ve dohyo üzerinde stratejini konuştur. Detaylar WhatsApp kanalından duyurulacaktır.',
    },
    instructor: {
      en: 'Deadline: Nov 13, 2026 – 23:59',
      tr: 'Son Başvuru: 13 Kasım 2026 – 23.59',
    },
    hardwareTag: 'MINI SUMO // DOHYO',
    registrationUrl: 'https://forms.gle/32NYwwnkNy9wcnEE7',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  // Tier 1: Kulüp Başkanı (1 kişi)
  {
    id: 'taha-bartu-uysal',
    tier: 1,
    name: 'Taha Bartu Uysal',
    initials: 'TU',
    photo: '/team/taha-bartu-uysal.jpg',
    photoPosition: 'center 78%',
    callsign: 'YK-01 // BAŞKAN',
    role: { en: 'Club President', tr: 'Kulüp Başkanı' },
    github: 'https://github.com/muferobotics',
    linkedin: 'https://linkedin.com',
    accent: 'cobalt',
  },

  // Tier 2: Başkan Yardımcısı & Genel Sekreter (2 kişi)
  {
    id: 'eyup-turhan',
    tier: 2,
    name: 'Eyüp Turhan',
    initials: 'ET',
    photo: '/team/eyup-turhan.jpg',
    photoPosition: 'center 42%',
    callsign: 'YK-02 // BŞK. YRD.',
    role: { en: 'Vice President', tr: 'Başkan Yardımcısı' },
    github: 'https://github.com/muferobotics',
    linkedin: 'https://linkedin.com',
    accent: 'cyan',
  },
  {
    id: 'can-seker',
    tier: 2,
    name: 'Can Şeker',
    initials: 'CŞ',
    photo: '/team/can-seker.jpg',
    photoPosition: 'center 30%',
    callsign: 'YK-03 // SEKRETER',
    role: { en: 'General Secretary', tr: 'Genel Sekreter' },
    github: 'https://github.com/muferobotics',
    linkedin: 'https://linkedin.com',
    accent: 'cobalt',
  },

  // Tier 3: Yönetim Kurulu — 1. Sıra (4 kişi)
  {
    id: 'cagan-altuntas',
    tier: 3,
    name: 'Çağan Altuntaş',
    initials: 'ÇA',
    photo: '/team/cagan-altuntas.jpg',
    photoPosition: 'center 75%',
    callsign: 'YK-04 // MEDYA',
    role: { en: 'Social Media Coordinator', tr: 'Sosyal Medya Sorumlusu' },
    github: 'https://github.com/muferobotics',
    linkedin: 'https://linkedin.com',
    accent: 'cyan',
  },
  {
    id: 'mehmet-emin-salih-badur',
    tier: 3,
    name: 'Mehmet Emin Salih Badur',
    initials: 'MB',
    photo: '/team/mehmet-emin-salih-badur.jpg',
    photoPosition: 'center 35%',
    callsign: 'YK-05 // SPONSOR',
    role: { en: 'Sponsorship Coordinator', tr: 'Sponsorluk Sorumlusu' },
    github: 'https://github.com/muferobotics',
    linkedin: 'https://linkedin.com',
    accent: 'cobalt',
  },
  {
    id: 'ali-kerem-agac',
    tier: 3,
    name: 'Ali Kerem Ağaç',
    initials: 'AA',
    photo: '/team/ali-kerem-agac.jpg',
    photoPosition: '42% 55%',
    callsign: 'YK-06 // ÜYE',
    role: { en: 'Board Member', tr: 'Yönetim Kurulu Üyesi' },
    github: 'https://github.com/muferobotics',
    linkedin: 'https://linkedin.com',
    accent: 'cyan',
  },
  {
    id: 'nazmi-koyuncu',
    tier: 3,
    name: 'Nazmi Koyuncu',
    initials: 'NK',
    photo: '/team/nazmi-koyuncu.jpg',
    photoPosition: 'center 40%',
    callsign: 'YK-07 // ÜYE',
    role: { en: 'Board Member', tr: 'Yönetim Kurulu Üyesi' },
    github: 'https://github.com/muferobotics',
    linkedin: 'https://linkedin.com',
    accent: 'cobalt',
  },

  // Tier 4: Sponsorluk & Sosyal Medya Sorumluları (4 kişi)
  {
    id: 'ceren-cakici',
    tier: 4,
    name: 'Ceren Çakıcı',
    initials: 'CÇ',
    photo: '/team/ceren-cakici.jpg',
    photoPosition: 'center 38%',
    callsign: 'YK-08 // SPONSOR',
    role: { en: 'Sponsorship Coordinator', tr: 'Sponsorluk Sorumlusu' },
    github: 'https://github.com/muferobotics',
    linkedin: 'https://linkedin.com',
    accent: 'cobalt',
  },
  {
    id: 'gorkem-sisman',
    tier: 4,
    name: 'Görkem Şişman',
    initials: 'GŞ',
    photo: '/team/gorkem-sisman.jpg',
    photoPosition: 'center 25%',
    callsign: 'YK-09 // SPONSOR & MEDYA',
    role: { en: 'Sponsorship & Social Media Coordinator', tr: 'Sponsorluk ve Sosyal Medya Sorumlusu' },
    github: 'https://github.com/muferobotics',
    linkedin: 'https://linkedin.com',
    accent: 'cyan',
  },
  {
    id: 'berra-basciftci',
    tier: 4,
    name: 'Berra Başçiftçi',
    initials: 'BB',
    photo: '/team/berra-basciftci.jpg',
    photoPosition: 'center 28%',
    callsign: 'YK-10 // MEDYA',
    role: { en: 'Social Media Coordinator', tr: 'Sosyal Medya Sorumlusu' },
    github: 'https://github.com/muferobotics',
    linkedin: 'https://linkedin.com',
    accent: 'cobalt',
  },
  {
    id: 'bedrunnisa-ince',
    tier: 4,
    name: 'Bedrunnisa İnce',
    initials: 'Bİ',
    photo: '/team/bedrunnisa-ince.jpg',
    photoPosition: 'center 30%',
    callsign: 'YK-11 // MEDYA',
    role: { en: 'Social Media Coordinator', tr: 'Sosyal Medya Sorumlusu' },
    github: 'https://github.com/muferobotics',
    linkedin: 'https://linkedin.com',
    accent: 'cyan',
  },

  // Tier 5: Yönetim Kurulu Üyeleri (4 kişi)
  {
    id: 'meliksah-misirlioglu',
    tier: 5,
    name: 'Melikşah Mısırlıoğlu',
    initials: 'MM',
    photo: '/team/meliksah-misirlioglu.jpg',
    photoPosition: 'center 45%',
    callsign: 'YK-12 // ÜYE',
    role: { en: 'Board Member', tr: 'Yönetim Kurulu Üyesi' },
    github: 'https://github.com/muferobotics',
    linkedin: 'https://linkedin.com',
    accent: 'cobalt',
  },
  {
    id: 'kerim-ali-kahya',
    tier: 5,
    name: 'Kerim Ali Kahya',
    initials: 'KK',
    photo: '/team/kerim-ali-kahya.jpg',
    photoPosition: 'center 60%',
    callsign: 'YK-13 // ÜYE',
    role: { en: 'Board Member', tr: 'Yönetim Kurulu Üyesi' },
    github: 'https://github.com/muferobotics',
    linkedin: 'https://linkedin.com',
    accent: 'cyan',
  },
  {
    id: 'berke-yalaz',
    tier: 5,
    name: 'Berke Yalaz',
    initials: 'BY',
    photo: '/team/berke-yalaz.jpg',
    photoPosition: 'center 65%',
    callsign: 'YK-14 // ÜYE',
    role: { en: 'Board Member', tr: 'Yönetim Kurulu Üyesi' },
    github: 'https://github.com/muferobotics',
    linkedin: 'https://linkedin.com',
    accent: 'cobalt',
  },
  {
    id: 'omer-faruk-gunay',
    tier: 5,
    name: 'Ömer Faruk Günay',
    initials: 'ÖG',
    photo: '/team/omer-faruk-gunay.jpg',
    photoPosition: 'center 55%',
    callsign: 'YK-15 // ÜYE',
    role: { en: 'Board Member', tr: 'Yönetim Kurulu Üyesi' },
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
      en: '01 // WHAT WE DO',
      tr: '01 // FAALİYET ALANLARIMIZ',
    },
    title: {
      en: 'WE LEARN IN THE LAB, WE COMPETE IN THE FIELD',
      tr: 'ATÖLYEDE ÖĞRENİYOR, SAHADA YARIŞIYORUZ',
    },
    subtitle: {
      en: 'We turn theoretical engineering knowledge into reality — building every stage together from mechanical design to autonomous software.',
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
    rsvpFullName: { en: 'Full Name', tr: 'Ad Soyad' },
    rsvpEmail: { en: 'University Email', tr: 'Üniversite E-posta' },
    rsvpNamePlaceholder: { en: 'Your Full Name', tr: 'Adınız Soyadınız' },
    rsvpEmailPlaceholder: { en: 'name@marun.edu.tr', tr: 'ad.soyad@marun.edu.tr' },
    rsvpConfirm: { en: 'Confirm Seat', tr: 'Kaydı Onayla' },
    rsvpCancel: { en: 'Cancel', tr: 'İptal' },
    rsvpSuccessTitle: { en: 'RESERVATION CONFIRMED', tr: 'KAYIT ONAYLANDI' },
    rsvpSuccessBody: {
      en: 'Your lab pass & pre-workshop setup checklist have been queued for your student email.',
      tr: 'Laboratuvar giriş kartınız ve atölye öncesi kurulum rehberiniz öğrenci e-postanıza yönlendirildi.',
    },
    emptyCategory: {
      en: 'New events in this category will be announced soon.',
      tr: 'Bu kategoride yakında yeni etkinlikler duyurulacaktır.',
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
          title: 'Workshop & Equipment Access',
          desc: 'Access to workbenches, 3D printers, soldering stations, and prototyping tools at RTE Complex.',
        },
        {
          title: 'Prototyping & Component Support',
          desc: 'Access to microcontroller boards, DC & servo motors, motor drivers, and basic sensor kits for hands-on projects.',
        },
        {
          title: 'Competition Travel & Sponsorship',
          desc: 'Backed logistics and registration support for TEKNOFEST, ODTÜ Robot Günleri, and İZTECH Robolig.',
        },
        {
          title: 'Peer & Alumni Mentorship',
          desc: 'Project reviews, circuit & design feedback, and career guidance from senior leads and alumni in engineering.',
        },
      ],
      tr: [
        {
          title: 'Atölye & Ekipman Erişimi',
          desc: 'RTE Külliyesi’nde 3D yazıcı, lehimleme istasyonları ve prototipleme tezgahlarına erişim.',
        },
        {
          title: 'Prototipleme & Komponent Desteği',
          desc: 'Mikrodenetleyici kartları, DC ve servo motorlar, motor sürücüler ile temel sensör kitlerine erişim.',
        },
        {
          title: 'Yarışma Ulaşım & Sponsorluk',
          desc: 'TEKNOFEST, ODTÜ Robot Günleri ve İZTECH Robolig yarışmaları için lojistik ve kayıt desteği.',
        },
        {
          title: 'Kıdemli & Mezun Mentorluğu',
          desc: 'Proje incelemeleri, devre ve tasarım geri bildirimleri ile sektördeki mezunlardan kariyer rehberliği.',
        },
      ],
    },
    esksTag: { en: 'OFFICIAL PORTAL // MARMARA ESKS', tr: 'RESMİ PORTAL // MARMARA ESKS' },
    esksTitle: { en: 'Join via Marmara University ESKS', tr: 'Marmara Üniversitesi ESKS ile Kulübe Katıl' },
    esksDesc: {
      en: 'Official club memberships are processed through the Marmara University Student Clubs System (ESKS). Click the button below to complete your MUFE Robotics membership application directly on the university portal.',
      tr: 'Resmi kulüp üyelik başvuruları Marmara Üniversitesi Öğrenci Kulüpleri Sistemi (ESKS) üzerinden alınmaktadır. Aşağıdaki butona tıklayarak MUFE Robotics üyelik başvurunuzu doğrudan üniversite portalından tamamlayabilirsiniz.',
    },
    esksSteps: {
      en: [
        'Sign in with your Marmara University student credentials on ESKS.',
        'Select "Robotik Kulübü" from the club list.',
        'Submit your membership request — once approved by our coordinators, your membership is active.',
      ],
      tr: [
        'Marmara Üniversitesi öğrenci bilgilerinizle ESKS sistemine giriş yapın.',
        'Kulüp listesinden "Robotik Kulübü" seçeneğini seçin.',
        'Üyelik talebinizi gönderin — başvurunuz onaylandığında kulüp üyeliğiniz aktif hale gelir.',
      ],
    },
    esksBtn: { en: 'Join the Club (ESKS)', tr: 'Kulübe Katıl (ESKS)' },
    esksNote: {
      en: 'Opens esks.marmara.edu.tr in a new tab',
      tr: 'esks.marmara.edu.tr adresini yeni sekmede açar',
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
