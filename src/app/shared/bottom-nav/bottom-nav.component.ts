import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map, startWith } from 'rxjs';

interface NavTab {
  label: string;
  icon: string;
  route: string;
  exact: boolean;
}

@Component({
  selector: 'app-bottom-nav',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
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
    { label: 'Inicio', icon: '🏡', route: '/', exact: true },
    { label: 'Ilse', icon: '🌸', route: '/ilse', exact: false },
    { label: 'Paseos', icon: '🌴', route: '/paseos', exact: false },
    { label: 'Seguridad', icon: '🛡️', route: '/seguridad', exact: false },
    { label: 'Closet', icon: '🪞', route: '/walking-closet', exact: false }
  ];
}
