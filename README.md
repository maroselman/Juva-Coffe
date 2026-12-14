# Juva specialty coffee

موقع كافيه Juva (عربي / إنجليزي).

## تشغيل المشروع
افتح `index.html` في المتصفح مباشرة، أو شغّل سيرفر محلي:

    python3 -m http.server 8000

وبعدين افتح http://localhost:8000

## هيكل الملفات
- `index.html`  — هيكل الصفحة
- `css/style.css` — التصميم
- `js/menu-data.js` — بيانات المنيو (الأسعار، الأسماء، الصور)
- `js/app.js` — منطق الصفحة (اللغة، الفنجان، المنيو، الحجز)
- `assets/images/` — اللوجو وصور المشروبات
- `Juva_specialty_coffee.html` — النسخة الأصلية في ملف واحد (كل حاجة مدمجة)
- `Juva_specialty_coffee.md` — نسخة النص

## ملاحظات
- الحجز بيبعت لـ `/api/bookings` والمنيو ممكن يتحمّل من `/api/menu` لو `window.MENU` مش موجود، فمحتاج باك إند لو عايز الحجز يشتغل فعليًا.
- الخط Alexandria بيتحمّل من Google Fonts (محتاج نت).
