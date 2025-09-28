# Animation Design Tokens

Система дизайн-токенов для анимаций, основанная на Figma design system.

## Структура

### Duration Tokens

```typescript
duration: {
  instant: 0,      // мгновенно
  fast: 0.15,      // быстро
  normal: 0.25,    // обычно
  slow: 0.35,      // медленно
  slower: 0.5,     // очень медленно
  slowest: 0.75,   // максимально медленно
}
```

### Easing Tokens

```typescript
easing: {
  linear: "linear",
  ease: "ease",
  easeIn: "easeIn",
  easeOut: "easeOut",
  easeInOut: "easeInOut",

  // Кастомные кривые
  spring: [0.68, -0.55, 0.265, 1.55],
  bounce: [0.68, -0.6, 0.32, 1.6],
  smooth: [0.4, 0, 0.2, 1],
  sharp: [0.4, 0, 0.6, 1],
}
```

### Spring Physics

```typescript
spring: {
  gentle: { stiffness: 200, damping: 20 },
  bouncy: { stiffness: 300, damping: 15 },
  stiff: { stiffness: 400, damping: 25 },
  wobbly: { stiffness: 180, damping: 12 },
}
```

## Использование

### Базовые утилиты

```typescript
import { createTransition, createSpringTransition } from "../utils/animations";

// Создание transition
const transition = createTransition("normal", "easeOut");
// { duration: 0.25, ease: "easeOut" }

// Создание spring transition
const spring = createSpringTransition("bouncy");
// { type: "spring", stiffness: 300, damping: 15 }
```

### Готовые пресеты

```typescript
import { createVariantsFromPreset } from "../utils/animations";

// Доступные пресеты:
// - fadeIn
// - slideUp, slideDown, slideLeft, slideRight
// - scaleIn
// - bounceIn

const variants = createVariantsFromPreset("slideUp");
```

### Stagger анимации

```typescript
import { createStaggerContainer, createStaggerItem } from "../utils/animations";

const container = createStaggerContainer("normal", 0.2);
const item = createStaggerItem("slideUp", "bouncy");
```

### Page transitions

```typescript
import { createPageTransition } from "../utils/animations";

// Доступные пресеты:
// - fade
// - slideUp
// - slideDown

const variants = createPageTransition("slideUp");
```

### Кастомные анимации

```typescript
import { createCustomVariants } from "../utils/animations";

const variants = createCustomVariants(
  { opacity: 0, x: -20 },
  { opacity: 1, x: 0 },
  { opacity: 0, x: 20 },
  "normal",
  "easeOut"
);
```

## Настройка под Figma

1. **Скопируйте значения из Figma:**

   - Duration → `duration` tokens
   - Easing curves → `easing` tokens
   - Spring physics → `spring` tokens

2. **Обновите токены в `src/design-tokens/animations.ts`**

3. **Все компоненты автоматически используют новые значения**

## Типизация

Все токены типизированы:

```typescript
type AnimationDuration =
  | "instant"
  | "fast"
  | "normal"
  | "slow"
  | "slower"
  | "slowest";
type AnimationEasing =
  | "linear"
  | "ease"
  | "easeIn"
  | "easeOut"
  | "easeInOut"
  | "spring"
  | "bounce"
  | "smooth"
  | "sharp";
type SpringPreset = "gentle" | "bouncy" | "stiff" | "wobbly";
```

## Лучшие практики

1. **Используйте токены вместо хардкода:**

   ```tsx
   // ❌ Плохо
   transition={{ duration: 0.3, ease: "ease-out" }}

   // ✅ Хорошо
   const transition = createTransition("normal", "easeOut");
   ```

2. **Переиспользуйте пресеты:**

   ```tsx
   // ❌ Плохо
   const variants = {
     hidden: { opacity: 0, y: 20 },
     visible: { opacity: 1, y: 0 },
   };

   // ✅ Хорошо
   const variants = createVariantsFromPreset("slideUp");
   ```

3. **Группируйте связанные анимации:**
   ```tsx
   const container = createStaggerContainer("normal", 0.1);
   const item = createStaggerItem("slideUp", "bouncy");
   ```
