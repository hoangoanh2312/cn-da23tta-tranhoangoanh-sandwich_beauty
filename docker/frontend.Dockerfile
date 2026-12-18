# Bước 1: build React bằng Vite. VITE_* được gắn vào mã lúc build nên phải truyền qua build arg.
FROM node:24-slim AS build
WORKDIR /app
ARG VITE_API_URL=http://localhost:5000/api
ARG VITE_GOOGLE_CLIENT_ID=
ENV VITE_API_URL=$VITE_API_URL VITE_GOOGLE_CLIENT_ID=$VITE_GOOGLE_CLIENT_ID
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

# Bước 2: phục vụ file tĩnh bằng Nginx.
FROM nginx:1.27-alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
