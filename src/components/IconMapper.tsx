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
      return 'bg-[#f7d8c6] text-[#c75b28] dark:bg-[#f3c26b]/15 dark:text-[#f3c26b]';
    case 'sky':
      return 'bg-[#d0e6f7] text-[#286da8] dark:bg-sky-400/15 dark:text-sky-300';
    case 'mint':
      return 'bg-[#cde9d9] text-[#26734d] dark:bg-emerald-400/15 dark:text-emerald-300';
    case 'blush':
      return 'bg-[#f6d3de] text-[#b43f69] dark:bg-rose-400/15 dark:text-rose-300';
    default:
      return 'bg-[#f7d8c6] text-[#c75b28] dark:bg-[#f3c26b]/15 dark:text-[#f3c26b]';
  }
}
