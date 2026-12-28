import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { PaseoService } from '../../../core/services/paseo.service';
import { Paseo, PaseoStatus } from '../../../core/models/paseo.model';
import { AppIconComponent } from '../../../shared/app-icon/app-icon.component';
import { ThemeSwitcherComponent } from '../../../shared/theme-switcher/theme-switcher.component';

interface YearGroup {
  year: number;
  paseos: Paseo[];
}

@Component({
  selector: 'app-paseos-lobby',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, AppIconComponent, ThemeSwitcherComponent],
  templateUrl: './paseos-lobby.component.html',
  styleUrls: ['./paseos-lobby.component.scss']
})
export class PaseosLobbyComponent {
  public paseoService = inject(PaseoService);
  private router = inject(Router);

  public searchQuery = signal<string>('');
  public selectedYear = signal<number | 'all'>('all');
  public selectedStatus = signal<PaseoStatus | 'all'>('all');

  public showNewModal = signal<boolean>(false);
  public newTitle = '';
  public newLocation = '';
  public newYear = new Date().getFullYear() + 1;
  public newDates = '';
  public newNights = '';
  public newStatus: PaseoStatus = 'upcoming';

  public filteredGroups = computed<YearGroup[]>(() => {
    const q = this.searchQuery().toLowerCase().trim();
    const yr = this.selectedYear();
    const st = this.selectedStatus();

    const filtered = this.paseoService.allPaseos().filter(p => {
      if (yr !== 'all' && p.year !== yr) return false;
      if (st !== 'all' && p.status !== st) return false;
      if (!q) return true;

      const inBasic =
        p.title.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.datesLabel.toLowerCase().includes(q) ||
        String(p.year).includes(q);

      if (inBasic) return true;

      const allHikes = [...(p.hikes ?? []), ...(p.waterfallHikes ?? [])];
      const inHikes = allHikes.some(
        h =>
          h.title.toLowerCase().includes(q) ||
          h.desc.toLowerCase().includes(q) ||
          'senderismo arboles sombra bosque catarata cataratas'.includes(q)
      );
      if (inHikes) return true;

      return p.days.some(
        d =>
          d.title.toLowerCase().includes(q) ||
          d.foods.some(f => f.title.toLowerCase().includes(q) || f.desc.toLowerCase().includes(q)) ||
          d.beaches.some(b => b.title.toLowerCase().includes(q) || b.desc.toLowerCase().includes(q))
      );
    });

    const map = new Map<number, Paseo[]>();
    for (const p of filtered) {
      const list = map.get(p.year) ?? [];
      list.push(p);
      map.set(p.year, list);
    }

    return Array.from(map.entries())
      .sort((a, b) => b[0] - a[0])
      .map(([year, paseos]) => ({ year, paseos }));
  });

  public openPaseo(id: string): void {
    this.router.navigate(['/paseos', id]);
  }

  public openNewModal(): void {
    this.newTitle = '';
    this.newLocation = '';
    this.newYear = 2027;
    this.newDates = '';
    this.newNights = '';
    this.newStatus = 'upcoming';
    this.showNewModal.set(true);
  }

  public closeNewModal(): void {
    this.showNewModal.set(false);
  }

  public createPaseo(): void {
    if (!this.newTitle.trim() || !this.newLocation.trim()) return;
    const created = this.paseoService.addCustomPaseo({
      title: this.newTitle,
      location: this.newLocation,
      year: Number(this.newYear) || 2027,
      datesLabel: this.newDates,
      nightsLabel: this.newNights,
      status: this.newStatus
    });
    this.closeNewModal();
    this.openPaseo(created.id);
  }
}
