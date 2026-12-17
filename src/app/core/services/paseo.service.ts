import { Injectable, computed, signal } from '@angular/core';
import { OptionMemory, Paseo, PaseoStatus } from '../models/paseo.model';
import { INITIAL_PASEOS } from '../data/paseos.data';

const CUSTOM_PASEOS_KEY = 'casa19_paseos_custom_v1';
const STATUS_MAP_KEY = 'casa19_paseos_status_v1';
const MEMORIES_KEY = 'casa19_paseos_memories_v1';
const CHECKLIST_KEY = 'casa19_paseos_checklist_v1';

@Injectable({ providedIn: 'root' })
export class PaseoService {
  private customPaseosSignal = signal<Paseo[]>(this.loadJson(CUSTOM_PASEOS_KEY, []));
  private statusOverridesSignal = signal<Record<string, PaseoStatus>>(
    this.loadJson(STATUS_MAP_KEY, {})
  );
  public memoriesSignal = signal<Record<string, OptionMemory>>(
    this.loadJson(MEMORIES_KEY, {})
  );
  public checklistSignal = signal<Record<string, boolean>>(
    this.loadJson(CHECKLIST_KEY, {})
  );

  public allPaseos = computed<Paseo[]>(() => {
    const overrides = this.statusOverridesSignal();
    const combined = [...INITIAL_PASEOS, ...this.customPaseosSignal()];
    return combined
      .map(p => ({ ...p, status: overrides[p.id] ?? p.status }))
      .sort((a, b) => b.year - a.year || a.title.localeCompare(b.title));
  });

  public availableYears = computed<number[]>(() => {
    const years = Array.from(new Set(this.allPaseos().map(p => p.year)));
    return years.sort((a, b) => b - a);
  });

  public getPaseoById(id: string): Paseo | undefined {
    return this.allPaseos().find(p => p.id === id);
  }

  public getMemory(paseoId: string, optionId: string): OptionMemory {
    const key = `${paseoId}::${optionId}`;
    return this.memoriesSignal()[key] ?? { picked: false, rating: 0, note: '' };
  }

  public togglePick(paseoId: string, optionId: string): void {
    const key = `${paseoId}::${optionId}`;
    const current = this.getMemory(paseoId, optionId);
    const updated = {
      ...this.memoriesSignal(),
      [key]: { ...current, picked: !current.picked }
    };
    this.memoriesSignal.set(updated);
    this.saveJson(MEMORIES_KEY, updated);
  }

  public setRating(paseoId: string, optionId: string, rating: number): void {
    const key = `${paseoId}::${optionId}`;
    const current = this.getMemory(paseoId, optionId);
    const updated = {
      ...this.memoriesSignal(),
      [key]: { ...current, picked: true, rating: current.rating === rating ? 0 : rating }
    };
    this.memoriesSignal.set(updated);
    this.saveJson(MEMORIES_KEY, updated);
  }

  public setNote(paseoId: string, optionId: string, note: string): void {
    const key = `${paseoId}::${optionId}`;
    const current = this.getMemory(paseoId, optionId);
    const updated = {
      ...this.memoriesSignal(),
      [key]: { ...current, note }
    };
    this.memoriesSignal.set(updated);
    this.saveJson(MEMORIES_KEY, updated);
  }

  public isChecked(paseoId: string, itemId: string): boolean {
    return !!this.checklistSignal()[`${paseoId}::${itemId}`];
  }

  public toggleChecklist(paseoId: string, itemId: string): void {
    const key = `${paseoId}::${itemId}`;
    const updated = {
      ...this.checklistSignal(),
      [key]: !this.checklistSignal()[key]
    };
    this.checklistSignal.set(updated);
    this.saveJson(CHECKLIST_KEY, updated);
  }

  public togglePaseoStatus(paseoId: string): void {
    const current = this.getPaseoById(paseoId);
    if (!current) return;
    const next: PaseoStatus = current.status === 'upcoming' ? 'completed' : 'upcoming';
    const updated = { ...this.statusOverridesSignal(), [paseoId]: next };
    this.statusOverridesSignal.set(updated);
    this.saveJson(STATUS_MAP_KEY, updated);
  }

  public getPickedCount(paseoId: string): number {
    const prefix = `${paseoId}::`;
    const map = this.memoriesSignal();
    return Object.entries(map).filter(([k, v]) => k.startsWith(prefix) && v.picked).length;
  }

  public addCustomPaseo(input: {
    title: string;
    location: string;
    year: number;
    datesLabel: string;
    nightsLabel: string;
    status: PaseoStatus;
  }): Paseo {
    const slug =
      input.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '') +
      '-' +
      input.year;

    const newPaseo: Paseo = {
      id: `${slug}-${Date.now().toString().slice(-4)}`,
      year: input.year,
      title: input.title.trim(),
      location: input.location.trim(),
      datesLabel: input.datesLabel.trim() || `Año ${input.year}`,
      nightsLabel: input.nightsLabel.trim() || 'Por definir',
      travelers: 'Ilse & Jeffry',
      status: input.status,
      heroImage: 'paseos/2027/casa-perro-loco/casa-exterior.jpeg',
      accentColor: '#10B981',
      gradient: 'linear-gradient(135deg, #10B981 0%, #06B6D4 100%)',
      houseName: input.title.trim(),
      platform: 'Personal',
      hosts: 'Por confirmar',
      checkIn: 'Por confirmar',
      checkOut: 'Por confirmar',
      departureFrom: 'Santo Tomás de Santo Domingo, Heredia',
      address: input.location.trim(),
      mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(input.location)}`,
      wazeUrl: `https://waze.com/ul?q=${encodeURIComponent(input.location)}&navigate=yes`,
      routine: [
        'Desayunos: Ilse',
        'Cenas: Jeffry',
        'Tardes: Restaurantes locales + exploración de la zona'
      ],
      days: [],
      checklist: [
        { id: 'c1', text: 'Confirmar ubicación exacta y check-in' },
        { id: 'c2', text: 'Descargar mapa offline en Google Maps' },
        { id: 'c3', text: 'Hacer lista de compras para desayunos y cenas' }
      ],
      gallery: [],
      generalTips: ['Agregar lugares, restaurantes y actividades conforme se acerque el viaje.']
    };

    const updated = [...this.customPaseosSignal(), newPaseo];
    this.customPaseosSignal.set(updated);
    this.saveJson(CUSTOM_PASEOS_KEY, updated);
    return newPaseo;
  }

  private loadJson<T>(key: string, fallback: T): T {
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : fallback;
    } catch {
      return fallback;
    }
  }

  private saveJson(key: string, value: unknown): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors
    }
  }
}
