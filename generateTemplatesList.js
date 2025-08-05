console.log("Running pre-commit hook...");

const fs = require('fs');
const path = require('path');

// Путь к целевой папке (относительно корня проекта)
const targetFolder = path.join(__dirname, './templates');

// Получаем список папок
const folders = fs.readdirSync(targetFolder).filter(item => {
  return fs.statSync(path.join(targetFolder, item)).isDirectory();
});

// Сохраняем результат
const output = {
  generatedAt: new Date().toISOString(),
  folders,
};

fs.writeFileSync(
  path.join(__dirname, 'templates.json'),
  JSON.stringify(output, null, 2)
);

console.log('Список обновлён!');

// process.exit(1); // Отмена коммита
process.exit(0); // Успех — коммит продолжится