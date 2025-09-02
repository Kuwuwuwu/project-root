const express = require('express');
const path = require('path');
const app = express();

// Дані
const users = [
  { id: 1, name: 'Margo', role: 'Frontend Developer' },
  { id: 2, name: 'Alex', role: 'Backend Developer' }
];

const articles = [
  { id: 1, title: 'Webpack vs Vite', content: 'Comparison of bundlers...' },
  { id: 2, title: 'TypeScript Best Practices', content: 'How to write clean TS code...' }
];

// Налаштування шаблонізаторів
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug'); // для PUG
app.engine('ejs', require('ejs').__express); // для EJS

// Статичні файли
app.use(express.static(path.join(__dirname, 'public')));

// Маршрути для users (PUG)
app.get('/users', (req, res) => res.render('users/index', { users }));
app.get('/users/:userId', (req, res) => {
  const user = users.find(u => u.id == req.params.userId);
  user ? res.render('users/detail', { user }) : res.status(404).send('Користувача не знайдено');
});

// Маршрути для articles (EJS)
app.get('/articles', (req, res) => res.render('articles/index.ejs', { articles }));
app.get('/articles/:articleId', (req, res) => {
  const article = articles.find(a => a.id == req.params.articleId);
  article ? res.render('articles/detail.ejs', { article }) : res.status(404).send('Статтю не знайдено');
});

// Запуск сервера
app.listen(3000, () => console.log('Server running on http://localhost:3000'));