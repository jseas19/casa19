import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AppIconComponent } from '../../shared/app-icon/app-icon.component';
import { ThemeSwitcherComponent } from '../../shared/theme-switcher/theme-switcher.component';

type ClosetCategory = 'all' | 'propuesta' | 'mirador' | 'acabados' | 'actual';

interface ClosetPhoto {
  id: string;
  title: string;
  subtitle: string;
  src: string;
  category: Exclude<ClosetCategory, 'all'>;
  categoryLabel: string;
}

@Component({
  selector: 'app-walking-closet-page',
  standalone: true,
  imports: [CommonModule, RouterLink, AppIconComponent, ThemeSwitcherComponent],
  templateUrl: './walking-closet-page.component.html',
  styleUrls: ['./walking-closet-page.component.scss']
})
export class WalkingClosetPageComponent {
  public selectedCategory = signal<ClosetCategory>('all');
  public activePhoto = signal<ClosetPhoto | null>(null);

  public photos: ClosetPhoto[] = [
    {
      id: 'prop-1',
      title: 'Perspectiva Walking Closet',
      subtitle: 'Propuesta principal con muebles en ambos extremos y vidrio panorámico',
      src: 'walking-closet/perspectiva_walking_closet.jpg',
      category: 'propuesta',
      categoryLabel: 'Propuesta'
    },
    {
      id: 'prop-2',
      title: 'Walking Closet — Mixto con Zapatera',
      subtitle: 'Distribución mixta con espacio dedicado para calzado',
      src: 'walking-closet/perspectiva_walking_closet_mixto_zapatera.jpg',
      category: 'propuesta',
      categoryLabel: 'Propuesta'
    },
    {
      id: 'prop-3',
      title: 'Walking Closet — Doble Tubo',
      subtitle: 'Configuración con doble tubo para maximizar colgado',
      src: 'walking-closet/perspectiva_walking_closet_doble_tubo.jpg',
      category: 'propuesta',
      categoryLabel: 'Propuesta'
    },
    {
      id: 'prop-4',
      title: 'Walking Closet — Compacto',
      subtitle: 'Versión más compacta conservando amplitud visual',
      src: 'walking-closet/perspectiva_walking_closet_compacto.jpg',
      category: 'propuesta',
      categoryLabel: 'Propuesta'
    },
    {
      id: 'mir-1',
      title: 'Mirador — Propuesta Final',
      subtitle: 'Balcón convertido en mirador interno cerrado con vidrio de piso a cielo',
      src: 'walking-closet/mirador_propuesta_final.jpg',
      category: 'mirador',
      categoryLabel: 'Mirador'
    },
    {
      id: 'mir-2',
      title: 'Mirador — Solo Barandas de Vidrio',
      subtitle: 'Alternativa abierta con barandas de vidrio limpio',
      src: 'walking-closet/mirador_solo_barandas_vidrio.jpg',
      category: 'mirador',
      categoryLabel: 'Mirador'
    },
    {
      id: 'acab-1',
      title: 'Piso Alfombra Gris Oscuro',
      subtitle: 'Prueba de acabado con alfombra gris oscuro',
      src: 'walking-closet/piso_alfombra_gris_oscuro.jpg',
      category: 'acabados',
      categoryLabel: 'Acabados'
    },
    {
      id: 'acab-2',
      title: 'Piso Alfombra Gris — Sin Puerta',
      subtitle: 'Integración continua eliminando la puerta corrediza de metal',
      src: 'walking-closet/piso_alfombra_gris_sin_puerta.jpg',
      category: 'acabados',
      categoryLabel: 'Acabados'
    },
    {
      id: 'act-1',
      title: 'Croquis de Distribución',
      subtitle: 'Esquema base con dos muebles en los extremos',
      src: 'walking-closet/walking-closet.png',
      category: 'actual',
      categoryLabel: 'Referencia'
    },
    {
      id: 'act-2',
      title: 'Estado Actual — Vista 1',
      subtitle: 'Fotografía original del balcón antes de remodelación',
      src: 'walking-closet/c1.jpg',
      category: 'actual',
      categoryLabel: 'Actual'
    },
    {
      id: 'act-3',
      title: 'Estado Actual — Vista 2',
      subtitle: 'Referencia de proporciones exactas del espacio actual',
      src: 'walking-closet/c2.jpg',
      category: 'actual',
      categoryLabel: 'Actual'
    }
  ];

  public filteredPhotos = computed<ClosetPhoto[]>(() => {
    const cat = this.selectedCategory();
    if (cat === 'all') return this.photos;
    return this.photos.filter(p => p.category === cat);
  });

  public openPhoto(photo: ClosetPhoto): void {
    this.activePhoto.set(photo);
  }

  public closePhoto(): void {
    this.activePhoto.set(null);
  }
}
