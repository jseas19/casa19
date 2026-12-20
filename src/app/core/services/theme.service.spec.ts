import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { ThemeService } from './theme.service';

describe('ThemeService', () => {
  let store: Record<string, string>;

  beforeEach(() => {
    store = {};
    vi.stubGlobal('localStorage', {
      getItem: (key: string) => (key in store ? store[key] : null),
      setItem: (key: string, value: string) => {
        store[key] = value;
      },
      removeItem: (key: string) => {
        delete store[key];
      },
      clear: () => {
        store = {};
      },
    });
    document.documentElement.removeAttribute('data-theme');
    TestBed.configureTestingModule({});
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('defaults to atardecer theme', () => {
    const service = TestBed.inject(ThemeService);
    TestBed.flushEffects();

    expect(service.themeId()).toBe('atardecer');
    expect(document.documentElement.getAttribute('data-theme')).toBe('atardecer');
  });

  it('switches theme, updates document attribute, and persists to localStorage', () => {
    const service = TestBed.inject(ThemeService);
    service.setTheme('noche');
    TestBed.flushEffects();

    expect(service.themeId()).toBe('noche');
    expect(service.activeTheme().isDark).toBe(true);
    expect(document.documentElement.getAttribute('data-theme')).toBe('noche');
    expect(localStorage.getItem('casa19-theme')).toBe('noche');
  });

  it('restores saved theme from localStorage on initialization', () => {
    localStorage.setItem('casa19-theme', 'oceano');
    const service = TestBed.inject(ThemeService);
    TestBed.flushEffects();

    expect(service.themeId()).toBe('oceano');
    expect(document.documentElement.getAttribute('data-theme')).toBe('oceano');
  });
});
