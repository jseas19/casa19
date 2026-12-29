export type PaseoStatus = 'upcoming' | 'completed';

export interface PaseoChip {
  label: string;
  tone?: 'price-low' | 'price-mid' | 'time' | 'neutral';
}

export interface PaseoOption {
  id: string;
  letter: 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G';
  title: string;
  chips: PaseoChip[];
  desc: string;
  mapsUrl: string;
  wazeUrl: string;
}

export interface PaseoExtraStop {
  icon: 'cart' | 'car' | 'sun';
  title: string;
  text: string;
  mapsUrl: string;
  wazeUrl: string;
  mapsLabel: string;
}

export interface PaseoDay {
  id: string;
  short: string;
  label: string;
  badge: string;
  title: string;
  shortPlace: string;
  subtitle: string;
  grad: string;
  accent: string;
  morningIcon: 'sun' | 'car';
  morningTitle: string;
  morningText: string;
  extra?: PaseoExtraStop;
  tip?: string;
  checkinNote?: string;
  foodLabel?: string;
  foodTime: string;
  foods: PaseoOption[];
  beachTime?: string;
  beaches: PaseoOption[];
  night: string;
}

export interface PaseoGalleryImage {
  src: string;
  caption: string;
}

export interface PaseoChecklistItem {
  id: string;
  text: string;
}

export interface Paseo {
  id: string;
  year: number;
  title: string;
  location: string;
  datesLabel: string;
  nightsLabel: string;
  travelers: string;
  status: PaseoStatus;
  heroImage: string;
  accentColor: string;
  gradient: string;
  houseName: string;
  platform: string;
  hosts: string;
  checkIn: string;
  checkOut: string;
  departureFrom: string;
  address: string;
  mapsUrl: string;
  wazeUrl: string;
  importantNote?: string;
  routine: string[];
  days: PaseoDay[];
  hikingTip?: string;
  hikes?: PaseoOption[];
  waterfallHikes?: PaseoOption[];
  checklist: PaseoChecklistItem[];
  gallery: PaseoGalleryImage[];
  generalTips: string[];
}

export interface OptionMemory {
  picked: boolean;
  rating: number; // 0 to 5
  note: string;
}
