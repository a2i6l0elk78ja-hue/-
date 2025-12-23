# ملخص إعدادات قاعدة البيانات - نظام إدارة الدوري الليبي

## ✅ تم إنجازه

### 📁 الملفات المنشأة

```
sport/
├── config.php                      ✅ إعدادات الاتصال بـ MySQL
├── database.sql                    ✅ جميع جداول قاعدة البيانات
├── api-helper.js                   ✅ مكتبة JavaScript للعمل مع API
├── API_SETUP.md                    ✅ دليل إعدادات API
├── INTEGRATION_GUIDE.md            ✅ دليل دمج API مع HTML
├── DATABASE_SETUP_SUMMARY.md       ✅ هذا الملف
└── api/
    ├── login.php                   ✅ تسجيل الدخول
    ├── clubs.php                   ✅ إدارة الأندية
    ├── matches.php                 ✅ إدارة المباريات
    ├── standings.php               ✅ الترتيب والنقاط
    ├── news.php                    ✅ الأخبار والوسائط
    ├── transfers.php               ✅ سوق الانتقالات
    ├── tournaments.php             ✅ البطولات
    ├── players.php                 ✅ اللاعبين
    └── stadiums.php                ✅ الملاعب
```

---

## 🚀 الخطوات الأولى للإعدادات

### 1️⃣ إنشاء قاعدة البيانات

#### باستخدام HeidiSQL:
```
1. افتح HeidiSQL
2. اتصل بـ MySQL
3. File → Open SQL File
4. اختر ملف database.sql من المجلد sport/
5. اضغط Execute (Ctrl+Enter)
```

#### أو باستخدام سطر الأوامر:
```bash
mysql -u root < database.sql
```

---

### 2️⃣ التحقق من الاتصال

تحديث بيانات الاتصال في `config.php`:

```php
define('DB_HOST', 'localhost');    // عنوان الخادم
define('DB_USER', 'root');         // اسم المستخدم
define('DB_PASS', '');             // كلمة السر (اتركها فارغة إذا لم تكن موجودة)
define('DB_NAME', 'libyan_league');
```

---

### 3️⃣ تفعيل الخادم

تأكد من تشغيل:
- **Apache** (أو أي خادم ويب)
- **MySQL** (خادم قاعدة البيانات)

---

### 4️⃣ إضافة api-helper.js للملفات

أضف هذا السطر في رأس كل ملف HTML:

```html
<script src="api-helper.js"></script>
```

---

## 📊 جداول قاعدة البيانات

### الجداول الأساسية:

| الجدول | الوصف | الاستخدام |
|--------|-------|----------|
| `users` | المستخدمين والمدراء | تسجيل الدخول والصلاحيات |
| `clubs` | الأندية | بيانات جميع الأندية |
| `club_details` | تفاصيل الأندية | تفاصيل حسب الرياضة |
| `players` | اللاعبين | معلومات اللاعبين |
| `matches` | مباريات الأسبوع | مباريات الدوري الأساسي |
| `standings` | الترتيب | ترتيب الفرق والنقاط |
| `stadiums` | الملاعب | معلومات الملاعب والصالات |
| `transfers` | الانتقالات | سجل انتقالات اللاعبين |
| `news` | الأخبار | الأخبار العامة |
| `highlights` | أبرز اللحظات | فيديوهات البطولات |
| `live_streams` | البث المباشر | قنوات البث الحية |
| `tournaments` | البطولات | كأس ليبيا والسوبر |
| `tournament_matches` | مباريات البطولات | مباريات الكأس والسوبر |
| `audit_logs` | سجل العمليات | تتبع التغييرات |

---

## 👥 المستخدمين الافتراضيين

| اسم المستخدم | كلمة السر | الدور | الصلاحيات |
|-------------|---------|------|----------|
| `admin_main` | `Admin123` | مدير رئيسي | إدارة المستخدمين فقط |
| `football_admin` | `Foot123` | مدير كرة القدم | إدارة كل بيانات كرة القدم |
| `basketball_admin` | `Basket123` | مدير كرة السلة | إدارة كل بيانات كرة السلة |
| `volleyball_admin` | `Volley123` | مدير الكرة الطائرة | إدارة كل بيانات الكرة الطائرة |
| `handball_admin` | `Hand123` | مدير كرة اليد | إدارة كل بيانات كرة اليد |

---

## 🔄 سير العمل

### 1. في admin.html (لوحة التحكم):

```javascript
// استيراد مكتبة API
<script src="api-helper.js"></script>

// تسجيل الدخول
const response = await API.login(username, password);

// إضافة مباراة
const response = await API.matches.add(sport, home_id, away_id, date, time, stadium_id, user_id);

// تحديث النتيجة (يحدّث الترتيب تلقائياً)
const response = await API.matches.updateResult(match_id, home_score, away_score);

// إضافة خبر (يظهر للجميع فوراً)
const response = await API.news.add(title, content, summary, image, user_id);
```

### 2. في index.html (الصفحة الرئيسية):

```javascript
// عرض المباريات
const response = await API.matches.weekMatches(sport);

// عرض الترتيب
const response = await API.standings.ranking(sport);

// عرض الأخبار (محدثة من admin.html)
const response = await API.news.list(10);

// عرض البث المباشر
const response = await API.news.liveStreams();
```

---

## 🧪 اختبار سريع

### الخطوة 1: اختبار الاتصال

فتح في المتصفح:
```
http://localhost/sport/api/clubs.php?action=list
```

يجب أن تحصل على JSON مثل:
```json
{
    "success": true,
    "message": "تم جلب الأندية بنجاح",
    "data": [...]
}
```

### الخطوة 2: اختبار تسجيل الدخول

```javascript
const response = await API.login('football_admin', 'Foot123');
console.log(response);
```

يجب أن ترى:
```json
{
    "success": true,
    "message": "تسجيل الدخول ناجح",
    "data": {
        "id": 2,
        "username": "football_admin",
        "role": "football"
    }
}
```

---

## 📈 الميزات الرئيسية

✅ **إدارة ديناميكية:**
- إضافة/تعديل/حذف الأندية والمباريات والأخبار

✅ **تزامن فوري:**
- أي تغيير في admin.html يظهر فوراً في index.html

✅ **ترتيب تلقائي:**
- عند تحديث النتيجة، يُحدّث الترتيب والنقاط تلقائياً

✅ **دعم 4 رياضات:**
- football, basketball, volleyball, handball

✅ **بطولات شاملة:**
- كأس ليبيا والسوبر الليبي مع جميع المراحل

✅ **صلاحيات محددة:**
- كل مدير يعدل بيانات رياضته فقط

---

## ⚙️ متطلبات الخادم

```
✅ PHP 7.4+
✅ MySQL 5.7+
✅ Apache (أو خادم ويب آخر)
✅ مكتبة MySQLi (عادة مثبتة افتراضياً)
```

---

## 📝 الخطوات التالية

### قريباً:
1. ✏️ تعديل admin.html لاستخدام API بالكامل
2. ✏️ تعديل index.html لاستخدام API بالكامل
3. 🧪 اختبار جميع الوظائف
4. 🔒 تحسين الأمان (تشفير كلمات السر، HTTPS)
5. 📱 تحسين الواجهة للهواتف الذكية

---

## 🐛 استكشاف المشاكل

### المشكلة: "خطأ في الاتصال بقاعدة البيانات"

**الحل:**
```php
// تأكد من تشغيل MySQL
// تحقق من بيانات config.php
// تأكد من إنشاء قاعدة البيانات بنجاح
```

### المشكلة: "اسم المستخدم أو كلمة السر غير صحيحة"

**الحل:**
```
تأكد من إدخال البيانات بشكل صحيح من الجدول أعلاه
استخدم: football_admin و Foot123
```

### المشكلة: CORS Error

**الحل:** أضف في `config.php`:
```php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
```

---

## 📞 للدعم والمساعدة

- اقرأ `API_SETUP.md` للمزيد من التفاصيل
- اقرأ `INTEGRATION_GUIDE.md` لأمثلة عملية
- تحقق من التعليقات في ملفات PHP
- استخدم أدوات المطور (F12) لمراقبة الأخطاء

---

## 🎯 الهدف النهائي

بعد الإعدادات، سيكون لديك:

```
✅ نظام إدارة دوري كامل
✅ قاعدة بيانات قوية
✅ API RESTful
✅ تزامن فوري بين الإدارة والعرض
✅ دعم 4 رياضات مختلفة
✅ بطولات وأخبار وبث مباشر
✅ نظام صلاحيات محكم
```

---

**تم الإنشاء: 22 ديسمبر 2025**
**النسخة: 1.0**
