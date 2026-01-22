import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '@baexpress/data-access';
import { LanguageService } from '@baexpress/i18n';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatMenuModule } from '@angular/material/menu';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ConfirmDialogComponent } from '@baexpress/ui-kit';

@Component({
  selector: 'lib-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    TranslatePipe,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    MatProgressSpinnerModule,
    MatMenuModule,
    MatDialogModule
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  username = '';
  password = '';
  hidePassword = true;
  isLoading = signal(false);
  public translate = inject(TranslateService);
  private authService = inject(AuthService);
  public languageService = inject(LanguageService);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);
  private dialog = inject(MatDialog);

  async onLogin() {
    if (!this.username || !this.password) {
      this.showError(this.translate.instant('AUTH.LOGIN.ERROR_MISSING_INFO'));
      return;
    }

    this.isLoading.set(true);
    this.performLogin(this.username, this.password);
  }

  performLogin(username: string, password: string) {
    this.authService
      .login({ username, password })
      .subscribe({
        next: (response) => {
          this.isLoading.set(false);
          if (response.state) {
            this.showSuccess(this.translate.instant('AUTH.LOGIN.SUCCESS'));
            this.router.navigate(['/']);
          } else {
            if (response.code === 302) {
              const dialogRef = this.dialog.open(ConfirmDialogComponent, {
                data: {
                  title: this.translate.instant('LOGIN.CONFIRM_TITLE'),
                  message: this.translate.instant('LOGIN.FORCE_LOGOUT_MESSAGE'),
                  confirmText: this.translate.instant('LOGIN.CONFIRM_OK'),
                  cancelText: this.translate.instant('LOGIN.CONFIRM_CANCEL'),
                  type: 'warning'
                }
              });

              dialogRef.afterClosed().subscribe(result => {
                if (result) {
                  this.isLoading.set(true);
                  this.authService.logoutAllDevice(response.data.Id).subscribe({
                    next: () => {
                      this.performLogin(username, password);
                    },
                    error: () => {
                      this.isLoading.set(false);
                      this.showError(
                        this.translate.instant('AUTH.LOGIN.ERROR')
                      );
                    }
                  });
                }
              });
            } else {
              this.showError(this.translate.instant('AUTH.LOGIN.ERROR'));
            }
          }
        },
        error: (err) => {
          this.isLoading.set(false);
          const message =
            err?.error?.message ||
            this.translate.instant('AUTH.LOGIN.ERROR_GENERIC');
          this.showError(message);
          console.error(err);
        },
      });
  }

  changeLanguage(lang: 'vi' | 'en') {
    this.languageService.changeLang(lang);
  }

  private showError(message: string) {
    this.snackBar.open(message, this.translate.instant('COMMON.CLOSE'), {
      duration: 5000,
      horizontalPosition: 'center',
      verticalPosition: 'bottom',
    });
  }

  private showSuccess(message: string) {
    this.snackBar.open(message, 'OK', {
      duration: 3000,
      horizontalPosition: 'center',
      verticalPosition: 'bottom',
    });
  }
}
