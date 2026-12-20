import { CommonModule } from '@angular/common';
import { Component, ElementRef, HostListener, Input, inject, signal } from '@angular/core';
import { AppThemeId, ThemeService } from '../../core/services/theme.service';

@Component({
  selector: 'app-theme-switcher',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './theme-switcher.component.html',
  styleUrls: ['./theme-switcher.component.scss'],
})
export class ThemeSwitcherComponent {
  @Input() variant: 'hero' | 'surface' = 'hero';

  private readonly hostRef = inject(ElementRef<HTMLElement>);
  public readonly themeService = inject(ThemeService);

  public readonly isOpen = signal<boolean>(false);

  public toggle(event: MouseEvent): void {
    event.stopPropagation();
    this.isOpen.update(open => !open);
  }

  public selectTheme(id: AppThemeId, event: MouseEvent): void {
    event.stopPropagation();
    this.themeService.setTheme(id);
    this.isOpen.set(false);
  }

  @HostListener('document:click', ['$event'])
  public onDocumentClick(event: MouseEvent): void {
    if (!this.isOpen()) return;
    const target = event.target as Node | null;
    if (target && !this.hostRef.nativeElement.contains(target)) {
      this.isOpen.set(false);
    }
  }

  @HostListener('document:keydown.escape')
  public onEscape(): void {
    if (this.isOpen()) {
      this.isOpen.set(false);
    }
  }
}
