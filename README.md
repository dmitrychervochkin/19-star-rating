# ⭐ 19/100 React Rating Component

Интерактивный иконочный компонент рейтинга с поддержкой различных тем, кастомных иконок и цветовых состояний. Реализовано в рамках челленджа **"100 проектов"**.

## 🚀 Features

-   Поддержка иконок: `star`, `heart`, `smile`
-   Разная длина рейтинга (`count`)
-   Темы: `light` / `dark`
-   Кастомные цвета подсветки при выборе
-   Чистая интеграция с Tailwind CSS и Lucide Icons

## 🧩 Использование

```bash
import { Rating } from "./components";

<Rating
    icon="star"   // 'star' | 'heart' | 'smile'
    count={5}     // Кол-во иконок
    size="30px"   // Размер иконок
    theme="dark"  // 'light' (по умолчанию) | 'dark'
/>
```

## 📦 Установка

```bash
# 1. Клонируй репозиторий
git clone https://github.com/dmitrychervochkin/19-star-rating.git

# 2. Перейди в папку проекта
cd 19-star-rating

# 3. Установи зависимости
npm install

# 4. Запусти в dev-режиме
npm run dev
```

## Первая версия

![Превью](./public/preview.mov)
