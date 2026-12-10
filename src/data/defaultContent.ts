import type { PrivateProfile, SiteContent } from '../types/portfolio';

export const DEFAULT_SITE_CONTENT: SiteContent = {
  version: 1,
  brand: {
    en: 'Niloy.',
    bn: 'নিলয়.',
  },
  hero: {
    greeting: {
      en: "HELLO, I'M",
      bn: 'হ্যালো, আমি',
    },
    name: {
      en: 'Gupykanta Nandi Niloy',
      bn: 'গোপীকান্ত নন্দী নিলয়',
    },
    headlinePrefix: {
      en: 'A DVM Student Who Cares About',
      bn: 'একজন ডিভিএম শিক্ষার্থী, যিনি যত্নশীল',
    },
    headlineAccent: {
      en: 'Animal Health',
      bn: 'প্রাণিস্বাস্থ্য ও কল্যাণে',
    },
    headlineSuffix: {
      en: '',
      bn: '',
    },
    bio: {
      en: 'I am Gupykanta Nandi Niloy, a first-year DVM student at Gazipur Agricultural University. I love teaching and want to work for the health of animals. Believing in human awareness and a non-communal spirit, I aspire to be a good veterinarian and teacher.',
      bn: 'আমি গোপীকান্ত নন্দী নিলয়। গাজীপুর কৃষি বিশ্ববিদ্যালয়ে DVM প্রথম বর্ষে পড়ছি। পড়াতে ভালোবাসি, আর প্রাণীদের সুস্থতা নিয়ে কাজ করতে চাই। মানবসচেতনতা ও অসাম্প্রদায়িক চেতনায় বিশ্বাস রেখে আমি একজন ভালো পশুচিকিৎসক ও শিক্ষক হতে চাই।',
    },
    ctaPrimary: {
      en: 'My Journey',
      bn: 'আমার পথচলা',
    },
    ctaSecondary: {
      en: 'Contact',
      bn: 'যোগাযোগ',
    },
    badgeExperienceTitle: {
      en: '2 Years',
      bn: '২ বছরের',
    },
    badgeExperienceSub: {
      en: 'Teaching Experience',
      bn: 'শিক্ষার্থী পড়ানোর অভিজ্ঞতা',
    },
    badgeYearTitle: {
      en: 'DVM 1st Year',
      bn: 'ডিভিএম ১ম বর্ষ',
    },
    badgeYearSub: {
      en: 'GAU · Session 2025-26',
      bn: 'গাজীপুর কৃষি বিশ্ববিদ্যালয় · ২০২৫-২৬',
    },
    showBadges: true,
    photoId: '',
    defaultPhotoUrl: '/assets/aistudio/file_00000000cd4881faa55299f32a914acc_e095e323.png',
  },
  notes: {
    note1: {
      en: 'Care for every life',
      bn: 'প্রতিটি প্রাণের প্রতি যত্ন',
    },
    showNote1: true,
    note2: {
      en: 'Learn, Teach, Serve',
      bn: 'শিখুন, শেখান, সেবা করুন',
    },
    showNote2: true,
  },
  about: {
    kicker: {
      en: 'ABOUT ME',
      bn: 'আমার সম্পর্কে',
    },
    heading: {
      en: 'Student · Animal Health Improver',
      bn: 'শিক্ষার্থী · প্রাণিস্বাস্থ্য উন্নয়নকর্মী',
    },
    bio: {
      en: 'I am Gupykanta Nandi Niloy (Gupykanta), from Muktagacha, Mymensingh. Currently studying in the 1st year of Doctor of Veterinary Medicine (DVM) at Gazipur Agricultural University (Session 2025-26). Along with my studies, I have 2 years of experience teaching students and love creative experiments.',
      bn: 'আমি গোপীকান্ত নন্দী নিলয় (ডাকনাম: গোপীকান্ত), মুক্তাগাছা, ময়মনসিংহ থেকে। বর্তমানে গাজীপুর কৃষি বিশ্ববিদ্যালয়ে ডক্টর অব ভেটেরিনারি মেডিসিন (DVM) প্রথম বর্ষে (সেশন ২০২৫-২৬) অধ্যয়ন করছি। পড়াশোনার পাশাপাশি ২ বছর শিক্ষার্থী পড়ানোর অভিজ্ঞতা রয়েছে এবং নতুন কিছু তৈরির চেষ্টা করতে ভালোবাসি।',
    },
    goalLabel: {
      en: 'My Goal & Values',
      bn: 'আমার লক্ষ্য ও মূল্যবোধ',
    },
    goal: {
      en: 'To be a teacher and a veterinarian — working to improve animal health while believing in human awareness and a non-communal spirit.',
      bn: 'একজন শিক্ষক ও পশুচিকিৎসক হওয়া — মানবসচেতনতা ও অসাম্প্রদায়িক চেতনায় বিশ্বাস রেখে প্রাণিস্বাস্থ্য উন্নয়নে কাজ করা।',
    },
    identity: {
      en: 'Student · Animal Health Improver',
      bn: 'শিক্ষার্থী · প্রাণিস্বাস্থ্য উন্নয়নকর্মী',
    },
    values: {
      en: 'Human awareness · Non-communal spirit',
      bn: 'মানবসচেতনতা · অসাম্প্রদায়িক চেতনা',
    },
    siblings: {
      en: 'Me and my sister',
      bn: 'আমি ও আমার বোন',
    },
    publicAddress: {
      en: 'Muktagacha, Mymensingh',
      bn: 'মুক্তাগাছা, ময়মনসিংহ',
    },
    photoId: '',
    defaultPhotoUrl: '/assets/aistudio/file_000000007c80820c8b9f1a4d5ef20bbe_e0630767.png',
    visible: true,
    facts: [
      {
        id: 'fact-hsc',
        value: { en: 'GPA 5.00', bn: 'জিপিএ ৫.০০' },
        label: { en: 'HSC 2025 · Mymensingh Board', bn: 'এইচএসসি ২০২৫ · ময়মনসিংহ বোর্ড' },
        icon: 'award',
        tone: 'mint',
        visible: true,
      },
      {
        id: 'fact-ssc',
        value: { en: 'GPA 5.00', bn: 'জিপিএ ৫.০০' },
        label: { en: 'SSC 2023 · Mymensingh Board', bn: 'এসএসসি ২০২৩ · ময়মনসিংহ বোর্ড' },
        icon: 'graduationCap',
        tone: 'blush',
        visible: true,
      },
      {
        id: 'fact-teaching',
        value: { en: '2 Years', bn: '২ বছর' },
        label: { en: 'Teaching Students', bn: 'শিক্ষার্থী পড়ানোর অভিজ্ঞতা' },
        icon: 'bookOpen',
        tone: 'peach',
        visible: true,
      },
    ],
  },
  whatIDo: {
    kicker: {
      en: 'WHAT I DO',
      bn: 'আমি যা করি',
    },
    heading: {
      en: 'Studies, Teaching & Values',
      bn: 'পড়াশোনা, শিক্ষাদান ও মূল্যবোধ',
    },
    visible: true,
    items: [
      {
        id: 'do-vet',
        title: {
          en: 'Studying Veterinary Medicine',
          bn: 'ভেটেরিনারি মেডিসিন অধ্যয়ন',
        },
        description: {
          en: 'Doctor of Veterinary Medicine (DVM) — ongoing 1st year student at Gazipur Agricultural University (Session 2025-26).',
          bn: 'গাজীপুর কৃষি বিশ্ববিদ্যালয়ের ভেটেরিনারি মেডিসিন অ্যান্ড অ্যানিম্যাল সায়েন্স অনুষদে DVM (সেশন ২০২৫-২৬, ১ম বর্ষ) অধ্যয়ন।',
        },
        icon: 'stethoscope',
        tone: 'peach',
        visible: true,
      },
      {
        id: 'do-teach',
        title: {
          en: 'Teaching Students',
          bn: 'শিক্ষার্থীদের পড়ানো',
        },
        description: {
          en: '2 years of experience teaching students with patience and clarity, alongside creative experiments to make learning engaging.',
          bn: '২ বছর শিক্ষার্থী পড়ানোর অভিজ্ঞতা এবং নতুন কিছু তৈরির চেষ্টার মাধ্যমে শিক্ষার্থীদের সহজভাবে বিজ্ঞান বোঝানো।',
        },
        icon: 'bookOpen',
        tone: 'sky',
        visible: true,
      },
      {
        id: 'do-animal',
        title: {
          en: 'Animal Health',
          bn: 'প্রাণিস্বাস্থ্য উন্নয়ন',
        },
        description: {
          en: 'Working to improve animal health and aspiring to serve compassionately as a veterinarian.',
          bn: 'প্রাণিস্বাস্থ্য উন্নয়নে কাজ করার চেষ্টা এবং একজন মানবিক পশুচিকিৎসক হিসেবে সেবা দেওয়ার লক্ষ্য।',
        },
        icon: 'heartPulse',
        tone: 'mint',
        visible: true,
      },
      {
        id: 'do-awareness',
        title: {
          en: 'Human Awareness',
          bn: 'মানবসচেতনতা ও চেতনা',
        },
        description: {
          en: 'Believing in human awareness and a non-communal spirit for a kinder, more thoughtful society.',
          bn: 'মানবসচেতনতা ও অসাম্প্রদায়িক চেতনায় বিশ্বাস রেখে একটি সহমর্মী সমাজ গড়ার প্রচেষ্টা।',
        },
        icon: 'megaphone',
        tone: 'blush',
        visible: true,
      },
    ],
  },
  journey: {
    kicker: {
      en: 'MY JOURNEY',
      bn: 'আমার পথচলা',
    },
    heading: {
      en: 'Education Timeline',
      bn: 'শিক্ষাজীবনের পথচলা',
    },
    visible: true,
    items: [
      {
        id: 'journey-gau',
        title: {
          en: 'Gazipur Agricultural University (GAU)',
          bn: 'গাজীপুর কৃষি বিশ্ববিদ্যালয় (GAU)',
        },
        subtitle: {
          en: 'Faculty of Veterinary Medicine and Animal Science · DVM (ongoing)',
          bn: 'ভেটেরিনারি মেডিসিন অ্যান্ড অ্যানিম্যাল সায়েন্স অনুষদ · DVM (চলমান)',
        },
        period: {
          en: 'Session 2025-26 · 1st Year',
          bn: 'সেশন ২০২৫-২৬ · ১ম বর্ষ',
        },
        description: {
          en: 'Established 1998 · Location: Salna, Gazipur · Official website: gau.edu.bd',
          bn: 'স্থাপিত: ১৯৯৮ · অবস্থান: সালনা, গাজীপুর · ওয়েবসাইট: gau.edu.bd',
        },
        tag: {
          en: 'University',
          bn: 'বিশ্ববিদ্যালয়',
        },
        photoId: '',
        defaultPhotoUrl: '/assets/aistudio/images__4__67256f8d.jpeg',
        imageFit: 'cover',
        websiteUrl: 'https://gau.edu.bd',
        tone: 'mint',
        fallbackArt: 'gau',
        visible: true,
      },
      {
        id: 'journey-college',
        title: {
          en: 'Shahid Smrity Govt College, Muktagacha',
          bn: 'শহীদ স্মৃতি সরকারি কলেজ, মুক্তাগাছা',
        },
        subtitle: {
          en: 'HSC · Mymensingh Board · GPA 5.00',
          bn: 'এইচএসসি · ময়মনসিংহ বোর্ড · জিপিএ ৫.০০',
        },
        period: {
          en: 'Passing Year 2025',
          bn: 'পাসের সাল ২০২৫',
        },
        description: {
          en: 'College established: 1967 · Muktagacha, Mymensingh.',
          bn: 'কলেজ স্থাপিত: ১৯৬৭ · মুক্তাগাছা, ময়মনসিংহ।',
        },
        tag: {
          en: 'College',
          bn: 'কলেজ',
        },
        photoId: '',
        defaultPhotoUrl: '/assets/aistudio/1796812921062_6f2823d7.jpg',
        imageFit: 'contain-white',
        tone: 'sky',
        fallbackArt: 'college',
        visible: true,
      },
      {
        id: 'journey-school',
        title: {
          en: 'Jhanka Bazar High School',
          bn: 'ঝনকা বাজার উচ্চ বিদ্যালয়',
        },
        subtitle: {
          en: 'SSC · Mymensingh Board · GPA 5.00',
          bn: 'এসএসসি · ময়মনসিংহ বোর্ড · জিপিএ ৫.০০',
        },
        period: {
          en: 'Passing Year 2023',
          bn: 'পাসের সাল ২০২৩',
        },
        description: {
          en: 'Completed Secondary School Certificate (SSC) under Mymensingh Board with GPA 5.00.',
          bn: 'ময়মনসিংহ বোর্ডের অধীনে জিপিএ ৫.০০ অর্জন করে মাধ্যমিক (এসএসসি) সম্পন্ন।',
        },
        tag: {
          en: 'School',
          bn: 'স্কুল',
        },
        photoId: '',
        defaultPhotoUrl: '/assets/aistudio/1796813079867_28e0883d.jpg',
        imageFit: 'cover',
        tone: 'peach',
        fallbackArt: 'school',
        visible: true,
      },
    ],
  },
  hobbies: {
    kicker: {
      en: 'LIFE & HOBBIES',
      bn: 'জীবন ও শখ',
    },
    heading: {
      en: 'Things I Enjoy',
      bn: 'অবসর ও শখসমূহ',
    },
    visible: true,
    items: [
      {
        id: 'hobby-music',
        title: {
          en: 'Listening to Music',
          bn: 'গান শোনা',
        },
        description: {
          en: 'Relaxing with calm melodies and favorite songs during quiet study breaks.',
          bn: 'পড়াশোনার বিরতিতে প্রিয় সুর ও গান শুনে মনকে সতেজ রাখা।',
        },
        icon: 'music',
        tone: 'peach',
        photoId: '',
        visible: true,
      },
      {
        id: 'hobby-gaming',
        title: {
          en: 'Gaming',
          bn: 'গেম খেলা',
        },
        description: {
          en: 'Enjoying strategic and recreational games in free time.',
          bn: 'অবসর সময়ে বিনোদন ও কৌশলগত গেম খেলা।',
        },
        icon: 'gamepad',
        tone: 'sky',
        photoId: '',
        visible: true,
      },
      {
        id: 'hobby-travel',
        title: {
          en: 'Travelling with Loved Ones',
          bn: 'প্রিয় মানুষদের সাথে ঘুরতে যাওয়া',
        },
        description: {
          en: 'Travelling, especially with loved ones, to explore new places and share memories.',
          bn: 'বিশেষ করে প্রিয় মানুষদের সাথে নতুন জায়গায় ঘুরতে যাওয়া ও সুন্দর সময় কাটানো।',
        },
        icon: 'plane',
        tone: 'mint',
        photoId: '',
        visible: true,
      },
      {
        id: 'hobby-dance',
        title: {
          en: 'Watching Dance',
          bn: 'নৃত্য দেখা',
        },
        description: {
          en: 'Appreciating expressive dance performances and cultural artistry.',
          bn: 'সাংস্কৃতিক অনুষ্ঠান ও ছন্দময় নৃত্য উপভোগ করা।',
        },
        icon: 'sparkles',
        tone: 'blush',
        photoId: '',
        visible: true,
      },
    ],
  },
  gallery: {
    kicker: {
      en: 'MOMENTS & GALLERY',
      bn: 'মুহূর্ত ও গ্যালারি',
    },
    heading: {
      en: 'Portraits & Memories',
      bn: 'ছবি ও স্মৃতি',
    },
    subtitle: {
      en: 'Selected personal portraits and moments.',
      bn: 'নির্বাচিত ব্যক্তিগত ছবি ও মুহূর্তসমূহ।',
    },
    visible: true,
    items: [
      {
        id: 'gal-formal',
        title: {
          en: 'Formal Portrait',
          bn: 'ফর্মাল পোর্ট্রেট',
        },
        caption: {
          en: 'Gupykanta Nandi Niloy',
          bn: 'গোপীকান্ত নন্দী নিলয়',
        },
        category: {
          en: 'Portrait',
          bn: 'পোর্ট্রেট',
        },
        photoId: '',
        defaultPhotoUrl: '/assets/aistudio/file_000000007c80820c8b9f1a4d5ef20bbe_e0630767.png',
        visible: true,
      },
      {
        id: 'gal-casual',
        title: {
          en: 'Calm Afternoon',
          bn: 'স্নিগ্ধ বিকেল',
        },
        caption: {
          en: 'Gupykanta Nandi Niloy',
          bn: 'গোপীকান্ত নন্দী নিলয়',
        },
        category: {
          en: 'Portrait',
          bn: 'পোর্ট্রেট',
        },
        photoId: '',
        defaultPhotoUrl: '/assets/aistudio/file_00000000cd4881faa55299f32a914acc_e095e323.png',
        visible: true,
      },
      {
        id: 'gal-campus-walk',
        title: {
          en: 'Student Life',
          bn: 'শিক্ষার্থী জীবন',
        },
        caption: {
          en: 'Everyday student moments',
          bn: 'দৈনন্দিন শিক্ষার্থী জীবনের মুহূর্ত',
        },
        category: {
          en: 'Moments',
          bn: 'মুহূর্ত',
        },
        photoId: '',
        defaultPhotoUrl: '/assets/aistudio/IMG_20260310_162057_de6325a5.png',
        visible: true,
      },
    ],
  },
  connect: {
    kicker: {
      en: "LET'S CONNECT",
      bn: 'চলুন যুক্ত হই',
    },
    heading: {
      en: 'Let’s Connect',
      bn: 'চলুন যুক্ত হই',
    },
    subtitle: {
      en: 'Reach out via call, WhatsApp, Telegram, social profiles, or send a direct message.',
      bn: 'কল, হোয়াটসঅ্যাপ, টেলিগ্রাম, সোশ্যাল প্রোফাইল অথবা সরাসরি বার্তার মাধ্যমে যোগাযোগ করুন।',
    },
    buttonText: {
      en: 'Contact me',
      bn: 'যোগাযোগ করুন',
    },
    visible: true,
  },
  contact: {
    heading: {
      en: 'Get in Touch',
      bn: 'যোগাযোগ করুন',
    },
    subtitle: {
      en: 'Connect by phone, WhatsApp, Telegram, social media, or send a direct message below.',
      bn: 'ফোন, হোয়াটসঅ্যাপ, টেলিগ্রাম, সোশ্যাল মিডিয়া অথবা নিচের ফর্মের মাধ্যমে বার্তা পাঠান।',
    },
    email: '',
    phone: '+8801316313221',
    university: {
      en: 'Gazipur Agricultural University (GAU) · Salna, Gazipur',
      bn: 'গাজীপুর কৃষি বিশ্ববিদ্যালয় (GAU) · সালনা, গাজীপুর',
    },
    location: {
      en: 'Muktagacha, Mymensingh',
      bn: 'মুক্তাগাছা, ময়মনসিংহ',
    },
    availability: {
      en: 'DVM 1st Year Student · Teaching & Animal Health',
      bn: 'ডিভিএম ১ম বর্ষ · শিক্ষাদান ও প্রাণিস্বাস্থ্য',
    },
    showEmail: false,
    showPhone: true,
    showLocation: true,
  },
  socials: [
    {
      id: 'social-phone',
      platform: 'phone',
      label: { en: 'Call', bn: 'কল' },
      url: 'tel:+8801316313221',
      visible: true,
    },
    {
      id: 'social-whatsapp',
      platform: 'whatsapp',
      label: { en: 'WhatsApp', bn: 'হোয়াটসঅ্যাপ' },
      url: 'https://wa.me/8801316313221',
      visible: true,
    },
    {
      id: 'social-telegram',
      platform: 'telegram',
      label: { en: 'Telegram', bn: 'টেলিগ্রাম' },
      url: 'https://t.me/+8801316313221',
      visible: true,
    },
    {
      id: 'social-facebook',
      platform: 'facebook',
      label: { en: 'Facebook', bn: 'ফেসবুক' },
      url: 'https://www.facebook.com/profile.php?id=61586359082322',
      visible: true,
    },
    {
      id: 'social-instagram',
      platform: 'instagram',
      label: { en: 'Instagram', bn: 'ইনস্টাগ্রাম' },
      url: 'https://www.instagram.com/gupykantanandiniloy',
      visible: true,
    },
  ],
  footer: {
    motto: {
      en: 'Care for every life · Learn, Teach, Serve.',
      bn: 'প্রতিটি প্রাণের প্রতি যত্ন · শিখুন, শেখান, সেবা করুন।',
    },
    copyright: {
      en: '© 2026 Gupykanta Nandi Niloy. All rights reserved.',
      bn: '© ২০২৬ গোপীকান্ত নন্দী নিলয়। সর্বস্বত্ব সংরক্ষিত।',
    },
  },
  publishedPersonal: {},
};

export const EMPTY_PRIVATE_PROFILE: PrivateProfile = {
  dob: { en: '', bn: '' },
  village: { en: '', bn: '' },
  fatherName: { en: '', bn: '' },
  motherName: { en: '', bn: '' },
  publishDob: false,
  publishVillage: false,
  publishParents: false,
};
