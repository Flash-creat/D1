const express = require("express");
const app = express();

app.use(express.static("public")); // Раздаёт index.html и всё в public/
app.use(express.json()); // Чтобы читать JSON из POST-запросов

// Обработка POST-запроса от кнопки
app.post("/start-process", (req, res) => {
  console.log("🚀 Серверный процесс запущен!");
  res.json({ message: "✅ Процесс успешно запущен!" });
});

// Запуск сервера
app.listen(3000, () => {
  console.log("Сервер запущен на http://localhost:3000");
});
