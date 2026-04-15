# Mecenate Feed — Тестовое задание

Экран ленты публикаций для платформы Mecenate. Реализован на React Native + Expo с использованием MobX для клиентского состояния и TanStack Query для серверного кэша.

---

## Быстрый старт

### 1. Установить зависимости

```bash
npm install
```

### 2. Настроить переменные окружения

```bash
cp .env.example .env
```

Открыть `.env` и заполнить:

```env
EXPO_PUBLIC_API_BASE_URL=https://k8s.mectest.ru/test-app
EXPO_PUBLIC_AUTH_USER_ID=550e8400-e29b-41d4-a716-446655440000
```

> UUID пользователя — любой валидный UUID v4. Сгенерировать можно на [uuidgenerator.net](https://www.uuidgenerator.net/).

### 3. Запустить

```bash
npx expo start
```

---

## Открытие в Expo Go

1. Установить приложение [Expo Go](https://expo.dev/client) на телефон
2. Запустить `npx expo start`
3. Отсканировать QR-код камерой телефона (iOS) или через Expo Go (Android)

Для iOS-симулятора: нажать `i` в терминале.  
Для Android-эмулятора: нажать `a`.

---

## Переменные окружения

| Переменная | Обязательная | Описание |
|---|---|---|
| `EXPO_PUBLIC_API_BASE_URL` | Да | Базовый URL API Mecenate |
| `EXPO_PUBLIC_AUTH_USER_ID` | Да | UUID пользователя для авторизации (Bearer token) |
| `EAS_PROJECT_ID` | Нет | ID проекта EAS для облачных сборок |

---

## Стек и обоснование

| Технология | Версия | Зачем |
|---|---|---|
| **React Native + Expo SDK 52** | latest stable | Кроссплатформенная разработка, Expo упрощает настройку окружения и OTA-обновления |
| **TypeScript strict** | ^5.3 | Типобезопасность на уровне компилятора: `noImplicitAny`, `exactOptionalPropertyTypes`, `noUncheckedIndexedAccess` |
| **MobX 6** | ^6.13 | Реактивное клиентское состояние (оптимистичные лайки, UI-state). Минимум бойлерплейта по сравнению с Redux |
| **TanStack Query v5** | ^5.62 | Серверное состояние: курсорная пагинация через `useInfiniteQuery`, встроенный кэш, retry, refetch |
| **expo-router** | ~4.0 | File-based роутинг, интегрируется с Expo без дополнительной настройки |
| **react-native-safe-area-context** | 4.12 | Корректные отступы для notch/Dynamic Island |

### Почему MobX + React Query вместе?

- **React Query** отвечает за сетевые запросы, кэш страниц и пагинацию — то, что делает плохо сам по себе MobX
- **MobX** отвечает за UI-состояние (оптимистичные лайки, refresh-флаги), которое не является «серверным состоянием» и не должно попадать в Query-кэш
- Разделение ответственности позволяет легко тестировать каждый слой отдельно

---

## Структура проекта

```
src/
├── api/                        # Сетевой слой
│   ├── apiClient.ts            # Фабрика HTTP-клиента (fetch + auth headers)
│   ├── endpoints/
│   │   └── postsEndpoints.ts   # Методы для работы с постами
│   ├── errors.ts               # Типизированные ошибки (ApiRequestError, NetworkError)
│   └── types.ts                # Типы ответов API (ApiPost, ApiAuthor, ...)
│
├── constants/
│   ├── postTier.ts             # enum PostTier { Free, Paid }
│   ├── apiEndpoints.ts         # Константы путей API
│   └── feedConfig.ts           # Конфигурация ленты (pageSize, skeletonCount, ...)
│
├── features/
│   └── feed/
│       ├── components/
│       │   ├── PostCard.tsx            # Карточка поста (оркестратор)
│       │   ├── PostCardWithLike.tsx    # PostCard + оптимистичный лайк
│       │   ├── PostAuthor.tsx          # Аватар + имя + дата
│       │   ├── PostCover.tsx           # Обложка поста с fallback
│       │   ├── PostStats.tsx           # Счётчики лайков и комментариев
│       │   ├── PaidPostPlaceholder.tsx # Заглушка платного поста с замком
│       │   ├── FeedSkeleton.tsx        # Skeleton при первой загрузке
│       │   ├── FeedErrorState.tsx      # Экран ошибки + кнопка «Повторить»
│       │   └── FeedFooterLoader.tsx    # Спиннер при подгрузке страниц
│       ├── hooks/
│       │   ├── useFeedQuery.ts         # useInfiniteQuery для ленты
│       │   ├── usePostLike.ts          # Оптимистичный toggle лайка
│       │   └── useFeedPostViewModels.ts # API → ViewModel маппинг
│       ├── screens/
│       │   └── FeedScreen.tsx          # Главный экран ленты
│       └── types.ts                    # PostViewModel, PostAuthorViewModel
│
├── stores/
│   ├── AuthStore.ts            # userId + apiClient + endpoints (MobX)
│   ├── FeedUIStore.ts          # Оптимистичные состояния лайков (MobX)
│   ├── RootStore.ts            # Точка сборки всех сторов + синглтон
│   └── StoreContext.tsx        # React Context + хуки useAuthStore, useFeedUIStore
│
├── theme/
│   ├── colors.ts               # Все цвета приложения (dark palette)
│   ├── spacing.ts              # Отступы: xxs=2 ... xxxl=64
│   ├── typography.ts           # Размеры, веса, line-height, пресеты
│   └── radii.ts                # Скругления: xs=4 ... full=9999
│
└── shared/
    ├── ui/
    │   ├── Avatar.tsx          # Аватар с fallback-инициалами
    │   ├── Button.tsx          # Кнопка (primary/secondary/ghost)
    │   └── SkeletonBox.tsx     # Анимированный skeleton-прямоугольник
    └── lib/
        └── formatters.ts       # formatStatCount, formatRelativeDate
```

---

## Реализованные требования

- [x] Список постов: аватар, имя, превью, обложка, лайки, комментарии
- [x] Курсорная пагинация (`useInfiniteQuery`, подгрузка при скролле)
- [x] Pull-to-refresh
- [x] Платные посты (`tier === PostTier.Paid`) — заглушка с иконкой замка
- [x] Экран ошибки + кнопка «Повторить»
- [x] Skeleton при первой загрузке
- [x] Оптимистичные лайки через MobX (без мигания UI)
- [x] Типизированные ошибки (`ApiRequestError`, `NetworkError`)
- [x] Дизайн-токены — никаких магических чисел в компонентах
- [x] Enum `PostTier` вместо строк `'paid'`/`'free'`
- [x] Конфигурация через `app.config.ts` + `expo-constants`
