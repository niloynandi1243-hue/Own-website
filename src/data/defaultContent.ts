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
      bn: 'নমস্কার ও শুভেচ্ছা, আমি',
    },
    name: {
      en: 'Gupykanta Nandi Niloy',
      bn: 'গোপীকান্ত নন্দী নিলয়',
    },
    headlinePrefix: {
      en: 'A DVM Student Who Cares Deeply About',
      bn: 'একজন ডিভিএম শিক্ষার্থী, যার পথচলা',
    },
    headlineAccent: {
      en: 'Animal Health & Learning',
      bn: 'প্রাণিস্বাস্থ্য ও শিক্ষার কল্যাণে',
    },
    headlineSuffix: {
      en: '',
      bn: '',
    },
    bio: {
      en: 'Fondly called Niloy or Gupykanta, I grew up in Muktagacha, Mymensingh and am now a 1st-year undergraduate student of Doctor of Veterinary Medicine (DVM) at Gazipur Agricultural University (Session 2025-26). Alongside my studies, I bring 2 years of experience teaching younger students—guided by human awareness, a non-communal spirit, and the dream of becoming a compassionate veterinarian and teacher.',
      bn: 'সবার কাছে ‘নিলয়’ বা ‘গোপীকান্ত’ নামেই পরিচিত। ময়মনসিংহের মুক্তাগাছায় বেড়ে ওঠা, আর বর্তমানে গাজীপুর কৃষি বিশ্ববিদ্যালয়ে ডক্টর অব ভেটেরিনারি মেডিসিন (DVM)-এর ১ম বর্ষের (সেশন ২০২৫-২৬) একজন শিক্ষার্থী। নিজের পড়াশোনার পাশাপাশি দুই বছর ধরে শিক্ষার্থীদের পড়ানোর অভিজ্ঞতা রয়েছে আমার। মানবসচেতনতা ও অসাম্প্রদায়িক চেতনাকে হৃদয়ে ধারণ করে ভবিষ্যতে একজন মানবিক পশুচিকিৎসক ও আদর্শ শিক্ষক হয়ে ওঠাই আমার স্বপ্ন।',
    },
    ctaPrimary: {
      en: 'About Me',
      bn: 'আমার সম্পর্কে',
    },
    ctaSecondary: {
      en: 'Contact me',
      bn: 'যোগাযোগ করুন',
    },
    badgeExperienceTitle: {
      en: '2 Years',
      bn: '২ বছরের',
    },
    badgeExperienceSub: {
      en: 'Teaching Students',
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
      en: 'A Heart for Healing, A Mind for Teaching',
      bn: 'প্রাণীদের প্রতি মমতা আর শেখানোর ভালোবাসা',
    },
    bio: {
      en: 'I am Gupykanta Nandi Niloy—most people know me simply as Niloy or Gupykanta. Born and raised in Muktagacha, Mymensingh, I completed my SSC in 2023 and HSC in 2025 with GPA 5.00 in both board exams. Today, I am pursuing my undergraduate degree in Doctor of Veterinary Medicine (DVM, 1st Year, Session 2025-26) at Gazipur Agricultural University in Salna, Gazipur. Alongside my studies, I have spent 2 meaningful years mentoring and teaching younger students, and I genuinely enjoy creative experiments that turn curiosity into understanding.',
      bn: 'আমি গোপীকান্ত নন্দী নিলয়—পরিচিতজনদের কাছে নিলয় বা গোপীকান্ত নামেই প্রিয়। আমার শৈশব ও বেড়ে ওঠা ময়মনসিংহ জেলার মুক্তাগাছায়; সেখান থেকেই ২০২৩ সালে এসএসসি এবং ২০২৫ সালে এইচএসসি উভয় পরীক্ষায় জিপিএ ৫.০০ অর্জন করি। বর্তমানে আমি গাজীপুরের সালনায় অবস্থিত গাজীপুর কৃষি বিশ্ববিদ্যালয়ে ডক্টর অব ভেটেরিনারি মেডিসিন (DVM) বিষয়ের ১ম বর্ষে (সেশন ২০২৫-২৬) অধ্যয়ন করছি। নিজের পড়াশোনার পাশাপাশি গত ২ বছর ধরে শিক্ষার্থীদের পড়ানোর আনন্দময় অভিজ্ঞতা রয়েছে আমার, আর নতুন কিছু উদ্ভাবন বা সৃজনশীল পরীক্ষা-নিরীক্ষা করতে আমি ভীষণ ভালোবাসি।',
    },
    goalLabel: {
      en: 'My Aspiration & Guiding Values',
      bn: 'আমার লক্ষ্য ও জীবনের মূল্যবোধ',
    },
    goal: {
      en: 'As a current 1st-year veterinary student, I am preparing step by step to become both a caring veterinarian who works for animal health and a teacher who inspires clarity—always anchored in human awareness and a non-communal spirit.',
      bn: 'একজন ১ম বর্ষের ভেটেরিনারি শিক্ষার্থী হিসেবে আমি নিজেকে তিলে তিলে গড়ে তুলছি—যেন ভবিষ্যতে একজন মানবিক পশুচিকিৎসক হয়ে অবলা প্রাণীদের সুস্থতায় কাজ করতে পারি এবং একজন শিক্ষক হিসেবে মানুষের মাঝে জ্ঞান ও মানবিকতার আলো ছড়িয়ে দিতে পারি। মানবসচেতনতা ও অসাম্প্রদায়িক চেতনাই আমার পথচলার মূল প্রেরণা।',
    },
    identity: {
      en: 'DVM 1st Year Student · Aspiring Veterinarian & Teacher',
      bn: 'ডিভিএম ১ম বর্ষের শিক্ষার্থী · ভবিষ্যৎ পশুচিকিৎসক ও শিক্ষক',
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
        label: {
          en: 'HSC 2025 · Shahid Smrity Govt College (Mymensingh Board)',
          bn: 'এইচএসসি ২০২৫ · শহীদ স্মৃতি সরকারি কলেজ (ময়মনসিংহ বোর্ড)',
        },
        icon: 'award',
        tone: 'mint',
        visible: true,
      },
      {
        id: 'fact-ssc',
        value: { en: 'GPA 5.00', bn: 'জিপিএ ৫.০০' },
        label: {
          en: 'SSC 2023 · Jhanka Bazar High School (Mymensingh Board)',
          bn: 'এসএসসি ২০২৩ · ঝনকা বাজার উচ্চ বিদ্যালয় (ময়মনসিংহ বোর্ড)',
        },
        icon: 'graduationCap',
        tone: 'blush',
        visible: true,
      },
      {
        id: 'fact-teaching',
        value: { en: '2 Years', bn: '২ বছর' },
        label: {
          en: 'Teaching & Mentoring Students Alongside Studies',
          bn: 'পড়াশোনার পাশাপাশি শিক্ষার্থী পড়ানোর অভিজ্ঞতা',
        },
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
      en: 'Studies, Teaching & Purpose',
      bn: 'পড়াশোনা, শিক্ষাদান ও মানবিক মূল্যবোধ',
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
          en: 'Currently a 1st-year student in the Doctor of Veterinary Medicine (DVM) program at Gazipur Agricultural University (Session 2025-26), learning the foundations of animal biology, care, and medical science.',
          bn: 'গাজীপুর কৃষি বিশ্ববিদ্যালয়ের ভেটেরিনারি মেডিসিন অ্যান্ড অ্যানিম্যাল সায়েন্স অনুষদে DVM ১ম বর্ষে (সেশন ২০২৫-২৬) পড়াশোনা করছি—যেখানে প্রাণিজগতের বিজ্ঞান, চিকিৎসা ও পরিচর্যার মৌলিক জ্ঞান অর্জন করছি।',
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
          en: 'Over the past 2 years alongside my own studies, I have taught and mentored younger students—combining patience, clear explanations, and creative experiments so difficult topics feel simple and exciting.',
          bn: 'নিজের পড়াশোনার পাশাপাশি গত ২ বছর ধরে শিক্ষার্থীদের পড়াচ্ছি। ধৈর্য, সহজ ব্যাখ্যা আর নতুন কিছু উদ্ভাবনের আনন্দের মধ্য দিয়ে জটিল বিষয়গুলোকে প্রাণবন্ত করে তোলাই আমার প্রচেষ্টা।',
        },
        icon: 'bookOpen',
        tone: 'sky',
        visible: true,
      },
      {
        id: 'do-animal',
        title: {
          en: 'Working Toward Animal Health',
          bn: 'প্রাণিস্বাস্থ্য ও কল্যাণ ভাবনা',
        },
        description: {
          en: 'Animals feel pain and affection just as deeply as we do, yet cannot speak for themselves. My goal is to dedicate my veterinary education to improving animal health and compassionate care.',
          bn: 'নীরব প্রাণীগুলো মানুষের মতোই অনুভব করে, শুধু মুখ ফুটে বলতে পারে না। তাই আমার ভেটেরিনারি শিক্ষাকে কাজে লাগিয়ে ভবিষ্যতে প্রাণিস্বাস্থ্য উন্নয়ন ও মানবিক সেবায় নিজেকে নিয়োজিত করতে চাই।',
        },
        icon: 'heartPulse',
        tone: 'mint',
        visible: true,
      },
      {
        id: 'do-awareness',
        title: {
          en: 'Human Awareness & Non-Communal Spirit',
          bn: 'মানবসচেতনতা ও অসাম্প্রদায়িক চেতনা',
        },
        description: {
          en: 'True education begins with empathy. Beyond classrooms, I stand for human awareness, mutual respect, and a non-communal spirit where kindness connects everyone.',
          bn: 'প্রকৃত শিক্ষা মানুষকে সহমর্মী করে তোলে। শ্রেণিকক্ষের বাইরেও আমি মানবসচেতনতা, পারস্পরিক শ্রদ্ধা ও অসাম্প্রদায়িক চেতনায় বিশ্বাসী—যেখানে মানুষে মানুষে ভালোবাসাই সবচেয়ে বড় পরিচয়।',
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
      en: 'From Muktagacha to GAU',
      bn: 'মুক্তাগাছা থেকে গাজীপুর কৃষি বিশ্ববিদ্যালয়',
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
          en: 'Faculty of Veterinary Medicine and Animal Science · DVM (Ongoing)',
          bn: 'ভেটেরিনারি মেডিসিন অ্যান্ড অ্যানিম্যাল সায়েন্স অনুষদ · DVM (চলমান)',
        },
        period: {
          en: 'Session 2025-26 · 1st Year Student',
          bn: 'সেশন ২০২৫-২৬ · ১ম বর্ষের শিক্ষার্থী',
        },
        description: {
          en: 'Where my dream of serving animal health takes shape. Established in 1998 at Salna, Gazipur (gau.edu.bd), GAU is my current academic home as a 1st-year DVM undergraduate student.',
          bn: 'প্রাণিস্বাস্থ্য সেবার স্বপ্ন যেখানে বাস্তব রূপ পাচ্ছে। ১৯৯৮ সালে গাজীপুরের সালনায় প্রতিষ্ঠিত এই বিশ্ববিদ্যালয়ে (gau.edu.bd) আমি বর্তমানে DVM ১ম বর্ষে অধ্যয়ন করছি।',
        },
        tag: {
          en: 'Current University',
          bn: 'বর্তমান বিশ্ববিদ্যালয়',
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
          en: 'Founded in 1967 in my hometown Muktagacha, Mymensingh. Here I completed my Higher Secondary Certificate (HSC) under Mymensingh Board in 2025 with GPA 5.00 while continuing to teach younger learners.',
          bn: 'আমার নিজের শহর ময়মনসিংহের মুক্তাগাছায় ১৯৬৭ সালে প্রতিষ্ঠিত ঐতিহ্যবাহী এই কলেজ থেকেই ২০২৫ সালে ময়মনসিংহ বোর্ডের অধীনে এইচএসসি পরীক্ষায় জিপিএ ৫.০০ অর্জন করি।',
        },
        tag: {
          en: 'College (HSC)',
          bn: 'কলেজ (এইচএসসি)',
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
          en: 'The cherished school where my curiosity, love for science, and joy in helping classmates learn first began—graduating with GPA 5.00 in SSC 2023 under Mymensingh Board.',
          bn: 'যে স্কুলের আঙিনায় আমার কৌতূহল, বিজ্ঞানপ্রেম এবং সহপাঠীদের বোঝানোর আনন্দের শুরু—২০২৩ সালে ময়মনসিংহ বোর্ডের অধীনে এসএসসি পরীক্ষায় জিপিএ ৫.০০ নিয়ে এখান থেকেই মাধ্যমিক সম্পন্ন করি।',
        },
        tag: {
          en: 'School (SSC)',
          bn: 'স্কুল (এসএসসি)',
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
      en: 'Little Joys Outside the Classroom',
      bn: 'পড়াশোনার বাইরের আনন্দময় মুহূর্ত',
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
          en: 'After long lectures and study hours, gentle melodies refresh my thoughts and bring quiet peace.',
          bn: 'দীর্ঘ ক্লাস ও পড়াশোনার ব্যস্ততার পর মনের ক্লান্তি দূর করতে প্রিয় গান আর সুর আমার সবচেয়ে বড় প্রশান্তি।',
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
          en: 'A fun way to unwind, sharpen focus, and enjoy friendly strategic challenges in my free time.',
          bn: 'অবসর সময়ে মন সতেজ রাখতে এবং কৌশল ও মনোযোগ ঝালিয়ে নিতে গেম খেলতে ভালোবাসি।',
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
          bn: 'প্রিয় মানুষদের সাথে ভ্রমণ',
        },
        description: {
          en: 'Every journey feels warmer when shared with family and loved ones—discovering open roads and simple memories.',
          bn: 'নতুন পথ দেখা আর প্রকৃতির কাছাকাছি যাওয়া আরও সুন্দর হয়ে ওঠে যখন পাশে থাকেন প্রিয় মানুষেরা।',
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
          bn: 'নৃত্য উপভোগ করা',
        },
        description: {
          en: 'I love watching expressive dance performances and admiring the grace, rhythm, and storytelling of cultural art.',
          bn: 'শিল্প, ছন্দ ও অনুভূতির অপূর্ব মেলবন্ধন—তাই সাংস্কৃতিক অনুষ্ঠান ও সুন্দর নৃত্য দেখতে আমার ভীষণ ভালো লাগে।',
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
      bn: 'ছবি ও স্মৃতির অ্যালবাম',
    },
    subtitle: {
      en: 'Selected personal portraits and moments from my student journey.',
      bn: 'আমার শিক্ষার্থী জীবন ও ব্যক্তিগত মুহূর্তের কিছু নির্বাচিত ছবি।',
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
      {
        id: 'gal-gau-campus',
        title: {
          en: 'GAU Green Campus',
          bn: 'সবুজ GAU ক্যাম্পাস',
        },
        caption: {
          en: 'Gazipur Agricultural University · Salna, Gazipur',
          bn: 'গাজীপুর কৃষি বিশ্ববিদ্যালয় · সালনা, গাজীপুর',
        },
        category: {
          en: 'Campus',
          bn: 'ক্যাম্পাস',
        },
        photoId: '',
        defaultPhotoUrl: '/assets/aistudio/images__4__67256f8d.jpeg',
        visible: true,
      },
      {
        id: 'gal-school-yard',
        title: {
          en: 'Jhanka Bazar High School',
          bn: 'ঝনকা বাজার উচ্চ বিদ্যালয়',
        },
        caption: {
          en: 'School courtyard in Muktagacha, Mymensingh',
          bn: 'ময়মনসিংহের মুক্তাগাছায় স্কুল প্রাঙ্গণ',
        },
        category: {
          en: 'Campus',
          bn: 'ক্যাম্পাস',
        },
        photoId: '',
        defaultPhotoUrl: '/assets/aistudio/1796813079867_28e0883d.jpg',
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
      en: 'Let’s Connect & Share Kindness',
      bn: 'চলুন যুক্ত হই ও কথা বলি',
    },
    subtitle: {
      en: 'Whether it is about studies, teaching, animal care, or simply saying hello—feel free to call, message on WhatsApp/Telegram, or write directly.',
      bn: 'পড়াশোনা, শিক্ষাদান, প্রাণিস্বাস্থ্য বা সৌজন্যমূলক যেকোনো বিষয়ে কথা বলতে চাইলে কল, হোয়াটসঅ্যাপ, টেলিগ্রাম বা সরাসরি বার্তার মাধ্যমে যোগাযোগ করতে পারেন।',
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
      en: 'Always glad to connect regarding veterinary studies, teaching, or thoughtful conversations.',
      bn: 'পড়াশোনা, শিক্ষাদান বা যেকোনো শুভ উদ্যোগে যুক্ত হতে নিচের মাধ্যমগুলোতে যোগাযোগ করুন।',
    },
    email: '',
    phone: '+8801316313221',
    university: {
      en: 'Gazipur Agricultural University (GAU) · Salna, Gazipur (Current Campus)',
      bn: 'গাজীপুর কৃষি বিশ্ববিদ্যালয় (GAU) · সালনা, গাজীপুর (বর্তমান ক্যাম্পাস)',
    },
    location: {
      en: 'Muktagacha, Mymensingh (Hometown)',
      bn: 'মুক্তাগাছা, ময়মনসিংহ (স্থায়ী ঠিকানা)',
    },
    availability: {
      en: '1st-Year DVM Student (Session 2025-26) · 2 Years Teaching Experience · Muktagacha -> Gazipur',
      bn: 'ডিভিএম ১ম বর্ষের শিক্ষার্থী (সেশন ২০২৫-২৬) · ২ বছর পড়ানোর অভিজ্ঞতা · মুক্তাগাছা → গাজীপুর',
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
