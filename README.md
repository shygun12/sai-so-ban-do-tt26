# Sai số bản đồ TT26 - PWA

Ứng dụng PWA nhỏ để tính **hạn sai diện tích (m²)** và **sai số tương hỗ cạnh (cm)** theo bảng TT26.

## Chạy tại chỗ (dev)
1. Giải nén ZIP
2. `npm install`
3. `npm run dev`
4. Mở URL dev (vite) trên điện thoại hoặc máy tính

## Build & Deploy
- `npm run build`
- Triển khai `dist` lên Vercel, Netlify hoặc GitHub Pages.

## Lưu ý
- Ứng dụng sử dụng Service Worker (sw.js) để cache app shell và hỗ trợ offline.
- Đã bao gồm icon 192x192 và 512x512 trong `public/icons`.
