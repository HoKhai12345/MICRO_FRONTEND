import {
  Component,
  DOCUMENT,
  effect,
  inject,
  output,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatToolbar } from '@angular/material/toolbar';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatMenu, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';
import { MatTooltip } from '@angular/material/tooltip';
import { MatDivider } from '@angular/material/list';
import { LanguageService } from '@baexpress/i18n';
import { ThemeService } from '@baexpress/ui-kit';
import { AuthService } from '@baexpress/data-access';

@Component({
  selector: 'app-header-toolbar',
  standalone: true,
  imports: [
    CommonModule,
    MatToolbar,
    MatIconButton,
    MatIcon,
    MatMenu,
    MatMenuItem,
    MatMenuTrigger,
    MatTooltip,
    MatDivider,
  ],
  templateUrl: './header-toolbar.component.html',
  styleUrl: './header-toolbar.component.css',
})
export class HeaderToolbarComponent {
  private languageService = inject(LanguageService);
  public themeService = inject(ThemeService);
  private authService = inject(AuthService);
  private router = inject(Router);
  private document = inject(DOCUMENT);

  toggleSidebar = output<void>();

  currentLang = this.languageService.currentLang;
  currentUser = this.authService.currentUser;

  isDarkMode = signal(false);

  constructor() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      this.isDarkMode.set(true);
    }

    // Effect để cập nhật class trên body khi isDarkMode thay đổi
    effect(() => {
      if (this.isDarkMode()) {
        this.document.body.classList.add('dark-mode');
        localStorage.setItem('theme', 'dark');
      } else {
        this.document.body.classList.remove('dark-mode');
        localStorage.setItem('theme', 'light');
      }
    });
  }

  onToggleSidebar() {
    this.toggleSidebar.emit();
  }

  toggleTheme() {
    this.isDarkMode.update((v) => !v);
  }
  changeLang(lang: 'vi' | 'en') {
    this.languageService.changeLang(lang);
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/auth/login']);
  }
}
