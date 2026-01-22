# Tài liệu Dự án

Để biết thông tin chi tiết về cấu trúc dự án và hướng dẫn cho các agents/nhà phát triển, vui lòng tham khảo:

- [Structure.md](Structure.md): Tổng quan về cấu trúc thư mục của dự án.
- [AGENTS.md](AGENTS.md): Hướng dẫn cho nhà phát triển, công nghệ sử dụng (tech stack), các quy ước (bao gồm **Quy ước Đặt tên**), và quy trình làm việc cho các agents.

## Hướng dẫn tạo Libs, Component, Service

**1. Tạo thư viện (Library)**
Tạo thư viện tên là `ui-kit`:
```bash
npx nx g @nx/angular:library libs/shared/ui-kit --style=scss
```

**2. Tạo Service**
Tạo `auth.service.ts` trong thư mục `services` tại project `auth`:
```bash
npx nx g @nx/angular:service services/auth --project=auth
```

**3. Tạo Component**
Tạo component `custom-grid` trong thư mục `custom-grid` tại thư viện `shared/ui-kit`:
```bash
npx nx g @nx/angular:component libs/shared/ui-kit/src/lib/custom-grid/custom-grid --type=component
```
**4.Tạo remote (project)**
Tạo `project sample` kết nối vào shell
```bash
npx nx g @nx/angular:remote apps/sample --host=shell
```
