# SOUL — موقع تصميم المواقع والمتاجر

## 🚀 تشغيل المشروع

```bash
npm install
npm run dev
```

افتح `http://localhost:5173` لمعاينة الموقع محليًا.

## 📁 هيكل الملفات

```
index.html                 إعدادات الصفحة وبيانات SEO
src/
├── main.jsx                نقطة دخول React
├── soul-portfolio.jsx      إدارة الصفحات
├── components/             مكونات وأقسام الموقع
├── pages/                  الصفحة الرئيسية وتفاصيل الخدمات والمشاريع
├── data/servicesData.js    الخدمات والأسعار والمحتوى
└── styles/                 تنسيقات الموقع وألوانه
public/                     الشعار وصور المشاريع
```

## ✏️ تعديل المحتوى

| تريد تعديل | افتح |
|---|---|
| الألوان | `src/styles/theme.js` |
| الأسعار والخدمات والأسئلة الشائعة | `src/data/servicesData.js` |
| بيانات الصفحة وSEO | `index.html` |
| تنسيق الموقع العام | `src/styles/site.css` |

## 📦 البناء للنشر

```bash
npm run build
```
