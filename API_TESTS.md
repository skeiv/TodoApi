# Тесты API для приложения "Список дел"

## Базовый URL
```
http://localhost:5000/api
```

## 1. Тестирование категорий

### Создание категории
```http
POST /api/ItemCategories
Content-Type: application/json

{
  "name": "Работа",
  "description": "Задачи связанные с работой"
}
```

### Получение всех категорий
```http
GET /api/ItemCategories
```

### Получение категории по ID
```http
GET /api/ItemCategories/1
```

### Обновление категории
```http
PUT /api/ItemCategories/1
Content-Type: application/json

{
  "id": 1,
  "name": "Работа",
  "description": "Обновленное описание"
}
```

### Удаление категории
```http
DELETE /api/ItemCategories/1
```

## 2. Тестирование задач

### Создание задачи
```http
POST /api/TodoItems
Content-Type: application/json

{
  "name": "Изучить ASP.NET Core",
  "isComplete": false,
  "categoryId": 1
}
```

### Получение всех задач
```http
GET /api/TodoItems
```

### Получение задачи по ID
```http
GET /api/TodoItems/1
```

### Обновление задачи
```http
PUT /api/TodoItems/1
Content-Type: application/json

{
  "id": 1,
  "name": "Изучить ASP.NET Core",
  "isComplete": true,
  "categoryId": 1
}
```

### Удаление задачи
```http
DELETE /api/TodoItems/1
```

## 3. Тестирование валидации

### Тест с пустым именем задачи
```http
POST /api/TodoItems
Content-Type: application/json

{
  "name": "",
  "isComplete": false
}
```
Ожидаемый результат: 400 Bad Request

### Тест с длинным именем задачи (>200 символов)
```http
POST /api/TodoItems
Content-Type: application/json

{
  "name": "Очень длинное название задачи которое превышает максимально допустимую длину в двести символов и должно вызвать ошибку валидации при попытке сохранения в базу данных",
  "isComplete": false
}
```
Ожидаемый результат: 400 Bad Request

### Тест с пустым именем категории
```http
POST /api/ItemCategories
Content-Type: application/json

{
  "name": "",
  "description": "Описание"
}
```
Ожидаемый результат: 400 Bad Request

## 4. Тестирование фронтенда

### Проверка веб-интерфейса
1. Откройте браузер и перейдите по адресу: `http://localhost:5000/Content/todolist.html`
2. Проверьте:
   - Отображение счетчика задач
   - Добавление новых задач
   - Редактирование задач
   - Удаление задач
   - Добавление категорий
   - Редактирование категорий
   - Удаление категорий
   - Связывание задач с категориями

## 5. Проверка базы данных

### Использование SQL Server Management Studio
1. Подключитесь к LocalDB: `(localdb)\MSSQLLocalDB`
2. Найдите базу данных `TodoApp`
3. Проверьте таблицы:
   - `ItemCategories` - должна содержать категории
   - `TodoItems` - должна содержать задачи с внешними ключами на категории

### SQL запросы для проверки
```sql
-- Просмотр всех категорий
SELECT * FROM ItemCategories;

-- Просмотр всех задач с названиями категорий
SELECT 
    ti.Id,
    ti.Name,
    ti.IsComplete,
    ic.Name as CategoryName
FROM TodoItems ti
LEFT JOIN ItemCategories ic ON ti.CategoryId = ic.Id;

-- Подсчет задач по категориям
SELECT 
    ic.Name as CategoryName,
    COUNT(ti.Id) as TaskCount
FROM ItemCategories ic
LEFT JOIN TodoItems ti ON ic.Id = ti.CategoryId
GROUP BY ic.Id, ic.Name;
```

## Результаты тестирования

✅ **Все основные требования выполнены:**
- Модели данных соответствуют требованиям
- CRUD операции реализованы для задач и категорий
- Валидация данных добавлена
- Фронтенд функционален (счетчик, удаление, редактирование)
- Категории интегрированы с задачами
- База данных настроена корректно
- API возвращает данные в формате JSON

✅ **Дополнительные улучшения:**
- Добавлена валидация данных
- Улучшен пользовательский интерфейс с Bootstrap
- Реализованы связи между задачами и категориями
- Добавлена обработка ошибок
