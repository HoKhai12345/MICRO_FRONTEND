import { Component, inject, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogModule, MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

export interface ConfirmDialogData {
  title?: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  type?: 'info' | 'warning' | 'error';
}

@Component({
  selector: 'lib-confirm-dialog',
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatButtonModule, MatIconModule],
  template: `
    <div class="p-6 min-w-[400px]">
      <div class="flex items-center gap-3 mb-4">
        <div
          [ngClass]="{
            'bg-blue-100 text-blue-600': !data.type || data.type === 'info',
            'bg-yellow-100 text-yellow-600': data.type === 'warning',
            'bg-red-100 text-red-600': data.type === 'error'
          }"
          class="flex items-center justify-center w-10 h-10 rounded-full"
        >
          <mat-icon>
            {{
              data.type === 'warning'
                ? 'warning'
                : data.type === 'error'
                ? 'error'
                : 'info'
            }}
          </mat-icon>
        </div>
        <h2 class="text-xl font-semibold m-0">
          {{ data.title || 'Xác nhận' }}
        </h2>
      </div>

      <div class="mb-6 text-gray-600 leading-relaxed">
        {{ data.message }}
      </div>

      <div class="flex justify-end gap-3">
        <button mat-stroked-button [mat-dialog-close]="false" class="px-6">
          {{ data.cancelText || 'Hủy' }}
        </button>
        <button
          mat-flat-button
          [color]="data.type === 'error' ? 'warn' : 'primary'"
          [mat-dialog-close]="true"
          cdkFocusInitial
          class="px-6"
        >
          {{ data.confirmText || 'Đồng ý' }}
        </button>
      </div>
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
      }
    `,
  ],
})
export class ConfirmDialogComponent {
  public data = inject<ConfirmDialogData>(MAT_DIALOG_DATA);
  public dialogRef = inject(MatDialogRef<ConfirmDialogComponent>);
}
