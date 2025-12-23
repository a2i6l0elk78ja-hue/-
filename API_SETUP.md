# دليل إعدادات API قاعدة البيانات

## 📋 الملفات المنشأة

```
sport/
├── config.php                    # إعدادات الاتصال بقاعدة البيانات
├── database.sql                  # جميع جداول قاعدة البيانات
└── api/
    ├── login.php                 # تسجيل الدخول
    ├── clubs.php                 # إدارة الأندية
    ├── matches.php               # إدارة المباريات
    ├── standings.php             # الترتيب والنقاط
    ├── news.php                  # الأخبار والوسائط
    ├── transfers.php             # سوق الانتقالات
    ├── tournaments.php           # البطولات
    ├── players.php               # اللاعبين
    └── stadiums.php              # الملاعب والصالات
```

---

## 🔧 خطوات الإعدادات

### 1️⃣ تثبيت قاعدة البيانات

#### استخدام HeidiSQL:
1. فتح HeidiSQL
2. اتصل بـ MySQL Server
3. انقر على File → Open SQL File
4. اختر ملف `database.sql`
5. انقر على Execute (أو Ctrl+Enter)

#### أو استخدام سطر الأوامر:
```bash
mysql -u root -p < database.sql
```

### 2️⃣ تعديل config.php

تحديث بيانات الاتصال حسب إعداداتك:

```php
define('DB_HOST', 'localhost');    // عنوان الخادم
define('DB_USER', 'root');         // اسم مستخدم MySQL
define('DB_PASS', '');             // كلمة السر (اتركها فارغة إذا لم تكن هناك كلمة سر)
define('DB_NAME', 'libyan_league'); // اسم قاعدة البيانات
```

---

## 📡 استخدام API

### مثال: تسجيل الدخول

```javascript
// إرسال الطلب
const loginData = {
    username: 'football_admin',
    password: 'Foot123'
};

fetch('api/login.php', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify(loginData)
})
.then(response => response.json())
.then(data => {
    if (data.success) {
        console.log('تسجيل دخول ناجح:', data.data);
        // حفظ بيانات المستخدم
        localStorage.setItem('currentUser', JSON.stringify(data.data));
    } else {
        console.error('خطأ:', data.error);
    }
});
```

---

## 📊 أمثلة API

### 1. الحصول على قائمة الأندية

```javascript
fetch('api/clubs.php?action=list')
    .then(res => res.json())
    .then(data => console.log(data.data));
```

**الرد:**
```json
{
    "success": true,
    "message": "تم جلب الأندية بنجاح",
    "data": [
        {
            "id": 1,
            "name": "الأهلي طرابلس",
            "logo_url": "assets/logo.png"
        }
    ]
}
```

---

### 2. إضافة مباراة جديدة

```javascript
const matchData = {
    sport: 'football',
    home_team_id: 1,
    away_team_id: 2,
    match_date: '2025-01-20',
    match_time: '20:00:00',
    stadium_id: 1,
    created_by: 2
};

fetch('api/matches.php?action=add', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify(matchData)
})
.then(res => res.json())
.then(data => console.log(data));
```

---

### 3. الحصول على المباريات

```javascript
fetch('api/matches.php?action=week_matches&sport=football')
    .then(res => res.json())
    .then(data => {
        data.data.forEach(match => {
            console.log(`${match.home_team_name} vs ${match.away_team_name}`);
        });
    });
```

---

### 4. الحصول على الترتيب

```javascript
fetch('api/standings.php?action=ranking&sport=football')
    .then(res => res.json())
    .then(data => {
        data.data.forEach((team, index) => {
            console.log(`${index + 1}. ${team.club_name} - ${team.points} نقطة`);
        });
    });
```

---

### 5. إضافة خبر جديد

```javascript
const newsData = {
    title: 'الأهلي يفوز برباعية',
    content: 'فاز الأهلي طرابلس برباعية نظيفة...',
    summary: 'فوز كبير للأهلي',
    image_url: 'news_image.jpg',
    author_id: 2
};

fetch('api/news.php?action=add', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify(newsData)
})
.then(res => res.json())
.then(data => console.log(data));
```

---

## 🔐 الصلاحيات

| المستخدم | كلمة السر | الدور |
|---------|---------|------|
| admin_main | Admin123 | مدير رئيسي |
| football_admin | Foot123 | مدير كرة القدم |
| basketball_admin | Basket123 | مدير كرة السلة |
| volleyball_admin | Volley123 | مدير الكرة الطائرة |
| handball_admin | Hand123 | مدير كرة اليد |

---

## 🐛 استكشاف الأخطاء

### خطأ: "خطأ في الاتصال بقاعدة البيانات"

**السبب:** لم يتم تثبيت قاعدة البيانات أو بيانات الاتصال غير صحيحة

**الحل:**
1. تحقق من تشغيل MySQL
2. تحقق من بيانات الاتصال في config.php
3. تأكد من تنفيذ ملف database.sql

---

### خطأ: "اسم المستخدم أو كلمة السر غير صحيحة"

**السبب:** بيانات تسجيل الدخول غير صحيحة

**الحل:**
- تأكد من إدخال اسم المستخدم وكلمة السر بشكل صحيح
- استخدم أحد الحسابات المدرجة أعلاه

---

## 📝 ملاحظات مهمة

1. **الأمان:** في بيئة الإنتاج، استخدم bcrypt لتشفير كلمات السر
2. **CORS:** إذا كان لديك مشاكل في CORS، أضف الرؤوس التالية في config.php:
   ```php
   header('Access-Control-Allow-Origin: *');
   header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
   header('Access-Control-Allow-Headers: Content-Type');
   ```
3. **التحقق من الصلاحيات:** أضف التحقق من دور المستخدم قبل أي عملية إدارية

---

## 🚀 الخطوات التالية

1. تعديل admin.html ليستخدم API
2. تعديل index.html ليستخدم API
3. اختبار جميع الوظائف
4. تحسين الأمان والصلاحيات
