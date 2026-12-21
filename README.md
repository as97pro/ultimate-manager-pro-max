<div align="center" dir="rtl">

# 📊 Ultimate Manager Pro Max

**نظام إدارة ذكي شامل (ERP + POS) في ملف HTML واحد**

عربي بالكامل · يعمل دون خادم · يحفظ بياناتك في متصفحك

[🌐 النسخة الحية](https://as97pro.github.io/ultimate-manager-pro-max/) · [English ↓](#english)

[![HTML](https://img.shields.io/badge/HTML-100%25-e34f26?logo=html5&logoColor=white)](#)
[![No Build](https://img.shields.io/badge/build-none-22c98d)](#)
[![Offline First](https://img.shields.io/badge/offline-first-f5b942)](#)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

![لقطة من لوحة التحكم](screenshot.png)

</div>

---

## ✨ نظرة عامة

**Ultimate Manager Pro Max** تطبيق إدارة متكامل للمتاجر والشركات الصغيرة: نقطة بيع (POS)، مخزون متعدد الفروع، فواتير، مشتريات، موردون، مصروفات، عملاء، موظفون، تقارير، وتحليلات ذكية — كل ذلك داخل ملف `index.html` واحد، بدون خادم أو قاعدة بيانات.

## 🚀 المميزات

| الوحدة | ما تقدمه |
| --- | --- |
| 📊 لوحة التحكم | مؤشرات أداء، رسوم بيانية (Chart.js)، تنبؤات، تنبيهات ذكية، مقارنة الفروع |
| 🧾 نقطة البيع POS | بحث بالاسم/الباركود، سلة، خصومات، ضريبة، 3 طرق دفع، إيصال للطباعة، نقاط ولاء |
| 📦 المنتجات والمخزون | تصنيفات، باركود، حد أدنى للتنبيه، مخزون لكل فرع |
| 🧮 الفواتير والمبيعات | فلاتر متقدمة، تفاصيل الفاتورة، إعادة طباعة، تصدير |
| 🚚 المشتريات والموردون | فواتير شراء، أرصدة الموردين، متابعة التوريد |
| 💸 المصروفات | تصنيفات، تواريخ، تقارير |
| 👥 العملاء | سجل مشتريات، نقاط، إحصاءات |
| 👔 الموظفون | لكل فرع، أدوار ورواتب |
| 🏬 الفروع | مخزون وتقارير منفصلة لكل فرع ومقارنات بينها |
| 📈 التقارير | تحليلات، مقارنات، تصدير CSV، طباعة |
| 🧠 الذكاء الاصطناعي | مساعد تحليلي محلي + ربط اختياري بـ Gemini |
| ⚙️ الإعدادات | 8 ثيمات، 6 عملات، نسخ احتياطي/استرجاع JSON |

![نقطة البيع](pos.png)

## 🧱 التقنيات

- HTML5 + CSS3 + JavaScript (ES6) في ملف واحد
- [Chart.js 4.4.7](https://www.chartjs.org/) للرسوم البيانية (CDN)
- خط [Cairo](https://fonts.google.com/specimen/Cairo) من Google Fonts
- لا أدوات بناء، لا `npm install`، لا خادم

## ▶️ التشغيل محليًا

```bash
git clone https://github.com/as97pro/ultimate-manager-pro-max.git
cd ultimate-manager-pro-max
# افتح index.html في أي متصفح
```

أو جرّب [النسخة الحية](https://as97pro.github.io/ultimate-manager-pro-max/).

## 🔒 البيانات والخصوصية

- كل البيانات تُحفظ في `localStorage` داخل متصفحك (المفتاح `ump_v3_db`) ولا تُرسل إلى أي خادم.
- النسخ الاحتياطي والاسترجاع عبر ملف JSON من صفحة الإعدادات.
- الذكاء الاصطناعي: المحرك المحلي يعمل دون إنترنت؛ وإذا أدخلت مفتاح Gemini (اختياري) يُحفظ محليًا وتُرسل أسئلتك إلى Google فقط عند تفعيل ذلك الوضع.
- مسح بيانات المتصفح = فقدان البيانات، لذا خذ نسخة احتياطية دورية.
- التحميل الأول يحتاج إنترنت (خط Cairo وChart.js من CDN)؛ بعدها يعمل التطبيق دون اتصال.

## 📂 هيكل المشروع

```
index.html         ← التطبيق كاملًا (HTML + CSS + JS)
screenshot.png     ← لقطة لوحة التحكم
pos.png            ← لقطة نقطة البيع
tests/app.test.mjs ← اختبارات دخان (node --test)
README.md
LICENSE
```

## 🗺️ الصفحات

لوحة التحكم · نقطة البيع POS · الذكاء الاصطناعي · المنتجات والمخزون · الفواتير والمبيعات · المشتريات · المصروفات · العملاء · الموردون · الموظفون · الفروع · التقارير · الإعدادات

## ⚠️ ملاحظات

- نسخة عرض/استخدام محلي: لا يوجد تسجيل دخول ولا مزامنة بين الأجهزة.
- بيانات تجريبية واقعية تُولَّد محليًا عند أول تشغيل لتجربة كل التقارير فورًا.
## 🧪 الاختبارات

```bash
node --test tests/app.test.mjs
```

تتحقق الاختبارات من سلامة السكربت المدمج، تهريب HTML في `esc()`، أمان تهيئة الذكاء الاصطناعي قبل تحميل البيانات، إمكانية التكبير على الموبايل، وسوم المشاركة، وعدم وجود مفاتيح مضمّنة.

## 📄 الترخيص

[MIT](LICENSE) © 2026 as97pro

---

<a id="english"></a>

## English

**Ultimate Manager Pro Max** is a single-file Arabic RTL ERP + POS web app (no backend, no build step). It runs entirely in the browser and stores data in `localStorage`.

### Features

- Dashboard with KPIs, Chart.js charts, forecasts, smart alerts and branch comparison
- Smart POS: Arabic/barcode search, cart, discounts, tax, 3 payment methods, printable receipts, loyalty points
- Multi-branch inventory, invoices, purchases, suppliers, expenses, customers, employees
- Reports with CSV export and printing
- Local rule-based AI assistant + optional Gemini API mode
- 8 themes, 6 currencies, JSON backup/restore, onboarding wizard with 8 business templates and 90 days of seeded demo data

### Run

Open `index.html` in any browser. That's it.

### Privacy

All data stays in your browser (`localStorage`, key `ump_v3_db`). An optional Gemini API key is stored locally and only sent to Google when you enable that mode.

### License

MIT
