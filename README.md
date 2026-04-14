# Note App MVP

Basit bir not defteri uygulaması.

## Yapı

- `backend/`: Node.js + Express + MongoDB auth backend.
- `frontend/`: React + Vite frontend.
- `index.html`, `style.css`, `app.js`: GitHub Pages için statik demo.

## GitHub Pages Yayını

Bu klasörü GitHub Pages olarak yayınlamak istiyorsanız:

1. GitHub'da yeni repo oluşturun.
2. Uzak repo URL'sini ekleyin:
   ```bash
   git remote add origin <repo-url>
   ```
3. Ana branşa gönderin:
   ```bash
   git push -u origin main
   ```

## Lokal Kullanım

- `index.html` dosyasını tarayıcıda açarak statik demo çalışır.
- Backend için `backend/package.json` içinde `npm install` ve `npm run dev` kullanabilirsiniz.
