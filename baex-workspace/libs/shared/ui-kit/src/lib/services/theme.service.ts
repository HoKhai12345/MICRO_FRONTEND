import { Injectable, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {

  private document = inject(DOCUMENT);
  /**
   * Set màu chủ đạo cho Tenant
   * @param hexColor Mã màu HEX (VD: #013290)
   */
  setPrimaryColor(hexColor: string) {
    const palette = this.computePalette(hexColor);
    const root = this.document.documentElement;

    // Set các biến CSS vào :root hoặc body
    Object.keys(palette).forEach((key) => {
      root.style.setProperty(`--baexpress-primary-${key}`, palette[key]);
    });

    // Set biến RGB để sử dụng độ mờ (VD: 1, 50, 144)
    const rgb = this.hexToRgb(hexColor);
    root.style.setProperty(
      '--baexpress-primary-rgb',
      `${rgb.r}, ${rgb.g}, ${rgb.b}`
    );

    // Set độ tương phản (màu chữ trên nền màu)
    Object.keys(palette).forEach((key) => {
      const contrastColor = this.getContrastColor(palette[key]);
      root.style.setProperty(
        `--baexpress-primary-contrast-${key}`,
        contrastColor
      );
    });
  }

  private computePalette(hex: string): { [key: string]: string } {
    return {
      50: this.mix('#ffffff', hex, 90),
      100: this.mix('#ffffff', hex, 80),
      200: this.mix('#ffffff', hex, 60),
      300: this.mix('#ffffff', hex, 40),
      400: this.mix('#ffffff', hex, 20),
      500: hex,
      600: this.mix('#000000', hex, 10),
      700: this.mix('#000000', hex, 20),
      800: this.mix('#000000', hex, 30),
      900: this.mix('#000000', hex, 40),
      A100: this.mix('#ffffff', hex, 50),
      A200: this.mix('#ffffff', hex, 30),
      A400: this.mix('#ffffff', hex, 10),
      A700: this.mix('#000000', hex, 10),
    };
  }

  // Hàm giả lập SCSS mix()
  private mix(color1: string, color2: string, weight: number) {
    const c1 = this.hexToRgb(color1);
    const c2 = this.hexToRgb(color2);
    const w = weight / 100;
    const w2 = 1 - w;

    const r = Math.round(c1.r * w + c2.r * w2);
    const g = Math.round(c1.g * w + c2.g * w2);
    const b = Math.round(c1.b * w + c2.b * w2);

    return this.rgbToHex(r, g, b);
  }

  private hexToRgb(hex: string) {
    const shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
    hex = hex.replace(shorthandRegex, (m, r, g, b) => r + r + g + g + b + b);
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
      ? {
          r: parseInt(result[1], 16),
          g: parseInt(result[2], 16),
          b: parseInt(result[3], 16),
        }
      : { r: 0, g: 0, b: 0 };
  }

  private rgbToHex(r: number, g: number, b: number) {
    return (
      '#' +
      ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase()
    );
  }

  // Tính toán màu tương phản đơn giản (Trắng hoặc Đen)
  private getContrastColor(hex: string): string {
    const rgb = this.hexToRgb(hex);
    // Công thức tính độ sáng (Luma)
    const yiq = (rgb.r * 299 + rgb.g * 587 + rgb.b * 114) / 1000;
    return yiq >= 128 ? '#000000' : '#ffffff';
  }
}
