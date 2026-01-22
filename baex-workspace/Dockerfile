# Stage 1: Build ứng dụng
FROM node:20-alpine AS build
WORKDIR /app

# Copy package files để tận dụng Docker cache
COPY package.json package-lock.json ./
RUN npm install

# Copy toàn bộ mã nguồn
COPY . .

# Build ứng dụng cụ thể (ví dụ: shell, customer, hoặc order)
# Thay [APP_NAME] bằng tên app tương ứng khi build
ARG APP_NAME
RUN npx nx build ${APP_NAME} --prod

# Stage 2: Serve bằng Nginx
FROM nginx:stable-alpine
ARG APP_NAME

# Copy cấu hình Nginx tùy chỉnh
COPY ./nginx.conf /etc/nginx/conf.d/default.conf

# Copy build output từ stage 1
COPY --from=build /app/dist/apps/${APP_NAME} /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
