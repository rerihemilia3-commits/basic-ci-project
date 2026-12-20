
const fs = require("fs");

fs.mkdirSync("dist", { recursive: true });

fs.writeFileSync(
  "dist/index.html",
  `<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <title>Мой учебный сайт</title>
</head>
<body>
  <h1>Добро пожаловать на мой сайт!</h1>
  <p>Это мой учебный проект по веб-разработке.</p>
</body>
</html>`
);

console.log("Build completed successfully!");

