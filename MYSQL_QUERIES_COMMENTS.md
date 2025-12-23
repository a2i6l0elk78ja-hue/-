# MySQL Queries للإضافة في admin.html و index.html

## 1️⃣ admin.html - المتعلقة بـ CRUD Operations

### في دالة `login()`
```javascript
/*
    MySQL QUERY FOR LOGIN:
    
    SELECT * FROM users 
    WHERE username = 'football_admin' 
    AND password = 'hashed_password';
    
    التفاصيل:
    - تتحقق من اسم المستخدم وكلمة السر
    - ترجع كل بيانات المستخدم (id, username, role, created_at)
    - يجب تشفير كلمة السر باستخدام bcrypt قبل المقارنة
    - إذا كانت النتيجة فارغة = بيانات خاطئة
    - إذا كانت النتيجة موجودة = تسجيل دخول ناجح
*/
```

### في دالة `addMatch()`
```javascript
/*
    MySQL QUERY FOR ADDING MATCH:
    
    INSERT INTO matches (sport, home_team_id, away_team_id, match_date, match_time, stadium_id, created_by, status)
    VALUES ('football', 1, 2, '2025-12-20', '20:00:00', 1, 2, 'upcoming');
    
    التفاصيل:
    - إضافة مباراة جديدة في جدول matches
    - sport: نوع الرياضة (football, basketball, volleyball, handball)
    - home_team_id: رقم فريق البيت
    - away_team_id: رقم فريق الضيف
    - match_date: تاريخ المباراة (YYYY-MM-DD)
    - match_time: وقت المباراة (HH:MM:SS)
    - stadium_id: رقم الملعب/الصالة
    - created_by: رقم المدير الذي أضاف المباراة (من بيانات الدخول)
    - status: حالة المباراة (upcoming, ongoing, completed)
    
    ملاحظة:
    - يجب التحقق من أن home_team_id و away_team_id موجودة في جدول clubs
    - يجب التحقق من أن stadium_id موجودة في جدول stadiums
*/
```

### في دالة `deleteMatch()`
```javascript
/*
    MySQL QUERY FOR DELETING MATCH:
    
    DELETE FROM matches 
    WHERE id = 5 
    AND created_by = 2;
    
    التفاصيل:
    - حذف مباراة معينة باستخدام معرّفها
    - AND created_by = 2: التحقق من أن المستخدم الحالي هو من أنشأ المباراة
    - هذا يضمن أن لا أحد يحذف مباريات غيره
    
    ملاحظة:
    - تجنب حذف المباريات المكتملة (status = 'completed')
    - قد تحتاج إلى soft delete بدلاً من hard delete
*/
```

### في دالة `addNews()`
```javascript
/*
    MySQL QUERY FOR ADDING NEWS:
    
    INSERT INTO news (title, content, summary, image_url, author_id, club_id, published_at)
    VALUES ('عنوان الخبر', 'محتوى الخبر الكامل', 'ملخص مختصر', 'url_image', 2, NULL, NOW());
    
    التفاصيل:
    - title: عنوان الخبر (أقصى 255 حرف)
    - content: محتوى الخبر الكامل
    - summary: ملخص مختصر (اختياري، أقصى 500 حرف)
    - image_url: رابط صورة الخبر (اختياري)
    - author_id: معرّف المدير الذي أضاف الخبر
    - club_id: معرّف النادي (إن كان الخبر مرتبط بنادي محدد، وإلا NULL)
    - published_at: الوقت الحالي (NOW())
    
    ملاحظة:
    - يمكن ترك club_id = NULL للأخبار العامة
    - يجب التحقق من أن author_id موجودة في جدول users
*/
```

### في دالة `updateClubDetails()` (إن وجدت)
```javascript
/*
    MySQL QUERY FOR UPDATING CLUB DETAILS:
    
    UPDATE club_details
    SET stadium_name = 'ملعب جديد', coach_name = 'مدرب جديد', league_level = 'premier'
    WHERE club_id = 1 AND sport = 'football';
    
    التفاصيل:
    - تحديث بيانات النادي لرياضة معينة
    - club_id: معرّف النادي
    - sport: نوع الرياضة
    - stadium_name: اسم الملعب/الصالة الجديد
    - coach_name: اسم المدرب الجديد
    - league_level: الدرجة (premier, first, second)
    
    ملاحظة:
    - البيانات منفصلة حسب كل رياضة
    - كل نادي قد يكون في دوريات مختلفة لرياضات مختلفة
*/
```

### في دالة `addTransfer()` (إن وجدت)
```javascript
/*
    MySQL QUERY FOR ADDING TRANSFER:
    
    INSERT INTO transfers (sport, player_id, from_club_id, to_club_id, transfer_date, transfer_fee, season)
    VALUES ('football', 5, 1, 2, '2025-01-15', 'مجاني', '2024-2025');
    
    التفاصيل:
    - sport: نوع الرياضة
    - player_id: معرّف اللاعب
    - from_club_id: معرّف النادي السابق (قد يكون NULL للاعبين الجدد)
    - to_club_id: معرّف النادي الجديد
    - transfer_date: تاريخ الانتقال
    - transfer_fee: قيمة الانتقال (مثال: مجاني، 5 ملايين، إلخ)
    - season: الموسم (مثال: 2024-2025)
    
    ملاحظة:
    - يجب التحقق من أن player_id موجودة في جدول players
    - يجب التحقق من أن from_club_id و to_club_id موجودة في جدول clubs
*/
```

### في دالة `updateMatchResult()` (إن وجدت)
```javascript
/*
    MySQL QUERY FOR UPDATING MATCH RESULT:
    
    UPDATE matches
    SET status = 'completed', home_team_score = 2, away_team_score = 1
    WHERE id = 5;
    
    THEN: تشغيل PROCEDURE أو دالة لتحديث الترتيب:
    
    UPDATE standings
    SET played = played + 1,
        goals_for = goals_for + 2,
        goals_against = goals_against + 1,
        points = points + 3,
        won = won + 1
    WHERE sport = 'football' AND club_id = 1;
    
    التفاصيل:
    - تحديث نتيجة المباراة ومركزها
    - تحديث إحصائيات الفريقين في جدول standings
    - النقاط: 3 للفوز، 1 للتعادل، 0 للخسارة
*/
```

---

## 2️⃣ index.html - المتعلقة بـ READING/DISPLAYING

### في دالة `handleSearchInput()` - البحث عن الأندية
```javascript
/*
    MySQL QUERY FOR SEARCHING CLUBS:
    
    SELECT c.*, COUNT(p.id) as players_count
    FROM clubs c
    LEFT JOIN players p ON c.id = p.club_id AND p.sport = 'football'
    WHERE c.name LIKE '%البح%'
    GROUP BY c.id;
    
    التفاصيل:
    - البحث عن الأندية باستخدام نسبة البحث
    - LIKE '%search%': البحث عن أي نادي يحتوي على كلمة البحث
    - COUNT(p.id): عدد اللاعبين في كل نادي (اختياري)
    - ترجع قائمة بالأندية المطابقة
    
    ملاحظة:
    - استخدم LIMIT 10 لتحديد عدد النتائج
    - استخدم COLLATE utf8mb4_unicode_ci للبحث الصحيح بالعربية
*/
```

### في دالة `selectSuggestion()` - عرض تفاصيل النادي
```javascript
/*
    MULTIPLE QUERIES FOR CLUB PROFILE:
    
    1. GET CLUB BASIC INFO:
    SELECT c.* FROM clubs WHERE id = 1;
    
    2. GET CLUB DETAILS FOR SPECIFIC SPORT:
    SELECT * FROM club_details WHERE club_id = 1 AND sport = 'football';
    
    3. GET CLUB SQUAD (PLAYERS):
    SELECT * FROM players WHERE club_id = 1 AND sport = 'football' ORDER BY position;
    
    4. GET CLUB STANDINGS:
    SELECT * FROM standings WHERE club_id = 1 AND sport = 'football';
    
    5. GET CLUB MATCHES:
    SELECT m.*, c1.name as home_team, c2.name as away_team
    FROM matches m
    WHERE (m.home_team_id = 1 OR m.away_team_id = 1) 
    AND m.sport = 'football'
    ORDER BY m.match_date DESC
    LIMIT 10;
    
    6. GET CLUB TRANSFERS:
    SELECT t.*, p.name as player_name, c1.name as from_club, c2.name as to_club
    FROM transfers t
    JOIN players p ON t.player_id = p.id
    LEFT JOIN clubs c1 ON t.from_club_id = c1.id
    JOIN clubs c2 ON t.to_club_id = c2.id
    WHERE (t.from_club_id = 1 OR t.to_club_id = 1)
    AND t.sport = 'football'
    ORDER BY t.transfer_date DESC;
    
    التفاصيل:
    - جلب البيانات الأساسية للنادي
    - جلب تفاصيل النادي لرياضة معينة
    - جلب قائمة اللاعبين
    - جلب ترتيب النادي
    - جلب آخر المباريات
    - جلب سجل الانتقالات
*/
```

### في دالة `showSection('matches')` - عرض المباريات
```javascript
/*
    MySQL QUERY FOR GETTING WEEKLY MATCHES:
    
    SELECT m.*, c1.name as home_team, c2.name as away_team, s.name as stadium
    FROM matches m
    JOIN clubs c1 ON m.home_team_id = c1.id
    JOIN clubs c2 ON m.away_team_id = c2.id
    LEFT JOIN stadiums s ON m.stadium_id = s.id
    WHERE m.sport = 'football' 
    AND m.match_date >= CURDATE()
    AND m.status IN ('upcoming', 'ongoing')
    ORDER BY m.match_date, m.match_time;
    
    التفاصيل:
    - جلب مباريات الأسبوع القادمة والجارية
    - sport: نوع الرياضة
    - m.match_date >= CURDATE(): مباريات من اليوم فما فوق
    - status: فقط المباريات القادمة والجارية
    - تجميع بيانات الفريقين والملعب
    
    ملاحظة:
    - استخدم LIMIT 7 لإظهار مباريات الأسبوع فقط
*/
```

### في دالة `showSection('ranking')` - عرض الترتيب
```javascript
/*
    MySQL QUERY FOR GETTING LEAGUE STANDINGS:
    
    SELECT s.*, c.name as club_name, c.logo_url
    FROM standings s
    JOIN clubs c ON s.club_id = c.id
    WHERE s.sport = 'football'
    ORDER BY s.points DESC, s.goal_difference DESC, s.goals_for DESC;
    
    التفاصيل:
    - جلب ترتيب الدوري لرياضة معينة
    - ترتيب الفرق حسب النقاط (من الأعلى إلى الأقل)
    - في حالة المساواة في النقاط: ترتيب حسب الفرق في الأهداف
    - تجميع اسم النادي وشعاره
    
    ملاحظة:
    - ORDER BY مهم جداً للترتيب الصحيح
*/
```

### في دالة `showSection('results')` - عرض النتائج
```javascript
/*
    MySQL QUERY FOR GETTING COMPLETED MATCHES:
    
    SELECT m.*, c1.name as home_team, c2.name as away_team, s.name as stadium
    FROM matches m
    JOIN clubs c1 ON m.home_team_id = c1.id
    JOIN clubs c2 ON m.away_team_id = c2.id
    LEFT JOIN stadiums s ON m.stadium_id = s.id
    WHERE m.sport = 'football'
    AND m.status = 'completed'
    ORDER BY m.match_date DESC
    LIMIT 20;
    
    التفاصيل:
    - جلب النتائج النهائية للمباريات المنتهية
    - status = 'completed': فقط المباريات التي انتهت
    - ORDER BY m.match_date DESC: من الأحدث إلى الأقدم
    - LIMIT 20: آخر 20 نتيجة
    
    ملاحظة:
    - يجب عرض النتيجة والوقت والملعب
*/
```

### في دالة `showSection('transfers')` - عرض الانتقالات
```javascript
/*
    MySQL QUERY FOR GETTING LATEST TRANSFERS:
    
    SELECT t.*, p.name as player_name, c1.name as from_club, c2.name as to_club
    FROM transfers t
    JOIN players p ON t.player_id = p.id
    LEFT JOIN clubs c1 ON t.from_club_id = c1.id
    JOIN clubs c2 ON t.to_club_id = c2.id
    WHERE t.sport = 'football'
    ORDER BY t.transfer_date DESC
    LIMIT 10;
    
    التفاصيل:
    - جلب آخر الانتقالات
    - تجميع بيانات اللاعب والأندية
    - ORDER BY transfer_date DESC: من الأحدث إلى الأقدم
    - LIMIT 10: آخر 10 انتقالات
    
    ملاحظة:
    - عرض اسم اللاعب والنادي السابق والجديد وقيمة الانتقال
*/
```

### في دالة `showSection('tournaments')` - عرض البطولات
```javascript
/*
    MySQL QUERY FOR GETTING TOURNAMENT MATCHES:
    
    SELECT tm.*, t.name as tournament_name, c1.name as home_team, c2.name as away_team, s.name as stadium
    FROM tournament_matches tm
    JOIN tournaments t ON tm.tournament_id = t.id
    JOIN clubs c1 ON tm.home_team_id = c1.id
    JOIN clubs c2 ON tm.away_team_id = c2.id
    LEFT JOIN stadiums s ON tm.stadium_id = s.id
    WHERE t.name = 'كأس ليبيا' AND t.sport = 'football'
    ORDER BY FIELD(tm.stage, 'Round 16', 'Quarter Finals', 'Semi Finals', 'Final');
    
    التفاصيل:
    - جلب مباريات البطولة (كأس ليبيا أو السوبر)
    - ORDER BY FIELD: ترتيب المراحل بشكل صحيح
    - تجميع بيانات الفريقين والملعب
    
    ملاحظة:
    - المراحل: Round 16, Quarter Finals, Semi Finals, Final
*/
```

### في دالة `showSection('highlights')` - عرض أبرز اللحظات
```javascript
/*
    MySQL QUERY FOR GETTING HIGHLIGHTS:
    
    SELECT h.*, m.match_date, c1.name as home_team, c2.name as away_team
    FROM highlights h
    LEFT JOIN matches m ON h.match_id = m.id
    LEFT JOIN clubs c1 ON m.home_team_id = c1.id
    LEFT JOIN clubs c2 ON m.away_team_id = c2.id
    ORDER BY h.created_at DESC
    LIMIT 20;
    
    التفاصيل:
    - جلب فيديوهات أبرز اللحظات
    - تجميع بيانات المباراة والفريقين (اختياري)
    - ORDER BY created_at DESC: من الأحدث إلى الأقدم
    - LIMIT 20: آخر 20 فيديو
    
    ملاحظة:
    - video_url: رابط الفيديو (YouTube, Vimeo)
    - thumbnail_url: صورة الغلاف
*/
```

### في دالة `showSection('live')` - عرض البث المباشر
```javascript
/*
    MySQL QUERY FOR GETTING LIVE STREAMS:
    
    SELECT ls.*, m.match_date, c1.name as home_team, c2.name as away_team
    FROM live_streams ls
    LEFT JOIN matches m ON ls.match_id = m.id
    LEFT JOIN clubs c1 ON m.home_team_id = c1.id
    LEFT JOIN clubs c2 ON m.away_team_id = c2.id
    WHERE ls.is_active = TRUE
    ORDER BY ls.created_at DESC;
    
    التفاصيل:
    - جلب قنوات البث المباشر النشطة
    - is_active = TRUE: فقط القنوات النشطة
    - تجميع بيانات المباراة والفريقين
    
    ملاحظة:
    - stream_url: رابط البث
    - channel_name: اسم القناة
*/
```

### في دالة `showSection('news')` - عرض الأخبار
```javascript
/*
    MySQL QUERY FOR GETTING LATEST NEWS:
    
    SELECT n.*, u.username as author_name, c.name as club_name
    FROM news n
    LEFT JOIN users u ON n.author_id = u.id
    LEFT JOIN clubs c ON n.club_id = c.id
    ORDER BY n.published_at DESC
    LIMIT 15;
    
    التفاصيل:
    - جلب أحدث الأخبار
    - تجميع اسم المؤلف واسم النادي
    - ORDER BY published_at DESC: من الأحدث إلى الأقدم
    - LIMIT 15: آخر 15 خبر
    
    ملاحظة:
    - club_id قد يكون NULL للأخبار العامة
    - image_url: صورة الخبر
*/
```

---

## 3️⃣ Sidebar Updates - تحديثات الشريط الجانبي

### في دالة تحديث الشريط الجانبي
```javascript
/*
    MySQL QUERY FOR SIDEBAR TOP TEAMS:
    
    SELECT s.*, c.name as club_name, c.logo_url
    FROM standings s
    JOIN clubs c ON s.club_id = c.id
    WHERE s.sport = 'football'
    ORDER BY s.points DESC
    LIMIT 5;
    
    MySQL QUERY FOR SIDEBAR LATEST RESULTS:
    
    SELECT m.*, c1.name as home_team, c2.name as away_team
    FROM matches m
    JOIN clubs c1 ON m.home_team_id = c1.id
    JOIN clubs c2 ON m.away_team_id = c2.id
    WHERE m.sport = 'football' AND m.status = 'completed'
    ORDER BY m.match_date DESC
    LIMIT 5;
    
    MySQL QUERY FOR SIDEBAR LATEST TRANSFERS:
    
    SELECT t.*, p.name as player_name, c1.name as from_club, c2.name as to_club
    FROM transfers t
    JOIN players p ON t.player_id = p.id
    LEFT JOIN clubs c1 ON t.from_club_id = c1.id
    JOIN clubs c2 ON t.to_club_id = c2.id
    WHERE t.sport = 'football'
    ORDER BY t.transfer_date DESC
    LIMIT 5;
    
    التفاصيل:
    - جلب أفضل 5 فرق
    - جلب آخر 5 نتائج
    - جلب آخر 5 انتقالات
    - كل قسم لرياضة مختلفة
*/
```

---

## ⚠️ ملاحظات أمان مهمة

```javascript
/*
    1. استخدم PREPARED STATEMENTS لتجنب SQL INJECTION:
       بدلاً من: SELECT * FROM users WHERE username = 'admin_main';
       استخدم: SELECT * FROM users WHERE username = ?;
    
    2. تحقق من صلاحيات المستخدم:
       كل مدير يجب أن يرى فقط بيانات رياضته
       WHERE sport = ? AND created_by = ?
    
    3. لا تحفظ كلمات المرور بشكل مباشر:
       استخدم bcrypt أو Argon2
    
    4. استخدم TRANSACTIONS للعمليات المعقدة:
       BEGIN;
       -- عدة عمليات
       COMMIT;
    
    5. أضف سجل الحسابات (Audit Logs):
       INSERT INTO audit_logs (user_id, action, table_name, record_id)
       VALUES (2, 'INSERT', 'matches', 15);
*/
```
