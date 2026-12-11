export type Language = 'en' | 'bn';
export type ThemeMode = 'light' | 'dark';
export type RouteView =
  | 'home'
  | 'about'
  | 'what-i-do'
  | 'journey'
  | 'hobbies'
  | 'gallery'
  | 'contact'
  | 'admin';

export interface BiText {
  en: string;
  bn: string;
}

export type PastelTone = 'peach' | 'sky' | 'mint' | 'blush';

export type IconKey =
  | 'stethoscope'
  | 'bookOpen'
  | 'heartPulse'
  | 'megaphone'
  | 'graduationCap'
  | 'award'
  | 'sparkles'
  | 'leaf'
  | 'compass'
  | 'camera'
  | 'users'
  | 'pawPrint'
  | 'music'
  | 'gamepad'
  | 'plane'
  | 'heart';

export interface HeroContent {
  greeting: BiText;
  name: BiText;
  headlinePrefix: BiText;
  headlineAccent: BiText;
  headlineSuffix: BiText;
  bio: BiText;
  ctaPrimary: BiText;
  ctaSecondary: BiText;
  badgeExperienceTitle: BiText;
  badgeExperienceSub: BiText;
  badgeYearTitle: BiText;
  badgeYearSub: BiText;
  showBadges: boolean;
  photoId: string;
  defaultPhotoUrl?: string;
}

export interface NotesContent {
  note1: BiText;
  showNote1: boolean;
  note2: BiText;
  showNote2: boolean;
}

export interface FactItem {
  id: string;
  value: BiText;
  label: BiText;
  icon: IconKey;
  tone: PastelTone;
  visible: boolean;
}

export interface AboutContent {
  kicker: BiText;
  heading: BiText;
  bio: BiText;
  goalLabel: BiText;
  goal: BiText;
  identity?: BiText;
  values?: BiText;
  siblings?: BiText;
  publicAddress?: BiText;
  photoId: string;
  defaultPhotoUrl?: string;
  visible: boolean;
  facts: FactItem[];
}

export interface WhatIDoItem {
  id: string;
  title: BiText;
  description: BiText;
  icon: IconKey;
  tone: PastelTone;
  visible: boolean;
}

export interface WhatIDoSection {
  kicker: BiText;
  heading: BiText;
  visible: boolean;
  items: WhatIDoItem[];
}

export interface JourneyItem {
  id: string;
  title: BiText;
  subtitle: BiText;
  period: BiText;
  description: BiText;
  tag: BiText;
  photoId: string;
  defaultPhotoUrl?: string;
  imageFit?: 'cover' | 'contain-white';
  websiteUrl?: string;
  tone: PastelTone;
  fallbackArt: 'gau' | 'college' | 'school';
  visible: boolean;
}

export interface JourneySection {
  kicker: BiText;
  heading: BiText;
  visible: boolean;
  items: JourneyItem[];
}

export interface HobbyItem {
  id: string;
  title: BiText;
  description: BiText;
  icon: IconKey;
  tone: PastelTone;
  photoId: string;
  defaultPhotoUrl?: string;
  visible: boolean;
}

export interface HobbiesSection {
  kicker: BiText;
  heading: BiText;
  visible: boolean;
  items: HobbyItem[];
}

export interface GalleryItem {
  id: string;
  title: BiText;
  caption: BiText;
  category: BiText;
  photoId: string;
  defaultPhotoUrl?: string;
  visible: boolean;
}

export interface GallerySection {
  kicker: BiText;
  heading: BiText;
  subtitle: BiText;
  visible: boolean;
  items: GalleryItem[];
}

export interface ConnectBanner {
  kicker: BiText;
  heading: BiText;
  subtitle: BiText;
  buttonText: BiText;
  visible: boolean;
}

export interface ContactInfo {
  heading: BiText;
  subtitle: BiText;
  email: string;
  phone?: string;
  university: BiText;
  location: BiText;
  availability: BiText;
  showEmail: boolean;
  showPhone?: boolean;
  showLocation: boolean;
}

export type SocialPlatform =
  | 'phone'
  | 'whatsapp'
  | 'telegram'
  | 'facebook'
  | 'linkedin'
  | 'instagram'
  | 'youtube'
  | 'email'
  | 'website';

export interface SocialLinkItem {
  id: string;
  platform: SocialPlatform;
  label: BiText;
  url: string;
  visible: boolean;
}

export interface FooterContent {
  motto: BiText;
  copyright: BiText;
}

export interface PublishedPersonal {
  dob?: BiText;
  village?: BiText;
  fatherName?: BiText;
  motherName?: BiText;
}

export interface SiteContent {
  version: number;
  brand: BiText;
  hero: HeroContent;
  notes: NotesContent;
  about: AboutContent;
  whatIDo: WhatIDoSection;
  journey: JourneySection;
  hobbies: HobbiesSection;
  gallery: GallerySection;
  connect: ConnectBanner;
  contact: ContactInfo;
  socials: SocialLinkItem[];
  footer: FooterContent;
  publishedPersonal: PublishedPersonal;
  updatedAt?: unknown;
}

export interface PrivateProfile {
  dob: BiText;
  village: BiText;
  fatherName: BiText;
  motherName: BiText;
  publishDob: boolean;
  publishVillage: boolean;
  publishParents: boolean;
  updatedAt?: unknown;
}

export interface MediaDocument {
  id: string;
  name: string;
  dataUrl: string;
  mimeType: 'image/jpeg' | 'image/png' | 'image/webp';
  sizeBytes: number;
  width: number;
  height: number;
  category?: string;
  isPublic: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: 'unread' | 'read';
  lang: Language;
  createdAt?: unknown;
}
