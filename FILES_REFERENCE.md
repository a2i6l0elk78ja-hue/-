# مرجع الملفات - قائمة كاملة بجميع الملفات الجديدة

## 📂 البنية الكاملة للمشروع

```
sport/
│
├── 📄 config.php                          # إعدادات الاتصال بـ MySQL
├── 📄 database.sql                        # ملف SQL كامل لجميع الجداول
├── 📄 api-helper.js                       # مكتبة JavaScript للـ API
│
├── 📁 api/                                # مجلد الـ API
│   ├── login.php                          # تسجيل الدخول
│   ├── clubs.php                          # إدارة الأندية
│   ├── matches.php                        # إدارة المباريات
│   ├── standings.php                      # الترتيب والنقاط
│   ├── news.php                           # الأخبار والوسائط
│   ├── transfers.php                      # سوق الانتقالات
│   ├── tournaments.php                    # البطولات
│   ├── players.php                        # اللاعبين
│   └── stadiums.php                       # الملاعب والصالات
│
├── 📄 admin.html                          # لوحة التحكم (يحتاج تعديل)
├── 📄 index.html                          # الصفحة الرئيسية (يحتاج تعديل)
├── 📄 admin.css                           # تنسيق الإدارة
├── 📄 style.css                           # تنسيق الصفحة الرئيسية
│
├── 📄 API_SETUP.md                        # دليل إعدادات API
├── 📄 INTEGRATION_GUIDE.md                # دليل دمج API مع HTML
├── 📄 DATABASE_SETUP_SUMMARY.md           # ملخص الإعدادات
├── 📄 FILES_REFERENCE.md                  # هذا الملف
└── 📄 CLAUDE.md                           # التوثيق السابق
```

---

## 📋 وصف الملفات الجديدة

### 1️⃣ ملفات قاعدة البيانات

#### `config.php`
```
الحجم: ~1 KB
النوع: PHP
الوصف: إعدادات الاتصال بـ MySQL
التحديثات المطلوبة:
  - DB_HOST: عنوان الخادم
  - DB_USER: اسم المستخدم
  - DB_PASS: كلمة السر
  - DB_NAME: اسم قاعدة البيانات
```

#### `database.sql`
```
الحجم: ~25 KB
النوع: SQL
الوصف: جميع جداول قاعدة البيانات
يحتوي على:
  - 14 جدول رئيسي
  - 3 Views مفيدة
  - بيانات افتراضية (أندية، ملاعب، مستخدمين)
الاستخدام:
  mysql < database.sql
```

---

### 2️⃣ مكتبة JavaScript

#### `api-helper.js`
```
الحجم: ~8 KB
النوع: JavaScript
الوصف: مكتبة شاملة للعمل مع API

الدوال الرئيسية:
├── API.login()                    # تسجيل الدخول
├── API.clubs.*                    # إدارة الأندية
├── API.matches.*                  # إدارة المباريات
├── API.standings.*                # الترتيب والنقاط
├── API.news.*                     # الأخبار والوسائط
├── API.transfers.*                # سوق الانتقالات
├── API.tournaments.*              # البطولات
├── API.players.*                  # اللاعبين
└── API.stadiums.*                 # الملاعب

الاستخدام:
<script src="api-helper.js"></script>
const response = await API.clubs.list();
```

---

### 3️⃣ ملفات API

#### `api/login.php`
```
الحجم: ~1 KB
الميزات:
  ✓ التحقق من اسم المستخدم وكلمة السر
  ✓ إرجاع بيانات المستخدم (id, username, role)
  ✓ معالجة الأخطاء
```

#### `api/clubs.php`
```
الحجم: ~4 KB
الإجراءات:
  - list      : الحصول على قائمة الأندية
  - add       : إضافة نادي جديد
  - update    : تحديث بيانات النادي
  - delete    : حذف نادي
  - search    : البحث عن نادي
  - get_details    : جلب تفاصيل النادي
  - save_details   : حفظ تفاصيل النادي
```

#### `api/matches.php`
```
الحجم: ~5 KB
الإجراءات:
  - week_matches      : مباريات الأسبوع
  - results           : النتائج المكتملة
  - add               : إضافة مباراة
  - update_result     : تحديث النتيجة والترتيب
  - delete            : حذف مباراة
```

#### `api/standings.php`
```
الحجم: ~2 KB
الإجراءات:
  - ranking       : ترتيب الدوري
  - club_stats    : إحصائيات نادي معين
  - reset         : إعادة ضبط الترتيب
```

#### `api/news.php`
```
الحجم: ~6 KB
الإجراءات:
  - list              : قائمة الأخبار
  - add               : إضافة خبر
  - update            : تحديث خبر
  - delete            : حذف خبر
  - highlights        : أبرز اللحظات
  - add_highlight     : إضافة فيديو
  - live_streams      : قنوات البث المباشر
  - add_live_stream   : إضافة قناة بث
```

#### `api/transfers.php`
```
الحجم: ~3 KB
الإجراءات:
  - list      : قائمة الانتقالات
  - add       : إضافة انتقال
  - delete    : حذف انتقال
```

#### `api/tournaments.php`
```
الحجم: ~4 KB
الإجراءات:
  - list          : قائمة البطولات
  - matches       : مباريات بطولة معينة
  - add_match     : إضافة مباراة بطولة
  - update_result : تحديث نتيجة البطولة
  - delete_match  : حذف مباراة بطولة
```

#### `api/stadiums.php`
```
الحجم: ~2 KB
الإجراءات:
  - list      : قائمة الملاعب
  - add       : إضافة ملعب جديد
```

#### `api/players.php`
```
الحجم: ~3 KB
الإجراءات:
  - list      : قائمة اللاعبين
  - add       : إضافة لاعب جديد
  - update    : تحديث بيانات لاعب
  - delete    : حذف لاعب
```

---

### 4️⃣ ملفات التوثيق

#### `API_SETUP.md`
```
الحجم: ~8 KB
الوصف: دليل شامل لإعدادات API

المحتويات:
  ✓ خطوات الإعدادات الأساسية
  ✓ أمثلة استخدام API
  ✓ شرح الرد من API
  ✓ استكشاف المشاكل الشائعة
```

#### `INTEGRATION_GUIDE.md`
```
الحجم: ~10 KB
الوصف: دليل دمج API مع admin.html و index.html

المحتويات:
  ✓ أمثلة قبل وبعد
  ✓ كيفية تعديل الدوال
  ✓ كيفية التزامن بين الملفات
  ✓ متطلبات المتغيرات العامة
  ✓ خطوات الاختبار
```

#### `DATABASE_SETUP_SUMMARY.md`
```
الحجم: ~10 KB
الوصف: ملخص شامل للإعدادات

المحتويات:
  ✓ الملفات المنشأة
  ✓ الخطوات الأولى
  ✓ وصف جداول قاعدة البيانات
  ✓ المستخدمين الافتراضيين
  ✓ سير العمل
  ✓ اختبار سريع
```

#### `FILES_REFERENCE.md`
```
الحجم: ~5 KB (هذا الملف)
الوصف: مرجع شامل لجميع الملفات
```

---

## 🔄 كيفية الاستخدام

### الخطوة 1: إنشاء قاعدة البيانات
```bash
# افتح HeidiSQL أو سطر الأوامر
mysql < database.sql
```

### الخطوة 2: تحديث config.php
```php
// تعديل بيانات الاتصال حسب إعداداتك
define('DB_HOST', 'localhost');
define('DB_USER', 'root');
define('DB_PASS', '');
define('DB_NAME', 'libyan_league');
```

### الخطوة 3: إضافة api-helper.js للملفات
```html
<!-- في رأس admin.html -->
<script src="api-helper.js"></script>

<!-- في رأس index.html -->
<script src="api-helper.js"></script>
```

### الخطوة 4: تعديل admin.html
```javascript
// استبدل دالة login بـ:
async function login() {
    const response = await API.login(username, password);
    // ... باقي الكود
}
```

### الخطوة 5: تعديل index.html
```javascript
// استبدل تحميل البيانات بـ:
async function displayMatches(sport) {
    const response = await API.matches.weekMatches(sport);
    // ... عرض البيانات
}
```

---

## 📊 إحصائيات الملفات

| الملف | الحجم | السطور | النوع |
|------|-------|--------|------|
| config.php | 1.2 KB | 50 | PHP |
| database.sql | 25 KB | 600+ | SQL |
| api-helper.js | 8 KB | 300+ | JavaScript |
| api/login.php | 0.8 KB | 35 | PHP |
| api/clubs.php | 4 KB | 180 | PHP |
| api/matches.php | 5 KB | 240 | PHP |
| api/standings.php | 2 KB | 90 | PHP |
| api/news.php | 6 KB | 280 | PHP |
| api/transfers.php | 3 KB | 120 | PHP |
| api/tournaments.php | 4 KB | 180 | PHP |
| api/stadiums.php | 2 KB | 70 | PHP |
| api/players.php | 3 KB | 140 | PHP |
| **المجموع** | **~64 KB** | **~2600** | **-** |

---

## 🔑 المستخدمين الافتراضيين

```
admin_main        : Admin123
football_admin    : Foot123
basketball_admin  : Basket123
volleyball_admin  : Volley123
handball_admin    : Hand123
```

---

## ✨ الميزات الرئيسية

```
✅ قاعدة بيانات MySQL كاملة
✅ API RESTful شامل
✅ مكتبة JavaScript سهلة الاستخدام
✅ تزامن فوري بين الإدارة والعرض
✅ دعم 4 رياضات مختلفة
✅ نظام صلاحيات محكم
✅ معالجة الأخطاء الشاملة
✅ توثيق كامل بالعربية
```

---

## 🚀 الخطوات التالية

### قريباً:
1. تعديل admin.html لاستخدام API بالكامل
2. تعديل index.html لاستخدام API بالكامل
3. اختبار جميع الوظائف
4. تحسين الأمان (تشفير كلمات السر)
5. إضافة معالجة متقدمة للأخطاء

---

## 📞 الدعم

- اقرأ `API_SETUP.md` للمزيد من التفاصيل
- اقرأ `INTEGRATION_GUIDE.md` لأمثلة عملية
- افحص التعليقات في ملفات PHP
- استخدم أدوات المطور (F12) لمراقبة الأخطاء

---

**تم الإنشاء: 22 ديسمبر 2025**
