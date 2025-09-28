# Пример анимационных токенов в Figma

## 1. Структура в Figma

### Variables (Переменные)

Создайте переменные для анимаций в разделе **Design → Variables**:

```
📁 Animation Tokens
├── 📁 Duration
│   ├── instant: 0ms
│   ├── fast: 150ms
│   ├── normal: 250ms
│   ├── slow: 350ms
│   ├── slower: 500ms
│   └── slowest: 750ms
│
├── 📁 Easing
│   ├── linear: linear
│   ├── ease: ease
│   ├── easeIn: ease-in
│   ├── easeOut: ease-out
│   ├── easeInOut: ease-in-out
│   ├── spring: cubic-bezier(0.68, -0.55, 0.265, 1.55)
│   ├── bounce: cubic-bezier(0.68, -0.6, 0.32, 1.6)
│   ├── smooth: cubic-bezier(0.4, 0, 0.2, 1)
│   └── sharp: cubic-bezier(0.4, 0, 0.6, 1)
│
└── 📁 Spring Physics
    ├── gentle: stiffness=200, damping=20
    ├── bouncy: stiffness=300, damping=15
    ├── stiff: stiffness=400, damping=25
    └── wobbly: stiffness=180, damping=12
```

## 2. Prototype Examples (Примеры прототипов)

### Fade In Animation

```
Component: Button
States:
├── Initial: opacity=0
├── Hover: opacity=1
└── Transition: duration=normal, easing=easeOut
```

### Slide Up Animation

```
Component: Card
States:
├── Initial: opacity=0, y=20px
├── Animate: opacity=1, y=0px
└── Transition: duration=normal, easing=easeOut
```

### Bounce Animation

```
Component: Modal
States:
├── Initial: opacity=0, scale=0.3
├── Animate: opacity=1, scale=1
└── Transition: type=spring, stiffness=300, damping=15
```

## 3. Component Library Structure

### Animation Presets

```
📁 Animation Presets
├── 📄 FadeIn
│   ├── Initial: { opacity: 0 }
│   ├── Animate: { opacity: 1 }
│   └── Transition: { duration: normal, easing: easeOut }
│
├── 📄 SlideUp
│   ├── Initial: { opacity: 0, y: 20 }
│   ├── Animate: { opacity: 1, y: 0 }
│   └── Transition: { duration: normal, easing: easeOut }
│
├── 📄 SlideDown
│   ├── Initial: { opacity: 0, y: -20 }
│   ├── Animate: { opacity: 1, y: 0 }
│   └── Transition: { duration: normal, easing: easeOut }
│
├── 📄 SlideLeft
│   ├── Initial: { opacity: 0, x: 20 }
│   ├── Animate: { opacity: 1, x: 0 }
│   └── Transition: { duration: normal, easing: easeOut }
│
├── 📄 SlideRight
│   ├── Initial: { opacity: 0, x: -20 }
│   ├── Animate: { opacity: 1, x: 0 }
│   └── Transition: { duration: normal, easing: easeOut }
│
├── 📄 ScaleIn
│   ├── Initial: { opacity: 0, scale: 0.9 }
│   ├── Animate: { opacity: 1, scale: 1 }
│   └── Transition: { duration: normal, easing: easeOut }
│
└── 📄 BounceIn
    ├── Initial: { opacity: 0, scale: 0.3 }
    ├── Animate: { opacity: 1, scale: 1 }
    └── Transition: { type: spring, stiffness: 300, damping: 15 }
```

## 4. Stagger Animations

### Stagger Container

```
Component: List Container
Properties:
├── staggerChildren: normal (100ms)
├── delayChildren: 0ms
└── direction: forward
```

### Stagger Items

```
Component: List Item
Properties:
├── Animation: slideUp
├── Spring: bouncy
└── Delay: inherited from container
```

## 5. Page Transitions

### Page Transition Presets

```
📁 Page Transitions
├── 📄 Fade
│   ├── Initial: { opacity: 0 }
│   ├── Animate: { opacity: 1 }
│   ├── Exit: { opacity: 0 }
│   └── Transition: { duration: normal, easing: easeInOut }
│
├── 📄 SlideUp
│   ├── Initial: { opacity: 0, y: 20 }
│   ├── Animate: { opacity: 1, y: 0 }
│   ├── Exit: { opacity: 0, y: -20 }
│   └── Transition: { duration: normal, easing: easeInOut }
│
└── 📄 SlideDown
    ├── Initial: { opacity: 0, y: -20 }
    ├── Animate: { opacity: 1, y: 0 }
    ├── Exit: { opacity: 0, y: 20 }
    └── Transition: { duration: normal, easing: easeInOut }
```

## 6. Naming Convention

### Переменные в Figma:

```
Duration:
- animation/duration/instant
- animation/duration/fast
- animation/duration/normal
- animation/duration/slow
- animation/duration/slower
- animation/duration/slowest

Easing:
- animation/easing/linear
- animation/easing/ease
- animation/easing/easeIn
- animation/easing/easeOut
- animation/easing/easeInOut
- animation/easing/spring
- animation/easing/bounce
- animation/easing/smooth
- animation/easing/sharp
```

## 7. Экспорт в код

### Используйте Figma API для автоматического экспорта:

```javascript
// Автоматический экспорт токенов
const exportToCode = async () => {
  const variables = await figma.variables.getLocalVariablesAsync();

  const animationTokens = variables
    .filter((v) => v.name.startsWith("animation/"))
    .reduce((acc, variable) => {
      const [category, type, name] = variable.name.split("/");
      if (!acc[category]) acc[category] = {};
      if (!acc[category][type]) acc[category][type] = {};
      acc[category][type][name] = variable.valuesByMode;
      return acc;
    }, {});

  return animationTokens;
};
```
