import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export type AppIconName = 'inicio' | 'ilse' | 'paseos' | 'seguridad' | 'closet';

@Component({
  selector: 'app-icon',
  standalone: true,
  imports: [CommonModule],
  template: `
    @switch (name) {
      @case ('ilse') {
        <svg [attr.width]="size" [attr.height]="size" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M16 4C18.8 7.6 19.6 11.4 16 15.2C12.4 11.4 13.2 7.6 16 4Z"
            [attr.fill]="onDark ? '#ffffff' : 'currentColor'"
          />
          <path
            d="M27 12.2C23.5 15.2 19.8 16.4 16 15.5C18.6 11.6 22.4 10.6 27 12.2Z"
            [attr.fill]="onDark ? '#ffe4ec' : 'currentColor'"
            opacity="0.92"
          />
          <path
            d="M5 12.2C9.6 10.6 13.4 11.6 16 15.5C12.2 16.4 8.5 15.2 5 12.2Z"
            [attr.fill]="onDark ? '#ffe4ec' : 'currentColor'"
            opacity="0.92"
          />
          <path
            d="M23.5 24.5C19.2 24.2 16.6 21.5 16 16.5C20.5 17.5 23.2 20.3 23.5 24.5Z"
            [attr.fill]="onDark ? '#ffd6e5' : 'currentColor'"
            opacity="0.85"
          />
          <path
            d="M8.5 24.5C8.8 20.3 11.5 17.5 16 16.5C15.4 21.5 12.8 24.2 8.5 24.5Z"
            [attr.fill]="onDark ? '#ffd6e5' : 'currentColor'"
            opacity="0.85"
          />
          <path
            d="M16 9.5C17.8 12 17.8 14.2 16 16C14.2 14.2 14.2 12 16 9.5Z"
            [attr.fill]="onDark ? '#fde68a' : '#f59e0b'"
            opacity="0.95"
          />
          <circle cx="16" cy="16" r="2.7" [attr.fill]="onDark ? '#fde68a' : '#f59e0b'" />
          <circle cx="16" cy="16" r="1.2" fill="#ffffff" />
          <path
            d="M25.5 5.5L26 7L27.5 7.5L26 8L25.5 9.5L25 8L23.5 7.5L25 7L25.5 5.5Z"
            [attr.fill]="onDark ? '#fde68a' : '#f59e0b'"
          />
          <path
            d="M7.5 25.5C10.5 27.2 21.5 27.2 24.5 25.5"
            [attr.stroke]="onDark ? '#fde68a' : '#f472b6'"
            stroke-width="1.6"
            stroke-linecap="round"
            opacity="0.85"
          />
        </svg>
      }
      @case ('inicio') {
        <svg [attr.width]="size" [attr.height]="size" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M5.5 14.5L16 5.5L26.5 14.5"
            [attr.stroke]="onDark ? '#ffffff' : 'currentColor'"
            stroke-width="2.4"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M8 13.5V24.5C8 25.6 8.9 26.5 10 26.5H22C23.1 26.5 24 25.6 24 24.5V13.5L16 6.8L8 13.5Z"
            [attr.fill]="onDark ? 'rgba(255,255,255,0.22)' : 'rgba(234,88,12,0.14)'"
            [attr.stroke]="onDark ? '#ffffff' : 'currentColor'"
            stroke-width="1.8"
            stroke-linejoin="round"
          />
          <path
            d="M16 16.2C14.8 14.8 12.6 15.2 12.6 17.1C12.6 18.8 16 21.2 16 21.2C16 21.2 19.4 18.8 19.4 17.1C19.4 15.2 17.2 14.8 16 16.2Z"
            [attr.fill]="onDark ? '#fde68a' : '#f59e0b'"
          />
        </svg>
      }
      @case ('paseos') {
        <svg [attr.width]="size" [attr.height]="size" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="21.5" cy="10.5" r="4.2" [attr.fill]="onDark ? '#fde68a' : '#f59e0b'" />
          <path
            d="M13 24C13 18.5 14.2 14.5 16.2 11.5"
            [attr.stroke]="onDark ? '#ffffff' : 'currentColor'"
            stroke-width="2.2"
            stroke-linecap="round"
          />
          <path
            d="M16 11.8C13.5 9.2 9.5 9 7 11.2C10 11.4 12.8 12 16 11.8Z"
            [attr.fill]="onDark ? '#ffffff' : 'currentColor'"
          />
          <path
            d="M16 11.8C13 11.8 10 13.5 8.5 16.2C11.3 15 13.8 13.8 16 11.8Z"
            [attr.fill]="onDark ? '#ffffff' : 'currentColor'"
            opacity="0.85"
          />
          <path
            d="M16 11.8C18.5 9.5 21.8 10 23.5 12.2C20.8 12 18.2 12.2 16 11.8Z"
            [attr.fill]="onDark ? '#ffffff' : 'currentColor'"
            opacity="0.9"
          />
          <path
            d="M5.5 24.5C8 22.8 10.5 22.8 13 24.5C15.5 26.2 18 26.2 20.5 24.5C22.5 23.2 24.5 23.2 26.5 24.5"
            [attr.stroke]="onDark ? '#ffffff' : 'currentColor'"
            stroke-width="2.1"
            stroke-linecap="round"
          />
        </svg>
      }
      @case ('seguridad') {
        <svg [attr.width]="size" [attr.height]="size" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M16 4.5L25.5 8.2V15.5C25.5 21.3 21.4 25.7 16 27.5C10.6 25.7 6.5 21.3 6.5 15.5V8.2L16 4.5Z"
            [attr.fill]="onDark ? 'rgba(255,255,255,0.22)' : 'rgba(37,99,235,0.14)'"
            [attr.stroke]="onDark ? '#ffffff' : 'currentColor'"
            stroke-width="2.1"
            stroke-linejoin="round"
          />
          <path
            d="M12 16L14.8 18.8L20.5 13"
            [attr.stroke]="onDark ? '#fde68a' : '#f59e0b'"
            stroke-width="2.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      }
      @case ('closet') {
        <svg [attr.width]="size" [attr.height]="size" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect
            x="9"
            y="5.5"
            width="14"
            height="21"
            rx="7"
            [attr.fill]="onDark ? 'rgba(255,255,255,0.22)' : 'rgba(147,51,234,0.14)'"
            [attr.stroke]="onDark ? '#ffffff' : 'currentColor'"
            stroke-width="2.1"
          />
          <path
            d="M13 11.5L16.5 8.5M13.5 16L19 11"
            [attr.stroke]="onDark ? '#ffffff' : 'currentColor'"
            stroke-width="1.6"
            stroke-linecap="round"
            opacity="0.85"
          />
          <path
            d="M24.5 6L25 7.5L26.5 8L25 8.5L24.5 10L24 8.5L22.5 8L24 7.5L24.5 6Z"
            [attr.fill]="onDark ? '#fde68a' : '#f59e0b'"
          />
        </svg>
      }
    }
  `,
  styles: [`
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      line-height: 0;
    }
  `]
})
export class AppIconComponent {
  @Input({ required: true }) name!: AppIconName;
  @Input() size = 24;
  @Input() onDark = false;
}
