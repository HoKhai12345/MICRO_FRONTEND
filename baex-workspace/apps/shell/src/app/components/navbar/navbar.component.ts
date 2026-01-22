import { Component, inject, signal, OnInit, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { MatIcon } from '@angular/material/icon';
import { MatButton } from '@angular/material/button';
import { MatExpansionModule } from '@angular/material/expansion';
import { TranslatePipe } from '@ngx-translate/core';
import { AuthService, MenuItem as AuthMenuItem } from '@baexpress/data-access';

export interface MenuItem {
  label: string;
  icon?: string;
  path?: string;
  children?: MenuItem[];
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    RouterLinkActive,
    MatIcon,
    MatButton,
    MatExpansionModule,
    TranslatePipe
  ],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  menuItems = signal<MenuItem[]>([]);

  constructor() {
    effect(() => {
      const user = this.authService.currentUser();
      if (user && user.menus) {
        const builtMenu = this.buildMenuHierarchy(user.menus);
        this.menuItems.set(builtMenu);
      } else {
        this.menuItems.set([]);
      }
    });
  }

  private buildMenuHierarchy(flatMenus: AuthMenuItem[]): MenuItem[] {
    const menuMap = new Map<string, MenuItem & { id: string; parentId: string | null; order: number }>();
    const rootMenus: (MenuItem & { order: number })[] = [];

    // 1. Tạo Map chứa tất cả các menu item
    flatMenus.forEach(item => {
      // Bỏ qua check Visible
      // Chuẩn hóa ID về lowercase để tránh lỗi case-sensitive
      const id = item.Id ? item.Id.toLowerCase() : '';
      const parentId = item.ParentId ? item.ParentId.toLowerCase() : null;

      if (id) {
        menuMap.set(id, {
          id: id,
          parentId: parentId,
          label: item.name,
          path: item.url || undefined,
          icon: item.icon || 'circle', // Sẽ được cập nhật lại ở bước 3
          children: [],
          order: item.Order
        });
      }
    });

    // 2. Xây dựng cây phân cấp
    menuMap.forEach(item => {
      // Nếu ParentId là null hoặc rỗng hoặc GUID rỗng -> Root
      const isRoot = !item.parentId || item.parentId === '00000000-0000-0000-0000-000000000000';

      if (isRoot) {
        rootMenus.push(item);
      } else {
        // Nếu có ParentId, tìm cha
        const parent = menuMap.get(item.parentId!);
        if (parent) {
          parent.children?.push(item);
        } else {
          // Trường hợp có ParentId nhưng không tìm thấy cha trong danh sách -> Hiển thị như Root
          rootMenus.push(item);
        }
      }
    });

    // 3. Sắp xếp theo Order và cập nhật Icon theo level
    const processMenus = (items: (MenuItem & { order: number })[], level: number) => {
      items.sort((a, b) => a.order - b.order);
      items.forEach(item => {
        // Cập nhật icon theo rule: Root -> Plus, Level 2 -> Minus, Level 3 -> Small Circle
        if (level === 1) {
          item.icon = 'add';
        } else if (level === 2) {
          item.icon = 'remove';
        } else {
          item.icon = 'fiber_manual_record'; // Small circle
        }

        if (item.children && item.children.length > 0) {
          processMenus(item.children as (MenuItem & { order: number })[], level + 1);
        } else {
            delete item.children;
        }
      });
    };

    processMenus(rootMenus, 1);

    return rootMenus;
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/auth/login']);
  }
}
