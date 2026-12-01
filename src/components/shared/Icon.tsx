import {
  Apple,
  ArrowRight,
  ArrowUpRight,
  Award,
  BarChart3,
  BookOpen,
  Building2,
  Calculator,
  CarFront,
  Check,
  CheckCheck,
  ChevronDown,
  ChevronRight,
  Clapperboard,
  CreditCard,
  Fuel,
  Gavel,
  GraduationCap,
  HeartPulse,
  HelpCircle,
  Home,
  Layers,
  Lock,
  Megaphone,
  Menu,
  Plug,
  Quote,
  Receipt,
  RefreshCw,
  ScanLine,
  Scale,
  Search,
  Shield,
  ShieldCheck,
  ShoppingBasket,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Star,
  Tag,
  TrendingUp,
  Utensils,
  Users,
  Wallet,
  X,
  type LucideIcon,
} from 'lucide-react';

const iconMap = {
  apple: Apple,
  'arrow-right': ArrowRight,
  'arrow-up-right': ArrowUpRight,
  award: Award,
  'bar-chart-3': BarChart3,
  book: BookOpen,
  building: Building2,
  calculator: Calculator,
  'car-front': CarFront,
  check: Check,
  'check-check': CheckCheck,
  'chevron-down': ChevronDown,
  'chevron-right': ChevronRight,
  clapperboard: Clapperboard,
  'credit-card': CreditCard,
  fuel: Fuel,
  gavel: Gavel,
  'graduation-cap': GraduationCap,
  'heart-pulse': HeartPulse,
  help: HelpCircle,
  home: Home,
  layers: Layers,
  lock: Lock,
  megaphone: Megaphone,
  menu: Menu,
  plug: Plug,
  quote: Quote,
  receipt: Receipt,
  'refresh-cw': RefreshCw,
  'scan-line': ScanLine,
  scale: Scale,
  search: Search,
  shield: Shield,
  'shield-check': ShieldCheck,
  'shopping-basket': ShoppingBasket,
  'sliders-horizontal': SlidersHorizontal,
  smartphone: Smartphone,
  sparkles: Sparkles,
  star: Star,
  tag: Tag,
  trending: TrendingUp,
  utensils: Utensils,
  users: Users,
  wallet: Wallet,
  x: X,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof iconMap;

interface IconProps {
  name: string;
  className?: string;
  strokeWidth?: number;
  size?: number;
}

export function Icon({ name, className, strokeWidth = 1.8, size }: IconProps) {
  const Component = iconMap[name as IconName] ?? Sparkles;
  return <Component className={className} strokeWidth={strokeWidth} size={size} aria-hidden="true" />;
}

export function hasIcon(name: string): name is IconName {
  return name in iconMap;
}
