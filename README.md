# أدوات عرفني المجانية

أدوات عربية مجانية تعمل بالكامل في المتصفح، بدون تسجيل وبدون رفع ملفات لأي خادم، من مدونة [عرفني](https://www.araffeny.com/).

**الموقع:** https://araffeny.github.io/araffeny-tools/

## الأدوات
- **عداد الكلمات والحروف العربي** — كلمات وحروف وجمل ووقت قراءة، بأرقام متحركة ونسخ للنتيجة
- **مولد كلمات مرور قوية** — عشوائية آمنة في المتصفح مع مقياس قوة تقديري
- **ضغط الصور في المتصفح** — تقليل الحجم بدون رفع، مع معاينة ونسبة توفير
- **محول الأرقام** — بين ١٢٣ و123 وكتابة الرقم بالحروف، تحويل فوري أثناء الكتابة

بطاقات الأدوات في الصفحة الرئيسية قابلة للسحب وإعادة الترتيب (ماوس، لمس، ولوحة مفاتيح بالأسهم)،
والترتيب يتحفظ على جهاز الزائر.

## التصميم
تنفيذ Vanilla خفيف (HTML + `style.css` + `app.js`) بدون React وبدون أي مكتبات خارجية،
مستوحى من مكتبات واجهات مفتوحة المصدر:

| المكتبة | الإلهام المستخدم |
|---|---|
| [Liquid Glass React](https://github.com/rdev/liquid-glass-react) | بطاقات زجاجية بضبابية وحواف مضيئة |
| [Magic UI](https://github.com/magicuidesign/magicui) | لمعة الشارة، تدرج العنوان، خلفية أورورا |
| [NumberFlow](https://github.com/barvian/number-flow) | أرقام متحركة عند تغيّر القيم |
| [dnd kit](https://github.com/clauderic/dnd-kit) | سحب وإعادة ترتيب البطاقات بمؤشر ولوحة مفاتيح |
| [Motion](https://github.com/motiondivision/motion) + [Bézier Easing](https://github.com/gre/bezier-easing) | منحنيات حركة ناعمة ومرنة مضبوطة |
| [React Bits](https://github.com/DavidHDev/react-bits) + [Animate UI](https://github.com/imskyleen/animate-ui) | سبوت لايت يتبع المؤشر، ميلان خفيف، ظهور متدرج |
| [Affect UI](https://github.com/flohoeller/affectui) | إحساس مرن في الأزرار والأيقونات |

يحترم التصميم `prefers-reduced-motion` ويعمل على الموبايل.
