import {
  Globe,
  LayoutDashboard,
  Smartphone,
  ShoppingCart,
  Code2,
  Palette,
  Plug,
  Database,
  Wrench,
  Sparkles,
  BadgeIndianRupee,
  Cpu,
  MonitorSmartphone,
  MessageSquareCheck,
  ShieldCheck,
  Headphones,
  Rocket,
  Store,
  ShoppingBag,
  GraduationCap,
  Briefcase,
  Building2,
} from 'lucide-react';

const ICON_MAP = {
  Globe,
  LayoutDashboard,
  Smartphone,
  ShoppingCart,
  Code2,
  Palette,
  Plug,
  Database,
  Wrench,
  Sparkles,
  BadgeIndianRupee,
  Cpu,
  MonitorSmartphone,
  MessageSquareCheck,
  ShieldCheck,
  Headphones,
  Rocket,
  Store,
  ShoppingBag,
  GraduationCap,
  Briefcase,
  Building2,
};

export default function ServiceIcon({ name, className = 'h-6 w-6' }) {
  const Icon = ICON_MAP[name] || Code2;
  return <Icon className={className} aria-hidden="true" />;
}
