import { Component, Inject, PLATFORM_ID, effect, signal } from '@angular/core';
import { AddDeliveryComponent } from './components/add-delivery/add-delivery.component';
import { ListDeliveryComponent } from './components/list-delivery/list-delivery.component';
import { isPlatformBrowser, DOCUMENT } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [AddDeliveryComponent, ListDeliveryComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'delivery-system';

  isDark = false;

  constructor(@Inject(PLATFORM_ID) private platformId: Object, @Inject(DOCUMENT) private document: Document) {
    if (isPlatformBrowser(this.platformId)) {
      const saved = localStorage.getItem('theme');
      if (saved === 'dark') {
        this.isDark = true;
      } else if (saved === 'light') {
        this.isDark = false;
      } else {
        const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
        this.isDark = prefersDark;
      }
      this.applyThemeClass();
    }
  }

  toggleTheme(): void {
    this.isDark = !this.isDark;
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('theme', this.isDark ? 'dark' : 'light');
    }
    this.applyThemeClass();
  }

  private applyThemeClass(): void {
    const html = this.document.documentElement;
    if (this.isDark) {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
  }
}
