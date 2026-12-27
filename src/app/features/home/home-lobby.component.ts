import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PaseoService } from '../../core/services/paseo.service';
import { AppIconComponent, AppIconName } from '../../shared/app-icon/app-icon.component';
import { ThemeSwitcherComponent } from '../../shared/theme-switcher/theme-switcher.component';

export interface HomeSectionCard {
  id: string;
  title: string;
  subtitle: string;
  route: string;
  icon: AppIconName;
  gradient: string;
  badge: string;
  badgeBg: string;
  badgeColor: string;
  tags: string[];
  keywords: string;
}

@Component({
  selector: 'app-home-lobby',
  standalone: true,
  imports: [CommonModule, FormsModule, AppIconComponent, ThemeSwitcherComponent],
  templateUrl: './home-lobby.component.html',
  styleUrls: ['./home-lobby.component.scss']
})
export class HomeLobbyComponent {
  private router = inject(Router);
  private paseoService = inject(PaseoService);

  public searchQuery = signal<string>('');

  public todayLabel = computed<string>(() => {
    const days = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
    const months = [
      'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
      'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'
    ];
    const now = new Date();
    return `${days[now.getDay()]} ${now.getDate()} de ${months[now.getMonth()]}`;
  });

  public sections = computed<HomeSectionCard[]>(() => {
    const paseosCount = this.paseoService.allPaseos().length;
    return [
      {
        id: 'ilse',
        title: 'Ilse',
        subtitle: 'Calendario semanal, citas médicas, estética y labiales',
        route: '/ilse',
        icon: 'ilse',
        gradient: 'linear-gradient(135deg, #ff5e8e 0%, #ff94b2 100%)',
        badge: 'Agenda y cuidado',
        badgeBg: '#ffe4ec',
        badgeColor: '#e11d48',
        tags: ['Horario', 'Citas', 'Labiales'],
        keywords: 'ilse horario gimnasio pilates yiyis citas medicas dermatologa fotona labiales renoderm'
      },
      {
        id: 'paseos',
        title: 'Paseos',
        subtitle: 'Diario de viajes, playas, restaurantes y escapadas',
        route: '/paseos',
        icon: 'paseos',
        gradient: 'linear-gradient(135deg, #14b8a6 0%, #fbbf24 100%)',
        badge: `${paseosCount} ${paseosCount === 1 ? 'paseo' : 'paseos'}`,
        badgeBg: '#e0f7f4',
        badgeColor: '#0d9488',
        tags: ['Playas', 'Senderismo', 'Sodas'],
        keywords: 'paseos viajes playas senderismo bosque sombra arboles diria nosara catalinas casas perro loco restaurantes guias vacaciones'
      },
      {
        id: 'seguridad',
        title: 'Seguridad',
        subtitle: 'Cámaras 24/7 con grabador, alarmas y empresas en CR',
        route: '/seguridad',
        icon: 'seguridad',
        gradient: 'linear-gradient(135deg, #3b82f6 0%, #38bdf8 100%)',
        badge: '7 opciones CR',
        badgeBg: '#e0f2fe',
        badgeColor: '#2563eb',
        tags: ['Cámaras 24/7', 'Alarma', 'Checklist'],
        keywords: 'seguridad camaras nvr dvr alarma emapro k9 alfa adt sts securitas monitoreo costa rica'
      },
      {
        id: 'walking-closet',
        title: 'Walking Closet',
        subtitle: 'Propuestas de remodelación del balcón, mirador y acabados',
        route: '/walking-closet',
        icon: 'closet',
        gradient: 'linear-gradient(135deg, #a855f7 0%, #ec4899 100%)',
        badge: '11 fotos',
        badgeBg: '#f3e8ff',
        badgeColor: '#9333ea',
        tags: ['Propuestas', 'Mirador', 'Vidrio'],
        keywords: 'walking closet balcon mirador vidrio gypsum alfombra muebles remodelacion croquis'
      }
    ];
  });

  public filteredSections = computed<HomeSectionCard[]>(() => {
    const q = this.searchQuery().toLowerCase().trim();
    if (!q) return this.sections();
    return this.sections().filter(
      s =>
        s.title.toLowerCase().includes(q) ||
        s.subtitle.toLowerCase().includes(q) ||
        s.keywords.includes(q) ||
        s.tags.some(t => t.toLowerCase().includes(q))
    );
  });

  public openSection(route: string): void {
    this.router.navigate([route]);
  }
}
