import type { Language } from '../types/portfolio';

export interface UiStrings {
  nav: {
    home: string;
    about: string;
    whatIDo: string;
    journey: string;
    hobbies: string;
    gallery: string;
    admin: string;
    contactMe: string;
    menu: string;
    closeMenu: string;
    back: string;
    backToHome: string;
    previous: string;
    next: string;
  };
  pages: {
    exploreKicker: string;
    exploreHeading: string;
    exploreSubtitle: string;
    openPage: string;
    aboutSummary: string;
    whatIDoSummary: string;
    journeySummary: string;
    hobbiesSummary: string;
    gallerySummary: string;
    atAGlanceTitle: string;
    atAGlanceDesc: string;
    nicknameLabel: string;
    nicknameValue: string;
    currentStatusLabel: string;
    currentStatusValue: string;
    campusLabel: string;
    campusValue: string;
    hometownLabel: string;
    teachingLabel: string;
    teachingValue: string;
    familyLabel: string;
    valuesLabel: string;
    whatIDoIntro: string;
    journeyIntro: string;
    hobbiesIntro: string;
    hobbiesAlbumPrompt: string;
    viewGalleryBtn: string;
    highlightsKicker: string;
    philosophyKicker: string;
  };
  theme: {
    toDark: string;
    toLight: string;
  };
  langToggle: {
    switchLabel: string;
  };
  bird: {
    hideBird: string;
    showBird: string;
    enterSite: string;
    skipIntro: string;
    welcomeSubtitle: string;
    replayWelcome: string;
    chaptersExplored: string;
    allChaptersDone: string;
  };
  cv: {
    downloadLabel: string;
    downloadingLabel: string;
    downloadedLabel: string;
    subtitleHint: string;
  };
  auth: {
    signInGoogle: string;
    signOut: string;
    signedInAs: string;
    visitorNote: string;
    adminGateTitle: string;
    adminGateDesc: string;
    accessDeniedTitle: string;
    accessDeniedDesc: string;
    checkingAuth: string;
  };
  personal: {
    sectionTitle: string;
    dob: string;
    village: string;
    fatherName: string;
    motherName: string;
  };
  galleryPage: {
    allCategories: string;
    emptyTitle: string;
    emptyDesc: string;
    closeLightbox: string;
  };
  contactPage: {
    formTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    sendButton: string;
    sending: string;
    successTitle: string;
    successDesc: string;
    sendAnother: string;
    errorRequired: string;
    errorEmail: string;
    errorShort: string;
    errorSubmit: string;
    infoTitle: string;
    universityLabel: string;
    phoneLabel: string;
    emailInfoLabel: string;
    locationLabel: string;
    socialLabel: string;
    visitWebsite: string;
    copyAction: string;
    copiedStatus: string;
  };
  modal: {
    close: string;
  };
  admin: {
    title: string;
    subtitle: string;
    backToSite: string;
    saveAll: string;
    saving: string;
    savedSuccess: string;
    saveError: string;
    unsavedChanges: string;
    tabs: {
      general: string;
      about: string;
      whatIDo: string;
      journey: string;
      hobbies: string;
      gallery: string;
      connect: string;
      media: string;
      privacy: string;
      messages: string;
    };
    common: {
      englishLabel: string;
      banglaLabel: string;
      visible: string;
      hidden: string;
      show: string;
      hide: string;
      moveUp: string;
      moveDown: string;
      delete: string;
      addItem: string;
      tone: string;
      icon: string;
      photo: string;
      noPhoto: string;
      sectionVisible: string;
      kicker: string;
      heading: string;
      subtitle: string;
      title: string;
      description: string;
    };
    general: {
      brandHeading: string;
      heroHeading: string;
      greeting: string;
      fullName: string;
      headlinePrefix: string;
      headlineAccent: string;
      headlineSuffix: string;
      bio: string;
      ctaPrimary: string;
      ctaSecondary: string;
      badgesTitle: string;
      showBadges: string;
      badge1Title: string;
      badge1Sub: string;
      badge2Title: string;
      badge2Sub: string;
      notesHeading: string;
      note1: string;
      note2: string;
      footerHeading: string;
      footerMotto: string;
      footerCopyright: string;
    };
    aboutSection: {
      bio: string;
      goalLabel: string;
      goal: string;
      factsTitle: string;
      factValue: string;
      factLabel: string;
    };
    journeySection: {
      institution: string;
      degree: string;
      period: string;
      tag: string;
      artStyle: string;
    };
    gallerySection: {
      caption: string;
      category: string;
    };
    connectSection: {
      bannerHeading: string;
      buttonText: string;
      contactHeading: string;
      emailAddress: string;
      university: string;
      location: string;
      availability: string;
      showEmail: string;
      showLocation: string;
      socialsHeading: string;
      platform: string;
      url: string;
      label: string;
    };
    mediaSection: {
      title: string;
      subtitle: string;
      uploadLabel: string;
      uploading: string;
      compressInfo: string;
      sizeLimitWarning: string;
      publicPhoto: string;
      privatePhoto: string;
      emptyMedia: string;
      deleteConfirm: string;
      categoryPlaceholder: string;
      nameLabel: string;
    };
    privacySection: {
      title: string;
      subtitle: string;
      dobLabel: string;
      villageLabel: string;
      fatherLabel: string;
      motherLabel: string;
      publishToggle: string;
      privateOnlyStatus: string;
      publishedStatus: string;
      savePrivacy: string;
      privacySaved: string;
    };
    messagesSection: {
      title: string;
      empty: string;
      unread: string;
      read: string;
      markRead: string;
      markUnread: string;
      deleteMessage: string;
      from: string;
      sentOn: string;
    };
  };
}

export const UI_STRINGS: Record<Language, UiStrings> = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      whatIDo: 'What I Do',
      journey: 'Journey',
      hobbies: 'Hobbies',
      gallery: 'Gallery',
      admin: 'Admin',
      contactMe: 'Contact me',
      menu: 'Menu',
      closeMenu: 'Close menu',
      back: 'Back',
      backToHome: 'Back to Home',
      previous: 'Previous',
      next: 'Next',
    },
    pages: {
      exploreKicker: 'EXPLORE SECTIONS',
      exploreHeading: 'Step Into Each Chapter',
      exploreSubtitle:
        'Everything is neatly organized into separate pages—click any card to read calmly and return anytime.',
      openPage: 'Open page',
      aboutSummary:
        'Who I am, where I grew up, my current DVM 1st-year study at GAU, and the values guiding my journey.',
      whatIDoSummary:
        'Veterinary medicine studies, 2 years of teaching students, animal welfare, and human awareness.',
      journeySummary:
        'Step-by-step education path: GAU (Session 2025-26), Shahid Smrity Govt College (HSC 2025), and Jhanka Bazar High School (SSC 2023).',
      hobbiesSummary:
        'Peaceful moments outside classes: music, gaming, travelling with loved ones, and watching dance.',
      gallerySummary:
        'Portraits and everyday moments from my student life and campus days.',
      atAGlanceTitle: 'Clear Overview · At a Glance',
      atAGlanceDesc:
        'So every detail is easy to understand without any confusion:',
      nicknameLabel: 'Nickname',
      nicknameValue: 'Gupykanta / Niloy',
      currentStatusLabel: 'Current Status',
      currentStatusValue:
        '1st-Year Undergraduate Student (DVM, Session 2025-26) — studying to become a veterinarian & teacher',
      campusLabel: 'University Campus (Current)',
      campusValue: 'Gazipur Agricultural University (GAU), Salna, Gazipur',
      hometownLabel: 'Hometown (School & College)',
      teachingLabel: 'Teaching Background',
      teachingValue: '2 years of mentoring & teaching students alongside studies',
      familyLabel: 'Family',
      valuesLabel: 'Guiding Values',
      whatIDoIntro:
        'Every day balances learning veterinary science, sharing knowledge with younger students, and staying rooted in compassion and awareness.',
      journeyIntro:
        'From school days in Muktagacha, Mymensingh to university life at Salna, Gazipur—each milestone clearly arranged below.',
      hobbiesIntro:
        'Outside textbooks and classrooms, these simple joys keep my mind calm, curious, and connected with the people I care about.',
      hobbiesAlbumPrompt: 'Want to see a few moments captured in photos?',
      viewGalleryBtn: 'Visit Photo Gallery',
      highlightsKicker: 'AT A GLANCE',
      philosophyKicker: 'GUIDING PHILOSOPHY',
    },
    theme: {
      toDark: 'Switch to dark mode',
      toLight: 'Switch to light mode',
    },
    langToggle: {
      switchLabel: 'বাংলা',
    },
    bird: {
      hideBird: 'Hide companion bird',
      showBird: 'Show companion bird',
      enterSite: 'Enter',
      skipIntro: 'Skip',
      welcomeSubtitle: 'Gupykanta Nandi Niloy · Welcome to My World',
      replayWelcome: 'Welcome Show',
      chaptersExplored: 'Chapters explored',
      allChaptersDone: 'All 6 chapters explored!',
    },
    cv: {
      downloadLabel: 'Download CV (PDF)',
      downloadingLabel: 'Preparing PDF...',
      downloadedLabel: 'CV Downloaded!',
      subtitleHint: 'Editorial A4 Curriculum Vitae',
    },
    auth: {
      signInGoogle: 'Sign in with Google',
      signOut: 'Sign out',
      signedInAs: 'Signed in as',
      visitorNote: 'Optional visitor sign-in',
      adminGateTitle: 'Admin Sign In',
      adminGateDesc: 'Sign in with the authorized Google account to edit content, photos, privacy settings, and messages.',
      accessDeniedTitle: 'Access Denied',
      accessDeniedDesc: 'This Google account does not have administrator permissions for this portfolio.',
      checkingAuth: 'Checking authentication...',
    },
    personal: {
      sectionTitle: 'Personal Information',
      dob: 'Date of Birth',
      village: 'Home Village',
      fatherName: "Father's Name",
      motherName: "Mother's Name",
    },
    galleryPage: {
      allCategories: 'All',
      emptyTitle: 'Gallery Coming Soon',
      emptyDesc: 'Photos from campus, veterinary studies, and community moments will appear here once added.',
      closeLightbox: 'Close preview',
    },
    contactPage: {
      formTitle: 'Send a Message',
      nameLabel: 'Your Name',
      namePlaceholder: 'Write your full name',
      emailLabel: 'Email Address',
      emailPlaceholder: 'you@example.com',
      subjectLabel: 'Subject',
      subjectPlaceholder: 'What is this regarding?',
      messageLabel: 'Message',
      messagePlaceholder: 'Write your message here...',
      sendButton: 'Send Message',
      sending: 'Sending...',
      successTitle: 'Message Sent',
      successDesc: 'Thank you for reaching out. Your message has been received.',
      sendAnother: 'Send another message',
      errorRequired: 'Please fill in all fields.',
      errorEmail: 'Please enter a valid email address.',
      errorShort: 'Please write at least 5 characters in your message.',
      errorSubmit: 'Could not send message right now. Please try again.',
      infoTitle: 'Contact Details',
      universityLabel: 'University',
      phoneLabel: 'Phone',
      emailInfoLabel: 'Email',
      locationLabel: 'Location',
      socialLabel: 'Social Profiles',
      visitWebsite: 'Visit official website',
      copyAction: 'Copy',
      copiedStatus: 'Copied!',
    },
    modal: {
      close: 'Close',
    },
    admin: {
      title: 'Portfolio Admin Studio',
      subtitle: 'Edit English and Bangla content, photos, privacy controls, and messages live.',
      backToSite: 'View Live Site',
      saveAll: 'Publish Changes',
      saving: 'Saving...',
      savedSuccess: 'All changes published live!',
      saveError: 'Failed to save changes. Please verify connection and try again.',
      unsavedChanges: 'Unsaved changes',
      tabs: {
        general: 'Hero & Notes',
        about: 'About & Facts',
        whatIDo: 'What I Do',
        journey: 'My Journey',
        hobbies: 'Hobbies',
        gallery: 'Gallery',
        connect: 'Connect & Socials',
        media: 'Photos (<700 KB)',
        privacy: 'Private Info',
        messages: 'Messages',
      },
      common: {
        englishLabel: 'English',
        banglaLabel: 'Bangla (বাংলা)',
        visible: 'Visible',
        hidden: 'Hidden',
        show: 'Show',
        hide: 'Hide',
        moveUp: 'Move Up',
        moveDown: 'Move Down',
        delete: 'Delete',
        addItem: 'Add New Item',
        tone: 'Card Color',
        icon: 'Icon',
        photo: 'Assigned Photo',
        noPhoto: 'Default Artwork (No uploaded photo)',
        sectionVisible: 'Show this section on public site',
        kicker: 'Section Kicker',
        heading: 'Section Heading',
        subtitle: 'Subtitle',
        title: 'Title',
        description: 'Description',
      },
      general: {
        brandHeading: 'Brand & Logo',
        heroHeading: 'Hero Section',
        greeting: 'Greeting Label',
        fullName: 'Full Name',
        headlinePrefix: 'Headline Main Part',
        headlineAccent: 'Headline Accent Highlight',
        headlineSuffix: 'Headline Ending (Optional)',
        bio: 'Short Bio',
        ctaPrimary: 'Primary Button Label',
        ctaSecondary: 'Secondary Button Label',
        badgesTitle: 'Floating Portrait Badges',
        showBadges: 'Show portrait badges',
        badge1Title: 'Badge 1 Title',
        badge1Sub: 'Badge 1 Subtitle',
        badge2Title: 'Badge 2 Title',
        badge2Sub: 'Badge 2 Subtitle',
        notesHeading: 'Handwritten Doodle Notes',
        note1: 'Handwritten Note 1',
        note2: 'Handwritten Note 2',
        footerHeading: 'Footer Copy',
        footerMotto: 'Footer Motto',
        footerCopyright: 'Copyright Line',
      },
      aboutSection: {
        bio: 'About Biography',
        goalLabel: 'Goal Heading',
        goal: 'Goal Statement',
        factsTitle: 'Academic & Experience Facts',
        factValue: 'Fact Highlight',
        factLabel: 'Fact Label',
      },
      journeySection: {
        institution: 'Institution Name',
        degree: 'Program / Degree',
        period: 'Time Period / Status',
        tag: 'Category Tag',
        artStyle: 'Fallback Illustration',
      },
      gallerySection: {
        caption: 'Photo Caption',
        category: 'Category',
      },
      connectSection: {
        bannerHeading: 'Closing Banner',
        buttonText: 'Banner Button Text',
        contactHeading: 'Contact Page Details',
        emailAddress: 'Public Email',
        university: 'University Text',
        location: 'City / Country',
        availability: 'Availability Note',
        showEmail: 'Show public email',
        showLocation: 'Show location',
        socialsHeading: 'Social Media Links',
        platform: 'Platform',
        url: 'Profile URL',
        label: 'Display Label',
      },
      mediaSection: {
        title: 'Compressed Photo Library',
        subtitle: 'Photos are automatically resized and compressed in your browser under 700 KB and saved directly in Firestore (no Firebase Storage needed).',
        uploadLabel: 'Upload & Compress Photo',
        uploading: 'Compressing & Saving...',
        compressInfo: 'Max 700 KB per Firestore document · JPG, PNG, or WebP',
        sizeLimitWarning: 'Could not compress image under 700 KB. Please choose a smaller image.',
        publicPhoto: 'Public',
        privatePhoto: 'Hidden',
        emptyMedia: 'No photos uploaded yet. Upload your portrait, GAU, college, school, or gallery photos here.',
        deleteConfirm: 'Remove this photo from library?',
        categoryPlaceholder: 'e.g. Portrait, Campus, Gallery',
        nameLabel: 'Photo Title',
      },
      privacySection: {
        title: 'Private Personal Details & Consent',
        subtitle: 'Stored exclusively in an admin-only Firestore document. Visitors cannot read any of these fields unless you switch its publish toggle ON and save.',
        dobLabel: 'Date of Birth',
        villageLabel: 'Village Address',
        fatherLabel: "Father's Name",
        motherLabel: "Mother's Name",
        publishToggle: 'Publish on public About section',
        privateOnlyStatus: 'Admin Only (Private)',
        publishedStatus: 'Published Live',
        savePrivacy: 'Save Private & Privacy Settings',
        privacySaved: 'Private details and visibility preferences saved!',
      },
      messagesSection: {
        title: 'Visitor Contact Messages',
        empty: 'No contact messages yet.',
        unread: 'Unread',
        read: 'Read',
        markRead: 'Mark as read',
        markUnread: 'Mark as unread',
        deleteMessage: 'Delete',
        from: 'From',
        sentOn: 'Sent',
      },
    },
  },
  bn: {
    nav: {
      home: 'হোম',
      about: 'পরিচিতি',
      whatIDo: 'কাজ',
      journey: 'পথচলা',
      hobbies: 'শখ',
      gallery: 'গ্যালারি',
      admin: 'অ্যাডমিন',
      contactMe: 'যোগাযোগ করুন',
      menu: 'মেনু',
      closeMenu: 'মেনু বন্ধ করুন',
      back: 'ফিরে যান',
      backToHome: 'হোমে ফিরুন',
      previous: 'আগের পাতা',
      next: 'পরের পাতা',
    },
    pages: {
      exploreKicker: 'অধ্যায়সমূহ',
      exploreHeading: 'আলাদা আলাদা পাতায় জানুন আমার কথা',
      exploreSubtitle:
        'যাতে পড়তে ও বুঝতে কোনো অসুবিধা না হয়, তাই প্রতিটি অংশ আলাদা পাতায় সাজানো হয়েছে—যেটি জানতে চান সেটি খুলুন এবং সহজেই ফিরে আসুন।',
      openPage: 'বিস্তারিত দেখুন',
      aboutSummary:
        'আমার পরিচয়, জন্মস্থান ও বিশ্ববিদ্যালয়ের স্পষ্ট পার্থক্য, লক্ষ্য এবং প্রাতিষ্ঠানিক অর্জন।',
      whatIDoSummary:
        'ভেটেরিনারি মেডিসিন অধ্যয়ন, ২ বছর ধরে শিক্ষার্থীদের পড়ানো, প্রাণিস্বাস্থ্য ও মানবসচেতনতা।',
      journeySummary:
        'স্কুল থেকে বিশ্ববিদ্যালয়: ঝনকা বাজার উচ্চ বিদ্যালয় (২০২৩), শহীদ স্মৃতি সরকারি কলেজ (২০২৫) ও গাজীপুর কৃষি বিশ্ববিদ্যালয় (২০২৫-২৬)।',
      hobbiesSummary:
        'পড়াশোনার বাইরের আনন্দ: গান শোনা, গেম খেলা, প্রিয়জনদের সাথে ভ্রমণ এবং নৃত্য উপভোগ করা।',
      gallerySummary:
        'শিক্ষার্থী জীবন ও ব্যক্তিগত মুহূর্তের নির্বাচিত কিছু ছবি।',
      atAGlanceTitle: 'এক নজরে স্পষ্ট পরিচিতি (কোনো বিভ্রান্তি ছাড়াই)',
      atAGlanceDesc:
        'সব তথ্য যেন সবার কাছে একদম পরিষ্কার থাকে, তাই মূল বিষয়গুলো আলাদাভাবে দেওয়া হলো:',
      nicknameLabel: 'ডাকনাম',
      nicknameValue: 'গোপীকান্ত / নিলয়',
      currentStatusLabel: 'বর্তমান পরিচয়',
      currentStatusValue:
        'ডিভিএম ১ম বর্ষের স্নাতক শিক্ষার্থী (সেশন ২০২৫-২৬) — ভবিষ্যতে পশুচিকিৎসক ও শিক্ষক হওয়ার প্রস্তুতি চলছে',
      campusLabel: 'বর্তমান বিশ্ববিদ্যালয় ক্যাম্পাস',
      campusValue: 'গাজীপুর কৃষি বিশ্ববিদ্যালয় (GAU), সালনা, গাজীপুর',
      hometownLabel: 'স্থায়ী শহর (স্কুল ও কলেজ)',
      teachingLabel: 'শিক্ষাদানের অভিজ্ঞতা',
      teachingValue: 'নিজের পড়াশোনার পাশাপাশি ২ বছর ধরে শিক্ষার্থীদের পড়ানোর অভিজ্ঞতা',
      familyLabel: 'পরিবার',
      valuesLabel: 'মূল্যবোধ',
      whatIDoIntro:
        'আমার প্রতিদিনের পথচলা গড়ে উঠেছে প্রাণিবিজ্ঞান শেখা, ছোট শিক্ষার্থীদের সহজভাবে পড়ানো আর মানবিক মূল্যবোধ চর্চার মধ্য দিয়ে।',
      journeyIntro:
        'ময়মনসিংহের মুক্তাগাছায় স্কুল-কলেজের দিনগুলো থেকে গাজীপুর কৃষি বিশ্ববিদ্যালয়ের প্রাঙ্গণ—প্রতিটি ধাপ নিচে সহজভাবে সাজানো হয়েছে।',
      hobbiesIntro:
        'পাঠ্যবইয়ের ব্যস্ততার বাইরে এই ছোট ছোট আনন্দগুলো আমাকে সতেজ রাখে এবং প্রিয় মানুষদের সাথে সুন্দর সময় উপহার দেয়।',
      hobbiesAlbumPrompt: 'আমার কিছু মুহূর্ত ছবিতে দেখতে চান?',
      viewGalleryBtn: 'গ্যালারি দেখুন',
      highlightsKicker: 'এক নজরে',
      philosophyKicker: 'জীবনের দর্শন ও মূলমন্ত্র',
    },
    theme: {
      toDark: 'ডার্ক মোড চালু করুন',
      toLight: 'লাইট মোড চালু করুন',
    },
    langToggle: {
      switchLabel: 'English',
    },
    bird: {
      hideBird: 'পাখিটি লুকান',
      showBird: 'পাখিটি চালু করুন',
      enterSite: 'প্রবেশ করুন (Enter)',
      skipIntro: 'এড়িয়ে যান',
      welcomeSubtitle: 'গোপীকান্ত নন্দী নিলয় · আমার ভুবনে স্বাগতম',
      replayWelcome: 'ওয়েলকাম শো',
      chaptersExplored: 'দেখা অধ্যায়',
      allChaptersDone: 'সবগুলো অধ্যায় দেখা হয়েছে!',
    },
    cv: {
      downloadLabel: 'সিভি ডাউনলোড (PDF)',
      downloadingLabel: 'সিভি তৈরি হচ্ছে...',
      downloadedLabel: 'সিভি ডাউনলোড সম্পন্ন!',
      subtitleHint: 'প্রফেশনাল A4 কারিকুলাম ভিটা',
    },
    auth: {
      signInGoogle: 'Google দিয়ে সাইন ইন করুন',
      signOut: 'সাইন আউট',
      signedInAs: 'সাইন ইন করা অ্যাকাউন্ট',
      visitorNote: 'ভিজিটর সাইন-ইন (ঐচ্ছিক)',
      adminGateTitle: 'অ্যাডমিন সাইন-ইন',
      adminGateDesc: 'সাইটের লেখা, ছবি, গোপনীয়তা সেটিংস ও বার্তা পরিচালনা করতে অনুমোদিত Google অ্যাকাউন্ট দিয়ে সাইন ইন করুন।',
      accessDeniedTitle: 'প্রবেশাধিকার নেই',
      accessDeniedDesc: 'এই Google অ্যাকাউন্টের জন্য অ্যাডমিন অনুমতি দেওয়া নেই।',
      checkingAuth: 'পরিচয় যাচাই করা হচ্ছে...',
    },
    personal: {
      sectionTitle: 'ব্যক্তিগত তথ্য',
      dob: 'জন্ম তারিখ',
      village: 'গ্রামের ঠিকানা',
      fatherName: 'পিতার নাম',
      motherName: 'মাতার নাম',
    },
    galleryPage: {
      allCategories: 'সবগুলো',
      emptyTitle: 'গ্যালারি শীঘ্রই আসছে',
      emptyDesc: 'অ্যাডমিন প্যানেল থেকে ছবি যুক্ত করলে এখানে ক্যাম্পাস ও কাজের মুহূর্তগুলো দেখা যাবে।',
      closeLightbox: 'ছবি বন্ধ করুন',
    },
    contactPage: {
      formTitle: 'বার্তা পাঠান',
      nameLabel: 'আপনার নাম',
      namePlaceholder: 'আপনার পূর্ণ নাম লিখুন',
      emailLabel: 'ইমেইল ঠিকানা',
      emailPlaceholder: 'you@example.com',
      subjectLabel: 'বিষয়',
      subjectPlaceholder: 'কী বিষয়ে লিখতে চান?',
      messageLabel: 'বার্তা',
      messagePlaceholder: 'আপনার বার্তা এখানে লিখুন...',
      sendButton: 'বার্তা পাঠান',
      sending: 'পাঠানো হচ্ছে...',
      successTitle: 'বার্তা পাঠানো হয়েছে',
      successDesc: 'যোগাযোগ করার জন্য ধন্যবাদ। আপনার বার্তাটি পৌঁছেছে।',
      sendAnother: 'আরেকটি বার্তা পাঠান',
      errorRequired: 'অনুগ্রহ করে সবগুলো ঘর পূরণ করুন।',
      errorEmail: 'অনুগ্রহ করে একটি সঠিক ইমেইল ঠিকানা লিখুন।',
      errorShort: 'বার্তায় অন্তত ৫টি অক্ষর লিখুন।',
      errorSubmit: 'এই মুহূর্তে বার্তা পাঠানো যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।',
      infoTitle: 'যোগাযোগের তথ্য',
      universityLabel: 'বিশ্ববিদ্যালয়',
      phoneLabel: 'ফোন',
      emailInfoLabel: 'ইমেইল',
      locationLabel: 'অবস্থান',
      socialLabel: 'সোশ্যাল মিডিয়া',
      visitWebsite: 'অফিশিয়াল ওয়েবসাইট দেখুন',
      copyAction: 'কপি',
      copiedStatus: 'কপি হয়েছে!',
    },
    modal: {
      close: 'বন্ধ করুন',
    },
    admin: {
      title: 'পোর্টফোলিও অ্যাডমিন প্যানেল',
      subtitle: 'বাংলা ও ইংরেজি সব লেখা, ছবি, গোপনীয়তা এবং বার্তা সরাসরি পরিবর্তন করুন।',
      backToSite: 'মূল সাইট দেখুন',
      saveAll: 'পরিবর্তন প্রকাশ করুন',
      saving: 'সংরক্ষণ হচ্ছে...',
      savedSuccess: 'সব পরিবর্তন সাথে সাথে লাইভ হয়েছে!',
      saveError: 'সংরক্ষণ করা যায়নি। সংযোগ পরীক্ষা করে আবার চেষ্টা করুন।',
      unsavedChanges: 'অসংরক্ষিত পরিবর্তন রয়েছে',
      tabs: {
        general: 'হিরো ও নোটস',
        about: 'পরিচিতি ও তথ্য',
        whatIDo: 'আমি যা করি',
        journey: 'আমার পথচলা',
        hobbies: 'জীবন ও শখ',
        gallery: 'গ্যালারি',
        connect: 'যোগাযোগ ও লিংক',
        media: 'ছবি (<৭০০ KB)',
        privacy: 'ব্যক্তিগত গোপনীয়তা',
        messages: 'বার্তাসমূহ',
      },
      common: {
        englishLabel: 'ইংরেজি (English)',
        banglaLabel: 'বাংলা (Bangla)',
        visible: 'দৃশ্যমান',
        hidden: 'লুকানো',
        show: 'দেখান',
        hide: 'লুকান',
        moveUp: 'উপরে নিন',
        moveDown: 'নিচে নিন',
        delete: 'মুছুন',
        addItem: 'নতুন যোগ করুন',
        tone: 'কার্ডের রঙ',
        icon: 'আইকন',
        photo: 'নির্বাচিত ছবি',
        noPhoto: 'ডিফল্ট আর্টওয়ার্ক (ছবি দেওয়া হয়নি)',
        sectionVisible: 'পাবলিক সাইটে এই অংশটি দেখান',
        kicker: 'সেকশন ট্যাগ',
        heading: 'শিরোনাম',
        subtitle: 'উপ-শিরোনাম',
        title: 'নাম / শিরোনাম',
        description: 'বিবরণ',
      },
      general: {
        brandHeading: 'ব্র্যান্ড ও লোগো',
        heroHeading: 'হিরো সেকশন',
        greeting: 'অভিবাদন লেখা',
        fullName: 'পূর্ণ নাম',
        headlinePrefix: 'মূল শিরোনামের শুরু',
        headlineAccent: 'শিরোনামের হাইলাইট অংশ',
        headlineSuffix: 'শিরোনামের শেষ অংশ (ঐচ্ছিক)',
        bio: 'সংক্ষিপ্ত পরিচিতি',
        ctaPrimary: 'প্রধান বাটনের লেখা',
        ctaSecondary: 'দ্বিতীয় বাটনের লেখা',
        badgesTitle: 'পোর্ট্রেট ব্যাজসমূহ',
        showBadges: 'পোর্ট্রেট ব্যাজ দেখান',
        badge1Title: 'ব্যাজ ১ শিরোনাম',
        badge1Sub: 'ব্যাজ ১ উপ-লেখা',
        badge2Title: 'ব্যাজ ২ শিরোনাম',
        badge2Sub: 'ব্যাজ ২ উপ-লেখা',
        notesHeading: 'হাতে লেখা নোটস',
        note1: 'হাতে লেখা নোট ১',
        note2: 'হাতে লেখা নোট ২',
        footerHeading: 'ফুটার লেখা',
        footerMotto: 'ফুটার মূলমন্ত্র',
        footerCopyright: 'কপিরাইট লেখা',
      },
      aboutSection: {
        bio: 'বিস্তারিত পরিচিতি',
        goalLabel: 'লক্ষ্যের শিরোনাম',
        goal: 'আমার লক্ষ্য',
        factsTitle: 'শিক্ষা ও অভিজ্ঞতার তথ্যসমূহ',
        factValue: 'মূল তথ্য (যেমন: জিপিএ ৫.০০)',
        factLabel: 'তথ্যের বিবরণ',
      },
      journeySection: {
        institution: 'প্রতিষ্ঠানের নাম',
        degree: 'প্রোগ্রাম / বিভাগ',
        period: 'সময়কাল / অবস্থা',
        tag: 'ট্যাগ',
        artStyle: 'বিকল্প ছবি শৈলী',
      },
      gallerySection: {
        caption: 'ছবির ক্যাপশন',
        category: 'ক্যাটাগরি',
      },
      connectSection: {
        bannerHeading: 'সমাপনী ব্যানার',
        buttonText: 'ব্যানার বাটনের লেখা',
        contactHeading: 'যোগাযোগ পাতার তথ্য',
        emailAddress: 'পাবলিক ইমেইল',
        university: 'বিশ্ববিদ্যালয়ের তথ্য',
        location: 'শহর / দেশ',
        availability: 'আগ্রহ ও প্রাপ্যতা বার্তা',
        showEmail: 'পাবলিক ইমেইল দেখান',
        showLocation: 'অবস্থান দেখান',
        socialsHeading: 'সোশ্যাল মিডিয়া লিংক',
        platform: 'প্ল্যাটফর্ম',
        url: 'প্রোফাইল লিংক (URL)',
        label: 'প্রদর্শনের নাম',
      },
      mediaSection: {
        title: 'কম্প্রেসড ছবি লাইব্রেরি',
        subtitle: 'ছবিগুলো আপনার ব্রাউজারে স্বয়ংক্রিয়ভাবে ৭০০ KB-এর নিচে কম্প্রেস হয়ে সরাসরি Firestore-এ সংরক্ষিত হয় (Firebase Storage লাগে না)।',
        uploadLabel: 'ছবি আপলোড ও কম্প্রেস করুন',
        uploading: 'কম্প্রেস ও সংরক্ষণ হচ্ছে...',
        compressInfo: 'প্রতিটি ডকুমেন্ট সর্বোচ্চ ৭০০ KB · JPG, PNG বা WebP',
        sizeLimitWarning: 'ছবিটি ৭০০ KB-এর নিচে নামানো যায়নি। অনুগ্রহ করে ছোট আকারের ছবি বেছে নিন।',
        publicPhoto: 'পাবলিক',
        privatePhoto: 'লুকানো',
        emptyMedia: 'এখনো কোনো ছবি আপলোড করা হয়নি। এখান থেকে পোর্ট্রেট, GAU, কলেজ, স্কুল বা গ্যালারির ছবি আপলোড করুন।',
        deleteConfirm: 'লাইব্রেরি থেকে এই ছবিটি মুছে ফেলবেন?',
        categoryPlaceholder: 'যেমন: Portrait, Campus, Gallery',
        nameLabel: 'ছবির নাম',
      },
      privacySection: {
        title: 'ব্যক্তিগত তথ্য ও গোপনীয়তা নিয়ন্ত্রণ',
        subtitle: 'এই তথ্যগুলো শুধুমাত্র অ্যাডমিন-অনলি ডকুমেন্টে সংরক্ষিত থাকে। আপনি প্রকাশের সুইচ চালু না করা পর্যন্ত কোনো ভিজিটর এগুলো দেখতে পাবে না।',
        dobLabel: 'জন্ম তারিখ',
        villageLabel: 'গ্রামের ঠিকানা',
        fatherLabel: 'পিতার নাম',
        motherLabel: 'মাতার নাম',
        publishToggle: 'পাবলিক পরিচিতি অংশে প্রকাশ করুন',
        privateOnlyStatus: 'শুধুমাত্র অ্যাডমিন (গোপন)',
        publishedStatus: 'পাবলিকে প্রকাশিত',
        savePrivacy: 'ব্যক্তিগত তথ্য ও গোপনীয়তা সংরক্ষণ করুন',
        privacySaved: 'ব্যক্তিগত তথ্য ও গোপনীয়তা সেটিংস সংরক্ষিত হয়েছে!',
      },
      messagesSection: {
        title: 'ভিজিটরদের পাঠানো বার্তা',
        empty: 'এখনো কোনো বার্তা আসেনি।',
        unread: 'অপঠিত',
        read: 'পঠিত',
        markRead: 'পঠিত হিসেবে চিহ্নিত করুন',
        markUnread: 'অপঠিত হিসেবে চিহ্নিত করুন',
        deleteMessage: 'মুছুন',
        from: 'প্রেরক',
        sentOn: 'সময়',
      },
    },
  },
};
