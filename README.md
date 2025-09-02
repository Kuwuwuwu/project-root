# 🧩 Express Template Project with PUG & EJS

Цей проєкт — демонстрація використання шаблонізаторів **PUG** та **EJS** в Express.js для рендерингу сторінок користувачів та статей. Структура побудована з урахуванням масштабованості, чистоти та гнучкості.

---

## 🚀 `Старт`

```bash
npm install
npm start
```
Сервер запуститься на http://localhost:3000

📁 Структура проєкту
project-root/
├── app.js
├── views/
│   ├── layout.pug
│   ├── users/
│   │   ├── index.pug
│   │   └── detail.pug
│   ├── articles/
│   │   ├── index.ejs
│   │   └── detail.ejs
├── public/
│   └── styles.css
├── package.json


🧠 Технології
- Express.js — серверний фреймворк
- PUG — шаблонізатор для /users
- EJS — шаблонізатор для /articles
- CSS — базові стилі для UI

📍 Маршрути
👥 Користувачі (PUG)
- /users — список користувачів
- /users/:userId — деталі користувача

📰 Статті (EJS)
- /articles — список статей
- /articles/:articleId — деталі статті

🎨 Стилізація
Стилі підключено через public/styles.css. Можна легко інтегрувати Bootstrap, Tailwind або власну UI-бібліотеку.

📦 Деплой
Готовий до деплою на:
- Vercel
- Render
- Railway
Переконайтесь, що start-скрипт у package.json вказано як node app.js.





