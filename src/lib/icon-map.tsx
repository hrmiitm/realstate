'use client';

import {
  TrendingUp, Building2, MapPin, Shield, Users, Award, Handshake,
  Home, LandPlot, Briefcase, Castle, Store, Phone, Mail, Clock,
  Star, CheckCircle2, MessageCircle, HelpCircle, Search, Quote,
  Heart, ExternalLink, BadgeCheck, Compass, Tag, Crown, Sparkles,
  Send, ArrowRight, ArrowDown, Calculator, IndianRupee, Percent,
  Landmark, Wallet, Ruler, PieChart as PieChartIcon, ArrowRightLeft,
  Key, Lightbulb, BarChart3, Receipt, FileText, Scale, PiggyBank,
} from 'lucide-react';

const ICON_MAP: Record<string, React.ComponentType<any>> = {
  TrendingUp, Building2, MapPin, Shield, Users, Award, Handshake,
  Home, LandPlot, Briefcase, Castle, Store, Phone, Mail, Clock,
  Star, CheckCircle2, MessageCircle, HelpCircle, Search, Quote,
  Heart, ExternalLink, BadgeCheck, Compass, Tag, Crown, Sparkles,
  Send, ArrowRight, ArrowDown, Calculator, IndianRupee, Percent,
  Landmark, Wallet, Ruler, PieChartIcon, ArrowRightLeft,
  Key, Lightbulb, BarChart3, Receipt, FileText, Scale, PiggyBank,
};

export function getIcon(name: string): React.ComponentType<any> {
  return ICON_MAP[name] || TrendingUp;
}

export { ICON_MAP };
