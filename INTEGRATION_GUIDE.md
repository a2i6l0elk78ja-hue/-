# دليل دمج API مع admin.html و index.html

## 📌 ملخص سريع

لتحويل النظام من localStorage إلى قاعدة بيانات MySQL:

### 1️⃣ إضافة المكتبات

أضف هذا السطر في رأس ملفات HTML:

```html
<script src="api-helper.js"></script>
```

### 2️⃣ استبدال دالة login

**قبل (localStorage):**
```javascript
function login() {
    const username = document.getElementById('adminUsername').value.trim();
    const password = document.getElementById('adminPassword').value.trim();
    
    // البحث في متغير users المحلي
    if (users[username] && users[username].password === password) {
        // ... تسجيل الدخول المحلي
    }
}
```

**بعد (API):**
```javascript
async function login() {
    const username = document.getElementById('adminUsername').value.trim();
    const password = document.getElementById('adminPassword').value.trim();
    const status = document.getElementById('loginStatus');
    
    try {
        const response = await API.login(username, password);
        
        if (response.success) {
            currentUsername = response.data.username;
            currentRole = response.data.role;
            currentUserId = response.data.id;
            
            // حفظ بيانات المستخدم
            localStorage.setItem('currentUser', JSON.stringify(response.data));
            
            // إخفاء شاشة الدخول وعرض لوحة التحكم
            document.getElementById('login-screen').style.display = 'none';
            document.getElementById('admin-container').style.display = 'flex';
            
            initializeAdminUI();
        } else {
            status.textContent = response.error;
            status.style.display = 'block';
        }
    } catch (error) {
        status.textContent = 'حدث خطأ: ' + error.message;
        status.style.display = 'block';
    }
}
```

---

## 📊 أمثلة التعديلات الشاملة

### مثال 1: تحميل الأندية

**قبل:**
```javascript
function loadClubs() {
    const clubs = JSON.parse(localStorage.getItem('clubsList') || '[]');
    displayClubs(clubs);
}
```

**بعد:**
```javascript
async function loadClubs() {
    try {
        const response = await API.clubs.list();
        if (response.success) {
            displayClubs(response.data);
        }
    } catch (error) {
        console.error('خطأ في تحميل الأندية:', error);
    }
}
```

---

### مثال 2: إضافة مباراة جديدة

**قبل:**
```javascript
function addMatch() {
    const sport = document.getElementById('sportSelect').value;
    const homeTeam = document.getElementById('homeTeam').value;
    const awayTeam = document.getElementById('awayTeam').value;
    const date = document.getElementById('matchDate').value;
    const time = document.getElementById('matchTime').value;
    
    let matches = JSON.parse(localStorage.getItem('matches') || '{}');
    matches[sport] = matches[sport] || [];
    matches[sport].push({ homeTeam, awayTeam, date, time });
    
    localStorage.setItem('matches', JSON.stringify(matches));
}
```

**بعد:**
```javascript
async function addMatch() {
    const sport = document.getElementById('sportSelect').value;
    const homeTeam = parseInt(document.getElementById('homeTeam').value);
    const awayTeam = parseInt(document.getElementById('awayTeam').value);
    const matchDate = document.getElementById('matchDate').value;
    const matchTime = document.getElementById('matchTime').value;
    const stadiumId = parseInt(document.getElementById('stadiumId').value);
    
    try {
        const response = await API.matches.add(
            sport, homeTeam, awayTeam, matchDate, matchTime, stadiumId, currentUserId
        );
        
        if (response.success) {
            alert('تم إضافة المباراة بنجاح');
            loadWeekMatches(sport);
        } else {
            alert('خطأ: ' + response.error);
        }
    } catch (error) {
        alert('حدث خطأ: ' + error.message);
    }
}
```

---

### مثال 3: تحديث النتائج والترتيب

**قبل:**
```javascript
function updateMatchResult() {
    const matchId = document.getElementById('matchId').value;
    const homeScore = parseInt(document.getElementById('homeScore').value);
    const awayScore = parseInt(document.getElementById('awayScore').value);
    
    // تحديث محلي فقط
    let results = JSON.parse(localStorage.getItem('results') || '[]');
    results.push({ matchId, homeScore, awayScore });
    localStorage.setItem('results', JSON.stringify(results));
}
```

**بعد:**
```javascript
async function updateMatchResult() {
    const matchId = parseInt(document.getElementById('matchId').value);
    const homeScore = parseInt(document.getElementById('homeScore').value);
    const awayScore = parseInt(document.getElementById('awayScore').value);
    
    try {
        const response = await API.matches.updateResult(matchId, homeScore, awayScore);
        
        if (response.success) {
            alert('تم تحديث النتيجة بنجاح والترتيب محدّث تلقائياً');
            loadResults();
        } else {
            alert('خطأ: ' + response.error);
        }
    } catch (error) {
        alert('حدث خطأ: ' + error.message);
    }
}
```

---

### مثال 4: عرض الترتيب في index.html

**قبل:**
```javascript
function displayRanking(sport) {
    const rankings = JSON.parse(localStorage.getItem('sportRankings') || '{}');
    const sportData = rankings[sport] || [];
    
    const container = document.getElementById('ranking-container');
    container.innerHTML = sportData.map((team, idx) => `
        <tr>
            <td>${idx + 1}</td>
            <td>${team.team}</td>
            <td>${team.points}</td>
        </tr>
    `).join('');
}
```

**بعد:**
```javascript
async function displayRanking(sport) {
    try {
        const response = await API.standings.ranking(sport);
        
        if (response.success) {
            const container = document.getElementById('ranking-container');
            container.innerHTML = response.data.map((team, idx) => `
                <tr>
                    <td>${team.position}</td>
                    <td>
                        <img src="${team.logo_url}" alt="${team.club_name}" width="30">
                        ${team.club_name}
                    </td>
                    <td>${team.played}</td>
                    <td>${team.won}</td>
                    <td>${team.drawn}</td>
                    <td>${team.lost}</td>
                    <td>${team.goals_for}</td>
                    <td>${team.goals_against}</td>
                    <td>${team.goal_difference}</td>
                    <td><strong>${team.points}</strong></td>
                </tr>
            `).join('');
        }
    } catch (error) {
        console.error('خطأ في تحميل الترتيب:', error);
    }
}
```

---

### مثال 5: عرض الأخبار (تظهر للجميع)

**في index.html:**

```javascript
async function displayNews() {
    try {
        const response = await API.news.list(10);
        
        if (response.success) {
            const container = document.getElementById('news-container');
            container.innerHTML = response.data.map(news => `
                <article class="news-item">
                    <h3>${news.title}</h3>
                    ${news.image_url ? `<img src="${news.image_url}" alt="${news.title}">` : ''}
                    <p>${news.summary}</p>
                    <small>بقلم: ${news.author_name} - ${new Date(news.published_at).toLocaleDateString('ar-EG')}</small>
                </article>
            `).join('');
        }
    } catch (error) {
        console.error('خطأ في تحميل الأخبار:', error);
    }
}
```

**في admin.html (إضافة خبر):**

```javascript
async function addNews() {
    const title = document.getElementById('newsTitle').value;
    const content = document.getElementById('newsContent').value;
    const summary = document.getElementById('newsSummary').value;
    const imageUrl = document.getElementById('newsImage').value;
    
    try {
        const response = await API.news.add(
            title, content, summary, imageUrl, currentUserId
        );
        
        if (response.success) {
            alert('تم إضافة الخبر بنجاح ويظهر للجميع فوراً');
            // إعادة تحميل الأخبار في index.html
            if (window.displayNews) displayNews();
        } else {
            alert('خطأ: ' + response.error);
        }
    } catch (error) {
        alert('حدث خطأ: ' + error.message);
    }
}
```

---

## 🔄 التزامن بين admin.html و index.html

**المفهوم الأساسي:** أي تغيير في قاعدة البيانات من admin.html يظهر فوراً في index.html

### 1. الأخبار (تظهر للجميع)
```javascript
// في admin.html - عند إضافة خبر
await API.news.add(...);

// في index.html - إعادة تحميل الأخبار
setTimeout(() => {
    displayNews();
}, 1000); // إعادة تحميل بعد ثانية
```

### 2. المباريات (تظهر حسب الرياضة)
```javascript
// في admin.html - عند إضافة مباراة
await API.matches.add(sport, ...);

// في index.html - إعادة تحميل المباريات
displayWeeklyMatches(sport);
```

### 3. الترتيب (يتحدّث تلقائياً)
```javascript
// في admin.html - عند تحديث نتيجة
await API.matches.updateResult(id, homeScore, awayScore);

// في index.html - الترتيب يتحدّث تلقائياً عند إعادة التحميل
displayRanking(sport);
```

---

## 🔑 المتغيرات العامة المطلوبة

أضف هذه المتغيرات في بداية admin.html:

```javascript
let currentUserId = null;      // معرف المستخدم من قاعدة البيانات
let currentUsername = '';      // اسم المستخدم
let currentRole = '';          // دور المستخدم (main, football, etc)
let currentLanguage = 'ar';    // اللغة الحالية
```

---

## 🧪 خطوات الاختبار

1. **تسجيل الدخول:**
   - استخدم `football_admin` و `Foot123`
   - يجب أن تُحصل على رسالة نجاح من API

2. **إضافة مباراة:**
   - انقر على "مباريات الأسبوع"
   - أدخل البيانات
   - انقر "حفظ"
   - تحقق من قاعدة البيانات باستخدام HeidiSQL

3. **التحقق من التزامن:**
   - أضف خبراً من admin.html
   - افتح index.html
   - يجب أن تراه الخبر الجديد

---

## ⚠️ نصائح مهمة

1. **CORS:** إذا واجهت مشكلة في CORS، أضف هذا في config.php:
```php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
```

2. **الترميز:** تأكد من استخدام `utf8mb4` في قاعدة البيانات

3. **الأمان:** لا تخزّن كلمات السر بشكل نصي (استخدم bcrypt)

4. **الصلاحيات:** تحقق من دور المستخدم قبل أي عملية حساسة

---

## 📞 للمزيد من المساعدة

- اقرأ ملف `API_SETUP.md` لمزيد من التفاصيل
- اقرأ التعليقات في `api-helper.js`
- تحقق من أكواد PHP في مجلد `api/`
