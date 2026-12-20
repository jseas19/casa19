import { DOCUMENT } from '@angular/common';
import { Injectable, computed, effect, inject, signal } from '@angular/core';

export type AppThemeId = 'atardecer' | 'noche' | 'oceano' | 'bosque' | 'lavanda';

export interface AppThemeOption {
  id: AppThemeId;
  name: string;
  description: string;
  swatch: string;
  accentColor: string;
  metaThemeColor: string;
  isDark: boolean;
}

export const APP_THEMES: readonly AppThemeOption[] = [
  {
    id: 'atardecer',
    name: 'Atardecer',
    description: 'Cálido y luminoso',
    swatch: 'linear-gradient(135deg, #f59e0b 0%, #fb7185 100%)',
    accentColor: '#f59e0b',
    metaThemeColor: '#f59e0b',
    isDark: false,
  },
  {
    id: 'noche',
    name: 'Noche',
    description: 'Oscuro y elegante',
    swatch: 'linear-gradient(135deg, #1e1b4b 0%, #6366f1 100%)',
    accentColor: '#818cf8',
    metaThemeColor: '#0f172a',
    isDark: true,
  },
  {
    id: 'oceano',
    name: 'Océano',
    description: 'Fresco y costero',
    swatch: 'linear-gradient(135deg, #0284c7 0%, #14b8a6 100%)',
    accentColor: '#0284c7',
    metaThemeColor: '#0284c7',
    isDark: false,
  },
  {
    id: 'bosque',
    name: 'Bosque',
    description: 'Natural y sereno',
    swatch: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
    accentColor: '#059669',
    metaThemeColor: '#059669',
    isDark: false,
  },
  {
    id: 'lavanda',
    name: 'Lavanda',
    description: 'Suave y moderno',
    swatch: 'linear-gradient(135deg, #7c3aed 0%, #ec4899 100%)',
    accentColor: '#7c3aed',
    metaThemeColor: '#7c3aed',
    isDark: false,
  },
];

const STORAGE_KEY = 'casa19-theme';
const DEFAULT_THEME: AppThemeId = 'atardecer';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private readonly document = inject(DOCUMENT);

  public readonly themes = APP_THEMES;
  public readonly themeId = signal<AppThemeId>(this.loadInitialTheme());

  public readonly activeTheme = computed<AppThemeOption>(
    () => this.themes.find(t => t.id === this.themeId()) ?? this.themes[0]
  );

  constructor() {
    effect(() => {
      const theme = this.activeTheme();
      this.applyThemeToDocument(theme);
    });
  }

  public setTheme(id: AppThemeId): void {
    if (!this.isValidTheme(id)) return;
    this.themeId.set(id);
    this.persistTheme(id);
  }

  private loadInitialTheme(): AppThemeId {
    try {
      const saved = globalThis.localStorage?.getItem(STORAGE_KEY);
      if (saved && this.isValidTheme(saved)) {
        return saved;
      }
    } catch {
      // Ignore storage errors (private browsing or SSR)
    }
    return DEFAULT_THEME;
  }

  private persistTheme(id: AppThemeId): void {
    try {
      globalThis.localStorage?.setItem(STORAGE_KEY, id);
    } catch {
      // Ignore storage errors
    }
  }

  private isValidTheme(value: string): value is AppThemeId {
    return this.themes.some(t => t.id === value);
  }

  private applyThemeToDocument(theme: AppThemeOption): void {
    const root = this.document?.documentElement;
    if (!root) return;

    root.setAttribute('data-theme', theme.id);
    root.style.colorScheme = theme.isDark ? 'dark' : 'light';

    const metaTheme = this.document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme.metaThemeColor);
    }
  }
}
