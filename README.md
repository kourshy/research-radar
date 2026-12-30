# Research Radar — نصب‌شدنی روی گوشی و دسکتاپ (PWA)

این مخزن فقط **رابط کاربری نصب‌شدنی**ی Research Radar را دارد (HTML/JS/CSS ثابت، بدون سرور). داده، موتور و زمان‌بندی در پروژهٔ Apps Script می‌مانند (`dist/` یا `dist-all-in-one/` در بستهٔ اصلی).

- روی میزبانی واقعی (HTTPS) مرورگر آن را «اپ» می‌شناسد: آیکون اختصاصی، پنجرهٔ مستقل و بدون نوار نشانی؛ نصب روی اندروید/دسکتاپ (Chrome/Edge) و افزودن به صفحهٔ اصلی در iOS.
- ورود با گوگل: فقط حسابی که مالک این Research Radar است پذیرفته می‌شود؛ نشست ۹۰ روز ماندگار است و با «Sign out» باطل می‌شود.

## فایل‌ها

| فایل | کار |
|---|---|
| `index.html`، `app.js`، `styles.css` | رابط کاربری (خروجی `npm run build` — دستی ویرایش نکنید؛ منبع در `src/` بستهٔ اصلی است) |
| `config.js` | **تنظیمات — باید پر شود** (نشانی بک‌اند و شناسهٔ OAuth) |
| `manifest.json`، `sw.js`، `icons/` | مشخصات اپ نصب‌شدنی، پوستهٔ آفلاین و آیکون‌ها |

## پیکربندی و انتشار (مالک، یک بار)

1. در ویرایشگر Apps Script یک بار `ResearchRadar_enablePwaBackend()` را اجرا کنید — بدون آرگومان (رابط درون‌گوگل بسته می‌شود).
2. `Deploy → New deployment → ⚙ Web app` با `Execute as: Me` و `Who has access: Anyone`؛ نشانی `/exec` را در `backendUrl` در `config.js` بگذارید.
3. در Google Cloud Console ← Credentials ← OAuth Client: `Authorized JavaScript origins` باید مبدأ این سایت را داشته باشد (برای GitHub Pages: `https://<user>.github.io`).
4. مخزن را به GitHub بفرستید و در Settings ← Pages منبع را شاخهٔ `main` و پوشهٔ `/ (root)` بگذارید.

`config.js` به‌صورت network-first کش می‌شود؛ بعد از تغییرش یک بار اپ را با اینترنت باز کنید.

## نصب روی دستگاه

- **اندروید (Chrome):** سایت را باز کنید، دکمهٔ ⤓ «Install app» در نوار بالا (یا منوی ⋮ ← `Install app`).
- **iPhone (Safari):** دکمهٔ Share ← `Add to Home Screen`.
- **ویندوز / مک (Chrome / Edge):** دکمهٔ ⤓ در نوار بالا یا آیکون نصب در نوار نشانی.
