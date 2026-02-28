# Task Manager

مشروع **Task Manager** كامل باستخدام:

- **Backend**: Spring Boot + SQLite  
- **Frontend**: Angular  
- **قاعدة البيانات**: SQLite  

المشروع يسمح بإدارة المهام: إضافة، تعديل، حذف، ووضع علامة على المهام المكتملة.

---

## 1️⃣ المتطلبات

- **Java 17+**  
- **Maven**  
- **Node.js 18+**  
- **Angular CLI 16+**  
- **SQLite** (مضمن في المشروع)

---

## 2️⃣ إعداد Backend (Spring Boot)

1. افتح المشروع في IntelliJ أو Eclipse.  
2. تحقق من ملف `application.properties`:

```properties
spring.datasource.url=jdbc:sqlite:tasks.db
spring.datasource.driver-class-name=org.sqlite.JDBC
spring.jpa.database-platform=org.hibernate.dialect.SQLiteDialect
spring.jpa.hibernate.ddl-auto=update

server.port=8080
```

شغل السيرفر:

```bash
mvn spring-boot:run
```

السيرفر سيعمل على: http://localhost:8080

جميع الـ API متاحة على /api/tasks

### 2.1 Endpoints

| Method | URL | Description |
|--------|-----|-------------|
| GET | /api/tasks | جلب كل المهام |
| POST | /api/tasks | إنشاء مهمة جديدة |
| PUT | /api/tasks/{id} | تعديل مهمة |
| DELETE | /api/tasks/{id} | حذف مهمة |

---

## 3️⃣ إعداد Frontend (Angular)

اذهب لمجلد الـ Frontend:

```bash
cd frontend
```

ثبت الحزم:

```bash
npm install
```

شغل التطبيق:

```bash
ng serve
```

افتح المتصفح على: http://localhost:4200

### 3.1 الملفات المهمة

- `task.service.ts`: خدمة الاتصال بالـ API
- `app.component.ts`: إدارة عرض وإضافة وتعديل وحذف المهام
- `app.component.html`: واجهة المستخدم
- `app.css`: الهوية البصرية (ألوان، خطوط، أزرار)

---

## 4️⃣ الهوية البصرية (Visual Identity)

- **Primary Color**: أزرق #1976d2
- **Secondary Color**: رمادي #e0e0e0
- **Completed Task**: أخضر #4caf50
- **Font**: Roboto

---

## 5️⃣ الاستخدام

1. **أضف مهمة جديدة** باستخدام الحقول: Title و Description.
2. **لتعديل مهمة**، ضع علامة على الـ Checkbox.
3. **لحذف مهمة**، اضغط على زر Delete.

كل التعديلات تحفظ مباشرة في قاعدة بيانات SQLite.

---

## 6️⃣ ملاحظات

تم السماح للـ Frontend بالوصول للـ Backend عبر:

```java
@CrossOrigin(origins = "http://localhost:4200")
```

المشروع جاهز للنسخ والتشغيل، فقط تأكد من تثبيت المتطلبات أعلاه.

---

## 7️⃣ هيكل المشروع

```
task-management/
├─ backend/
│  ├─ src/
│  │  ├─ main/
│  │  │  ├─ java/com/example/taskmanagement/
│  │  │  │  ├─ model/Task.java
│  │  │  │  ├─ repository/TaskRepository.java
│  │  │  │  ├─ controller/TaskController.java
│  │  │  │  ├─ service/TaskService.java
│  │  │  ├─ resources/application.properties
│  ├─ pom.xml
├─ frontend/
│  ├─ src/app/
│  │  ├─ services/task.service.ts
│  │  ├─ app.component.ts
│  │  ├─ app.component.html
│  │  ├─ app.css
│  ├─ package.json
│  ├─ angular.json
├─ README.md
```

---

## 8️⃣ المساهمة

أي تعديل على المشروع مرحب به  
يرجى فتح Pull Request عند التعديل

---

## 9️⃣ الترخيص

MIT License
