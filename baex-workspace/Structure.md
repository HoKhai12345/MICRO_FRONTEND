# Cấu trúc Dự án

Tài liệu này phác thảo cấu trúc thư mục của dự án `baexpressv2_fe`.

```
/
├── apps/                  # Các ứng dụng có thể triển khai (Deployable applications)
│   ├── auth/              # Ứng dụng micro-frontend xác thực (Auth)
│   │   └── src/app/remote-entry/ # Điểm đầu vào Module Federation
│   ├── sample/            # Ứng dụng micro-frontend mẫu (Sample)
│   │   └── src/app/remote-entry/ # Điểm đầu vào Module Federation
│   └── shell/             # Ứng dụng Shell (host)
│       └── src/app/       # Logic ứng dụng chính
│           ├── components/
│           │   ├── dashboard/      # Component Dashboard (Trang chủ)
│           │   ├── header-toolbar/ # Component Header Toolbar (User menu, Language, Theme)
│           │   ├── layout/         # Layout chính (chứa Sidenav Container)
│           │   └── navbar/         # Component Sidebar Menu (đa cấp)
│           └── app.routes.ts  # Cấu hình định tuyến chính
├── libs/                  # Các thư viện chia sẻ (Shared libraries)
│   ├── feature-auth/      # Thư viện tính năng cho logic xác thực
│   │   └── src/lib/login/    # Smart component Đăng nhập
│   ├── sample-mfe/        # Thư viện tính năng cho ứng dụng sample
│   │   └── src/lib/map-sample/ # Component mẫu tích hợp bản đồ
│   └── shared/            # Mã nguồn chia sẻ được sử dụng giữa các ứng dụng
│       ├── data-access/   # Lớp truy cập dữ liệu (API, State, Auth Service)
│       │   ├── src/lib/auth/          # Services và guards liên quan đến Auth
│       │   ├── src/lib/base/          # Service API cơ sở
│       │   └── src/lib/interceptors/  # Các HTTP interceptors
│       ├── env/           # Cấu hình môi trường
│       │   └── src/lib/   # Các file môi trường (environment.ts, environment.prod.ts)
│       ├── i18n/          # Logic đa ngôn ngữ và tài nguyên
│       │   ├── src/lib/loaders/   # Loaders dịch thuật
│       │   └── src/lib/services/  # Services dịch thuật
│       └── ui-kit/        # Các UI component có thể tái sử dụng
│           ├── src/lib/components/ # Các component UI (ConfirmDialog, etc.)
│           ├── src/lib/map-libre/  # Component bản đồ MapLibre
│           ├── src/lib/services/   # Services liên quan đến UI (ThemeService)
│           └── src/lib/styles/     # Styles toàn cục & biến
├── nx.json                # Cấu hình Nx
├── package.json           # Các phụ thuộc và scripts
├── tsconfig.base.json     # Cấu hình TypeScript cơ sở
└── ...
```
