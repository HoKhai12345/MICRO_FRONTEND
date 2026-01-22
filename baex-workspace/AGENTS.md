# Hướng dẫn Nhà phát triển cho AI Agents

Tài liệu này cung cấp ngữ cảnh, quy ước và hướng dẫn cho các AI agents làm việc trên dự án `baexpressv2_fe`.

## Công nghệ sử dụng (Tech Stack)

- **Framework:** Angular
- **Công cụ Monorepo:** Nx
- **Kiến trúc:** Micro-frontends với Module Federation
- **Ngôn ngữ:** TypeScript
- **Linting:** ESLint
- **Formatting:** Prettier
- **Hệ thống Build:** Webpack (với Module Federation)
- **Thư viện UI:** Angular Material
- **CSS Framework:** TailwindCSS

## Cấu trúc Dự án (Nx & Monorepo)

Dự án tuân theo cấu trúc Nx monorepo tiêu chuẩn:

### `apps/`

Chứa các ứng dụng có thể triển khai (deployable applications).

- **shell:** Ứng dụng host (chính) tải các micro-frontends khác. Chứa `LayoutComponent` chính và `DashboardComponent`.
- **auth:** Một ứng dụng micro-frontend remote chịu trách nhiệm cho các tính năng xác thực. Nó expose (công khai) các routes thông qua Module Federation nhưng ủy quyền logic cho `libs/feature-auth`.
- **sample:** Một ứng dụng micro-frontend remote mẫu, chứa ví dụ về tích hợp bản đồ (MapLibre).

### `libs/`

Chứa mã nguồn chia sẻ và các tính năng. Code nên được module hóa thành các thư viện để tăng khả năng tái sử dụng và build nhanh hơn.

- **feature-\*:** Các thư viện triển khai các tính năng nghiệp vụ cụ thể (ví dụ: `libs/feature-auth`). Chúng chứa các smart components (Login) và logic định tuyến (routing).
- **sample-mfe:** Thư viện chứa logic và components cho ứng dụng sample (ví dụ: `MapSampleComponent`).
- **shared/ui-kit:** Các component Dumb/Presentational có thể tái sử dụng trong toàn bộ dự án. Cũng chứa các styles toàn cục và biến. Bao gồm `MapLibreComponent`.
- **shared/data-access:** Services, quản lý trạng thái (Signals), và logic tương tác API (ví dụ: `AuthService`).
- **shared/i18n:** Logic đa ngôn ngữ và tài nguyên (assets).
- **shared/env:** Cấu hình môi trường.

## Quy ước (Conventions)

### Angular

- **Standalone Components:** Ưu tiên sử dụng standalone components ở mọi nơi có thể.
- **OnPush Change Detection:** Sử dụng `ChangeDetectionStrategy.OnPush` làm mặc định để tối ưu hiệu năng.
- **Signals:** Tận dụng Angular Signals cho quản lý trạng thái reactive khi thích hợp (ví dụ: trong `AuthService`).
- **Dependency Injection:** Sử dụng `inject` trong `@angular/core` thay vì dùng constructor.
- **View Encapsulation:** Sử dụng `ViewEncapsulation.None` cho các layout components nếu chúng cần kế thừa styles toàn cục (như Material Icons).

### Styles (SCSS)

- **Variables:** Sử dụng alias `@use 'variables' as *;` để import các biến toàn cục. Điều này được cấu hình qua `stylePreprocessorOptions` trong `project.json`.
- **Structure:** Giữ styles theo dạng module. Styles toàn cục nằm trong `libs/shared/ui-kit/src/lib/styles`.
- **TailwindCSS:** TailwindCSS đã được cấu hình cho dự án. Sử dụng các utility classes để style khi có thể.
- **Angular Material:** Angular Material đã được tích hợp. Các theme tùy chỉnh được định nghĩa trong `styles.scss` của mỗi app.

### Nx & Module Federation

- **Boundaries:** Tôn trọng ranh giới module. Các Apps nên import từ libs, không import từ các apps khác. Libs nên có public APIs được định nghĩa rõ ràng (`index.ts`).
- **Tags:** Sử dụng tags trong `nx.json` để thực thi các ràng buộc phụ thuộc (ví dụ: `scope:shared`, `type:feature`).
- **Remote Entry:** Các ứng dụng remote (như `auth`) nên expose routes thông qua `remote-entry/entry.routes.ts`, file này sẽ import components từ các feature libs.

### Phong cách Code (Coding Style)

- Tuân thủ các quy tắc được định nghĩa trong `.editorconfig`, `eslint.config.mjs`, và `.prettierrc`.
- Đảm bảo strict typing trong TypeScript. Tránh sử dụng `any`.
- **Comment:** Sử dụng tiếng Việt cho tất cả các comment trong code để đảm bảo sự thống nhất và dễ hiểu cho đội ngũ phát triển.

### Quy ước Đặt tên (Naming Conventions)

#### Files & Directories

- **File Names:** Sử dụng `kebab-case`.
  - Ví dụ: `user-profile.component.ts`, `auth.service.ts`.
- **Directory Names:** Sử dụng `kebab-case`.
  - Ví dụ: `libs/feature-auth`, `apps/auth`.

#### Code

- **Class Names:** Sử dụng `PascalCase`. Tên class nên khớp với tên file.
  - Ví dụ: `UserProfileComponent` (trong `user-profile.component.ts`).
- **Interface Names:** Sử dụng `PascalCase`. Không sử dụng prefix `I`.
  - Ví dụ: `User`, `AuthResponse`.
- **Variable, Function & Method Names:** Sử dụng `camelCase`.
  - Ví dụ: `getUserProfile()`, `isLoggedIn`, `logoutAllDevice()`.
- **Constants:** Sử dụng `UPPER_SNAKE_CASE` cho hằng số (const).
  - Ví dụ: `MAX_RETRY_COUNT`, `API_URL`.

#### Git & Version Control

- **Branch Names:** `type/short-description` (sử dụng `kebab-case` cho description).
  - Các loại (types): `feature`, `fix`, `hotfix`, `chore`, `refactor`.
  - Ví dụ: `feature/login-page`, `fix/header-alignment`.
- **Commit Messages:** Tuân theo [Conventional Commits](https://www.conventionalcommits.org/).
  - Format: `type(scope)-(taskid): description`
  - `type`: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `chore`, `poc`.
  - `scope`: Tên app hoặc lib bị ảnh hưởng (ví dụ: `auth`, `ui`).
  - `description`: Mô tả ngắn gọn, bắt đầu bằng động từ nguyên thể, chữ thường.
  - `taskid`: là mã task trên Jira. Ví dụ: `BAEUP-1987`,`BAEUP-2009`
  - Ví dụ: `feat(auth)-(BAEUP-2009): add login component`, `fix(ui)-(BAEUP-1987): update button styles`.

## Import Paths (Aliases)

Dự án sử dụng các alias sau (được định nghĩa trong `tsconfig.base.json`):

- `@baexpress/ui-kit`: `libs/shared/ui-kit`
- `@baexpress/data-access`: `libs/shared/data-access`
- `@baexpress/env`: `libs/shared/env`
- `@baexpress/i18n`: `libs/shared/i18n`
- `@baexpress/feature-auth`: `libs/feature-auth`
- `@baexpress/sample-mfe`: `libs/sample-mfe`

## Quy trình làm việc cho Agents

1. **Phân tích (Analyze):** Kiểm tra `Structure.md` để hiểu vị trí các file.
2. **Lập kế hoạch (Plan):** Xác định xem tác vụ yêu cầu tạo thư viện mới hay sửa đổi thư viện hiện có.
3. **Triển khai (Implement):** Viết code tuân thủ các quy ước ở trên.
4. **Kiểm tra (Verify):** Đảm bảo không có phụ thuộc vòng (circular dependencies) được đưa vào.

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

<!-- nx configuration start-->
<!-- Leave the start & end comments to automatically receive updates. -->

# Hướng dẫn chung khi làm việc với Nx

- Khi chạy các tác vụ (ví dụ: build, lint, test, e2e, v.v.), luôn ưu tiên chạy tác vụ thông qua `nx` (tức là `nx run`, `nx run-many`, `nx affected`) thay vì sử dụng trực tiếp các công cụ bên dưới.
- Bạn có quyền truy cập vào máy chủ Nx MCP và các công cụ của nó, hãy sử dụng chúng để giúp người dùng.
- Khi trả lời các câu hỏi về kho lưu trữ (repository), hãy sử dụng công cụ `nx_workspace` trước để hiểu kiến trúc không gian làm việc (workspace) nếu có thể.
- Khi làm việc trong các dự án riêng lẻ, hãy sử dụng công cụ mcp `nx_project_details` để phân tích và hiểu cấu trúc cũng như các phụ thuộc cụ thể của dự án.
- Đối với các câu hỏi xoay quanh cấu hình nx, các thực hành tốt nhất (best practices) hoặc nếu bạn không chắc chắn, hãy sử dụng công cụ `nx_docs` để nhận tài liệu cập nhật, có liên quan. Luôn sử dụng công cụ này thay vì giả định về cấu hình nx.
- Nếu người dùng cần trợ giúp về lỗi cấu hình Nx hoặc đồ thị dự án (project graph), hãy sử dụng công cụ `nx_workspace` để nhận bất kỳ lỗi nào.

<!-- nx configuration end-->
