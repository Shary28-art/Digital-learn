import {
  Award,
  BarChart3,
  Briefcase,
  Check,
  Cloud,
  Code2,
  Compass,
  Cpu,
  FileText,
  GraduationCap,
  Linkedin,
  Lock,
  Megaphone,
  Rocket,
  Settings,
  ShieldCheck,
  Sparkles,
  Target,
  Terminal,
  TrendingUp,
  Users,
} from 'lucide-react';
import type { IconName } from '../types';

interface IconProps {
  name: IconName;
  size?: number;
  className?: string;
}

const ICON_MAP = {
  shield: ShieldCheck,
  cloud: Cloud,
  chart: BarChart3,
  cpu: Cpu,
  code: Code2,
  settings: Settings,
  target: Target,
  rocket: Rocket,
  compass: Compass,
  graduation: GraduationCap,
  trending: TrendingUp,
  megaphone: Megaphone,
  lock: Lock,
  terminal: Terminal,
  briefcase: Briefcase,
  users: Users,
  award: Award,
  check: Check,
  file: FileText,
  linkedin: Linkedin,
  sparkles: Sparkles,
} as const;

export function AppIcon({ name, size = 22, className }: IconProps) {
  const Component = ICON_MAP[name];
  return <Component size={size} strokeWidth={2} className={className} aria-hidden="true" />;
}
