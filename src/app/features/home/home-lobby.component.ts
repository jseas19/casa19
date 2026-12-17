import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PaseoService } from '../../core/services/paseo.service';

export interface HomeSectionCard {
  id: string;
  title: string;
  subtitle: string;
  route: string;
  icon: string;
  gradient: string;
  badge: string;
  tags: string[];
  keywords: string;
}

@Component({
  selector: 'app-home-lobby',
  standalone: true,
  imports: [CommonModule, FormsModule],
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
        icon: '🌸',
        gradient: 'linear-gradient(135deg, #ec4899 0%, #f43f5e 100%)',
        badge: 'Agenda y cuidado',
        tags: ['Horario', 'Citas', 'Labiales'],
        keywords: 'ilse horario gimnasio pilates yiyis citas medicas dermatologa fotona labiales renoderm'
      },
      {
        id: 'paseos',
        title: 'Paseos',
        subtitle: 'Diario de viajes, playas, restaurantes y escapadas',
        route: '/paseos',
        icon: '🌴',
        gradient: 'linear-gradient(135deg, #06b6d4 0%, #f97316 100%)',
        badge: `${paseosCount} ${paseosCount === 1 ? 'paseo' : 'paseos'}`,
        tags: ['Playas', 'Sodas', 'Itinerarios'],
        keywords: 'paseos viajes playas casas perro loco restaurantes guias vacaciones'
      },
      {
        id: 'seguridad',
        title: 'Seguridad',
        subtitle: 'Cámaras 24/7 con grabador, alarmas y empresas en CR',
        route: '/seguridad',
        icon: '🛡️',
        gradient: 'linear-gradient(135deg, #1d4ed8 0%, #0f766e 100%)',
        badge: '7 opciones CR',
        tags: ['Cámaras 24/7', 'Alarma', 'Checklist'],
        keywords: 'seguridad camaras nvr dvr alarma emapro k9 alfa adt sts securitas monitoreo costa rica'
      },
      {
        id: 'walking-closet',
        title: 'Walking Closet',
        subtitle: 'Propuestas de remodelación del balcón, mirador y acabados',
        route: '/walking-closet',
        icon: '🪞',
        gradient: 'linear-gradient(135deg, #7c3aed 0%, #c026d3 100%)',
        badge: '11 fotos',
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
