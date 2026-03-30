## Проект реализует:
класс TreeStore для работы с древовидной структурой данных
визуализацию дерева в виде таблицы с использованием AG Grid
unit-тесты на Jest
## Технологии
- Vue 3
- Vite
- TypeScript
- AG Grid (Enterprise для tree data)
- Jest
## Установка
npm install
## Запуск проекта
npm run dev
## Запуск тестов
npm test
## Задание
Дан массив объектов:
const items = [
  { id: 1, parent: null, label: 'Айтем 1' },
  { id: '91064cee', parent: 1, label: 'Айтем 2' },
  { id: 3, parent: 1, label: 'Айтем 3' },
  { id: 4, parent: '91064cee', label: 'Айтем 4' },
  { id: 5, parent: '91064cee', label: 'Айтем 5' },
  { id: 6, parent: '91064cee', label: 'Айтем 6' },
  { id: 7, parent: 4, label: 'Айтем 7' },
  { id: 8, parent: 4, label: 'Айтем 8' }
];
Требуется реализовать класс TreeStore
## Методы:
- getAll() — вернуть все элементы
- getItem(id) — получить элемент по id
- getChildren(id) — получить прямых потомков
- getAllChildren(id) — получить всех потомков (рекурсивно)
- getAllParents(id) — получить цепочку родителей (включая сам элемент)
- addItem(item) — добавить элемент
- removeItem(id) — удалить элемент и всех потомков
- updateItem(item) — обновить элемент

## Колонки
- № п/п — порядковый номер
- Категория — Группа / Элемент
- Наименование — label
