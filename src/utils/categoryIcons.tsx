import {
  Shirt,
  Printer,
  BookOpen,
  UtensilsCrossed,
  Smartphone,
  Car,
  Compass,
  LucideIcon,
} from 'lucide-react';
import { ServiceCategory } from '../types/campus';

export function getCategoryIcon(category: ServiceCategory | string): LucideIcon {
  switch (category) {
    case 'Laundry & Dry Cleaning':
      return Shirt;
    case 'Printing & Photocopy':
      return Printer;
    case 'Stationery & Books':
      return BookOpen;
    case 'Food & Tiffin Services':
      return UtensilsCrossed;
    case 'Mobile & Electronics Repair':
      return Smartphone;
    case 'Transportation':
      return Car;
    default:
      return Compass;
  }
}

export function getCategoryShortLabel(category: ServiceCategory | string): string {
  switch (category) {
    case 'Laundry & Dry Cleaning':
      return 'Laundry';
    case 'Printing & Photocopy':
      return 'Printing';
    case 'Stationery & Books':
      return 'Books & Stationery';
    case 'Food & Tiffin Services':
      return 'Food & Tiffins';
    case 'Mobile & Electronics Repair':
      return 'Electronics Repair';
    case 'Transportation':
      return 'Transport';
    case 'Other Local Services':
      return 'Other Services';
    default:
      return category;
  }
}

export function buildWhatsAppUrl(phone: string, businessName: string): string {
  const digits = phone.replace(/[^\d]/g, '');
  const text = encodeURIComponent(
    `Hi ${businessName}, I found your listing on CampusConnect (DGU) and would like to inquire about availability and pricing.`
  );
  return `https://wa.me/${digits}?text=${text}`;
}

export function formatPhoneDisplay(phone?: string): string {
  if (!phone) return '';
  const cleaned = phone.replace(/[^\d+]/g, '');
  if (cleaned.startsWith('+91') && cleaned.length === 13) {
    return `+91 ${cleaned.slice(3, 8)} ${cleaned.slice(8)}`;
  }
  return phone;
}
