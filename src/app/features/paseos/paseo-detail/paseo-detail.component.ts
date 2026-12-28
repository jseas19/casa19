import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PaseoService } from '../../../core/services/paseo.service';
import { Paseo, PaseoDay } from '../../../core/models/paseo.model';
import { ThemeSwitcherComponent } from '../../../shared/theme-switcher/theme-switcher.component';

@Component({
  selector: 'app-paseo-detail',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, ThemeSwitcherComponent],
  templateUrl: './paseo-detail.component.html',
  styleUrls: ['./paseo-detail.component.scss']
})
export class PaseoDetailComponent {
  private route = inject(ActivatedRoute);
  public paseoService = inject(PaseoService);

  private paseoId = signal<string>(this.route.snapshot.paramMap.get('id') || '');
  public activeTab = signal<string>('home');
  public dayFilter = signal<'all' | 'food' | 'beach'>('all');
  public hikeFilter = signal<'all' | 'forest' | 'waterfall'>('all');
  public expandedNoteId = signal<string | null>(null);

  public paseo = computed<Paseo | undefined>(() =>
    this.paseoService.getPaseoById(this.paseoId())
  );

  public currentDay = computed<PaseoDay | undefined>(() => {
    const p = this.paseo();
    const tab = this.activeTab();
    return p?.days.find(d => d.id === tab);
  });

  public currentDayIndex = computed<number>(() => {
    const p = this.paseo();
    const tab = this.activeTab();
    if (!p) return -1;
    return p.days.findIndex(d => d.id === tab);
  });

  public stars = [1, 2, 3, 4, 5];

  public switchTab(tabId: string): void {
    this.activeTab.set(tabId);
    this.dayFilter.set('all');
    this.hikeFilter.set('all');
    this.expandedNoteId.set(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  public toggleNote(optionId: string): void {
    this.expandedNoteId.set(this.expandedNoteId() === optionId ? null : optionId);
  }

  public getDayPickedSummary(paseo: Paseo, day: PaseoDay): string {
    const f = day.foods.find(x => this.paseoService.getMemory(paseo.id, x.id).picked);
    const b = day.beaches.find(x => this.paseoService.getMemory(paseo.id, x.id).picked);
    return [f ? `🍽️ ${f.letter}` : '', b ? `🏖️ ${b.letter}` : ''].filter(Boolean).join(' · ');
  }

  public getHikesPickedSummary(paseo: Paseo): string {
    const forestPicked = (paseo.hikes ?? [])
      .filter(h => this.paseoService.getMemory(paseo.id, h.id).picked)
      .map(h => h.letter);
    const waterfallPicked = (paseo.waterfallHikes ?? [])
      .filter(h => this.paseoService.getMemory(paseo.id, h.id).picked)
      .map(h => h.letter);
    return [
      forestPicked.length > 0 ? `🌳 ${forestPicked.join(', ')}` : '',
      waterfallPicked.length > 0 ? `💧 ${waterfallPicked.join(', ')}` : ''
    ]
      .filter(Boolean)
      .join(' · ');
  }
}
