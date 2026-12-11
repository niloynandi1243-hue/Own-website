import {
  Award,
  BookOpen,
  Camera,
  Compass,
  Gamepad2,
  Globe,
  GraduationCap,
  Heart,
  HeartPulse,
  Instagram,
  Leaf,
  Linkedin,
  Mail,
  Megaphone,
  MessageCircle,
  Music,
  PawPrint,
  Phone,
  Plane,
  Send,
  Share2,
  Sparkles,
  Stethoscope,
  Users,
  Youtube,
} from 'lucide-react';
import type { IconKey, PastelTone, SocialPlatform } from '../types/portfolio';

export function DynamicIcon({
  name,
  className = 'w-5 h-5',
}: {
  name: IconKey;
  className?: string;
}) {
  switch (name) {
    case 'stethoscope':
      return <Stethoscope className={className} />;
    case 'bookOpen':
      return <BookOpen className={className} />;
    case 'heartPulse':
      return <HeartPulse className={className} />;
    case 'megaphone':
      return <Megaphone className={className} />;
    case 'graduationCap':
      return <GraduationCap className={className} />;
    case 'award':
      return <Award className={className} />;
    case 'sparkles':
      return <Sparkles className={className} />;
    case 'leaf':
      return <Leaf className={className} />;
    case 'compass':
      return <Compass className={className} />;
    case 'camera':
      return <Camera className={className} />;
    case 'users':
      return <Users className={className} />;
    case 'pawPrint':
      return <PawPrint className={className} />;
    case 'music':
      return <Music className={className} />;
    case 'gamepad':
      return <Gamepad2 className={className} />;
    case 'plane':
      return <Plane className={className} />;
    case 'heart':
      return <Heart className={className} />;
    default:
      return <Sparkles className={className} />;
  }
}

export function SocialIcon({
  platform,
  className = 'w-4 h-4',
}: {
  platform: SocialPlatform;
  className?: string;
}) {
  switch (platform) {
    case 'phone':
      return <Phone className={className} />;
    case 'whatsapp':
      return <MessageCircle className={className} />;
    case 'telegram':
      return <Send className={className} />;
    case 'facebook':
      return <Share2 className={className} />;
    case 'linkedin':
      return <Linkedin className={className} />;
    case 'instagram':
      return <Instagram className={className} />;
    case 'youtube':
      return <Youtube className={className} />;
    case 'email':
      return <Mail className={className} />;
    case 'website':
    default:
      return <Globe className={className} />;
  }
}

export function getToneClass(tone: PastelTone): string {
  switch (tone) {
    case 'peach':
      return 'pastel-peach';
    case 'sky':
      return 'pastel-sky';
    case 'mint':
      return 'pastel-mint';
    case 'blush':
      return 'pastel-blush';
    default:
      return 'pastel-peach';
  }
}

export function getToneIconBg(tone: PastelTone): string {
  switch (tone) {
    case 'peach':
      return 'bg-[#f7d8c6] text-[#c75b28] border border-[#e7763e]/25 shadow-xs dark:bg-[#f3c26b]/18 dark:text-[#f3c26b] dark:border-[#f3c26b]/25';
    case 'sky':
      return 'bg-[#cde5f7] text-[#1f629c] border border-[#3c8ed1]/25 shadow-xs dark:bg-sky-400/18 dark:text-sky-300 dark:border-sky-400/25';
    case 'mint':
      return 'bg-[#c9e8d7] text-[#1d6b43] border border-[#2d8f61]/25 shadow-xs dark:bg-emerald-400/18 dark:text-emerald-300 dark:border-emerald-400/25';
    case 'blush':
      return 'bg-[#f6d0de] text-[#ab3460] border border-[#d85a86]/25 shadow-xs dark:bg-rose-400/18 dark:text-rose-300 dark:border-rose-400/25';
    default:
      return 'bg-[#f7d8c6] text-[#c75b28] border border-[#e7763e]/25 shadow-xs dark:bg-[#f3c26b]/18 dark:text-[#f3c26b] dark:border-[#f3c26b]/25';
  }
}
