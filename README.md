# LootBay Client

Frontend для платформы электронной коммерции LootBay, построенный на Next.js, React и Ant Design.

## Необходимые компоненты

- Node.js (v18 или новее)
- npm или yarn

## Начало работы

1. **Установите зависимости**:
   ```bash
   npm install
   # или
   yarn install
   ```

2. **Настройте переменные окружения**:
   Создайте файл `.env.local` в корневой директории и добавьте:
   ```
   NEXT_PUBLIC_API_URL=http://localhost:3001
   ```
   Обновите URL, если ваш API работает на другом порту.

3. **Запустите сервер разработки**:
   ```bash
   npm run dev
   # или
   yarn dev
   ```
   Откройте [http://localhost:3000](http://localhost:3000) в вашем браузере.

## Доступные скрипты

- `npm run dev` - Запуск сервера разработки
- `npm run build` - Сборка приложения для продакшена
- `npm start` - Запуск продакшен-сервера
- `npm run lint` - Запуск ESLint

## Структура проекта

- `src/app` - Страницы и маршрутизация приложения
- `src/components` - Переиспользуемые UI-компоненты
- `src/services` - Сервисы API и работа с данными
- `src/hooks` - Пользовательские React-хуки
- `src/types` - Определения типов TypeScript
- `public` - Статические файлы

## Стилизация

В проекте используются:
- [Ant Design](https://ant.design/) для UI-компонентов
- SASS для пользовательских стилей

## Переменные окружения

- `NEXT_PUBLIC_API_URL` - Базовый URL для API-запросов

## Сборка для продакшена

Для создания оптимизированной продакшен-сборки:

```bash
npm run build
npm start
```

## Узнать больше

Чтобы узнать больше о Next.js, изучите следующие ресурсы:

- [Документация Next.js](https://nextjs.org/docs) - изучите возможности и API Next.js.
- [Изучение Next.js](https://nextjs.org/learn) - интерактивное руководство по Next.js.
