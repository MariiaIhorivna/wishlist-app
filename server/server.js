const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Роздавання статичних файлів застосунку
app.use(express.static(path.join(__dirname, '..')));

// Отримання локальних даних зі списком бажань
const wishesPath = path.join(__dirname, 'data', 'wishes.json');
const wishes = JSON.parse(fs.readFileSync(wishesPath, 'utf8'));

// Ендпоінт для отримання всіх бажань
app.get('/api/wishes', (req, res) => {
  res.json(wishes);
});

// Ендпоінт для отримання бажання за його ID
app.get('/api/wishes/:id', (req, res) => {
  const wish = wishes.find((item) => String(item.id) === req.params.id);

  if (!wish) {
    return res.status(404).json({ error: 'Бажання не знайдено' });
  }

  res.json(wish);
});

// Запуск сервера
app.listen(PORT, () => {
  console.log(`Сервер запущено на http://localhost:${PORT}`);
});
