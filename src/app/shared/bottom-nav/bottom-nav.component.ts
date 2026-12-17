import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map, startWith } from 'rxjs';
import { AppIconComponent, AppIconName } from '../app-icon/app-icon.component';

interface NavTab {
  label: string;
  icon: AppIconName;
  route: string;
  exact: boolean;
  accent: string;
  activeBg: string;
}

@Component({
  selector: 'app-bottom-nav',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, AppIconComponent],
  templateUrl: './bottom-nav.component.html',
  styleUrls: ['./bottom-nav.component.scss']
})
export class BottomNavComponent {
  private router = inject(Router);

  private currentUrl = toSignal(
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      map(e => e.urlAfterRedirects),
      startWith(this.router.url)
    ),
    { initialValue: this.router.url }
  );

  // Hide inside /paseos/:id where the trip detail has its own day-switcher bottom bar
  public isVisible = computed<boolean>(() => {
    const url = this.currentUrl() || '/';
    return !/^\/paseos\/[^/]+/.test(url);
  });

  public tabs: NavTab[] = [
    {
      label: 'Inicio',
      icon: 'inicio',
      route: '/',
      exact: true,
      accent: '#ea580c',
      activeBg: 'linear-gradient(135deg, #f59e0b 0%, #fb7185 100%)'
    },
    {
      label: 'Ilse',
      icon: 'ilse',
      route: '/ilse',
      exact: false,
      accent: '#e11d48',
      activeBg: 'linear-gradient(135deg, #f43f5e 0%, #f472b6 100%)'
    },
    {
      label: 'Paseos',
      icon: 'paseos',
      route: '/paseos',
      exact: false,
      accent: '#0d9488',
      activeBg: 'linear-gradient(135deg, #0d9488 0%, #f59e0b 100%)'
    },
    {
      label: 'Seguridad',
      icon: 'seguridad',
      route: '/seguridad',
      exact: false,
      accent: '#2563eb',
      activeBg: 'linear-gradient(135deg, #2563eb 0%, #38bdf8 100%)'
    },
    {
      label: 'Closet',
      icon: 'closet',
      route: '/walking-closet',
      exact: false,
      accent: '#9333ea',
      activeBg: 'linear-gradient(135deg, #9333ea 0%, #ec4899 100%)'
    }
  ];
}
