# Football Squad Report

TypeScript, Express, Handlebars, Puppeteer ve ExcelJS ile geliştirilmiş futbol kadro raporu üreticisidir.

Uygulama Wikipedia'dan Fenerbahce kadro tablosunu okur, kadro verisini analiz eder, ardından PDF ve Excel raporları oluşturur.

## Özellikler

- Wikipedia kadro tablosundan oyuncu verisi alma
- Oyuncu sayısı, yerli/yabancı dağılımı, pozisyon ve uyruk özeti üretme
- Handlebars template ile HTML rapor oluşturma
- Puppeteer ile PDF çıktısı üretme
- ExcelJS ile Excel çıktısı üretme
- TypeScript ve ESLint tabanlı proje yapısı

## Teknolojiler

- Node.js
- TypeScript
- Express.js
- Express Handlebars
- Cheerio
- Puppeteer
- ExcelJS
- dotenv

## Ekran Görüntüleri

### Ana Sayfa

![Ana Sayfa](public/images/home-page.png)

### Rapor Sonucu

![Rapor Sonucu](public/images/result-page.png)

### PDF Raporu

![PDF Raporu](public/images/pdf-report.png)

### Excel Raporu

![Excel Raporu](public/images/excel-report.png)

## Kurulum

```bash
npm install
```

`.env` dosyası oluştur:

```env
PORT=3000
```

Geliştirme modunda çalıştır:

```bash
npm run dev
```

Tarayıcıda aç:

```text
http://localhost:3000
```

## Komutlar

```bash
npm run dev
npm run build
npm start
npm run lint
```

## Proje Yapısı

```text
src/
├── controllers/
├── routes/
├── services/
├── types/
├── app.ts
└── server.ts

views/
├── layouts/
├── templates/
├── home.handlebars
└── result.handlebars

public/
├── css/
└── reports/
```

## Not

Oluşturulan PDF ve Excel dosyaları `public/reports` altında tutulur ve GitHub'a yüklenmez.
