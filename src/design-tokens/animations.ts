// Дизайн-токены для анимаций - основаны на дизайн-системе Figma

const duration = {
  instant: 0,
  fast: 0.15,
  normal: 0.25,
  slow: 0.35,
  slower: 0.5,
  slowest: 0.75,
};

const easing = {
  linear: "linear",
  ease: "ease",
  easeIn: "easeIn",
  easeOut: "easeOut",
  easeInOut: "easeInOut",

  spring: [0.68, -0.55, 0.265, 1.55],
  bounce: [0.68, -0.6, 0.32, 1.6],
  smooth: [0.4, 0, 0.2, 1],
  sharp: [0.4, 0, 0.6, 1],
};

// Физика пружины
const spring = {
  gentle: { stiffness: 200, damping: 20 },
  bouncy: { stiffness: 300, damping: 15 },
  stiff: { stiffness: 400, damping: 25 },
  wobbly: { stiffness: 180, damping: 12 },
};

export const animationTokens = {
  duration,
  easing,
  spring,

  presets: {
    fadeIn: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      transition: { duration: duration.normal, ease: easing.easeOut },
    },

    slideUp: {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: duration.normal, ease: easing.easeOut },
    },

    slideDown: {
      initial: { opacity: 0, y: -20 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: duration.normal, ease: easing.easeOut },
    },

    slideLeft: {
      initial: { opacity: 0, x: 20 },
      animate: { opacity: 1, x: 0 },
      transition: { duration: duration.normal, ease: easing.easeOut },
    },

    slideRight: {
      initial: { opacity: 0, x: -20 },
      animate: { opacity: 1, x: 0 },
      transition: { duration: duration.normal, ease: easing.easeOut },
    },

    scaleIn: {
      initial: { opacity: 0, scale: 0.9 },
      animate: { opacity: 1, scale: 1 },
      transition: { duration: duration.normal, ease: easing.easeOut },
    },

    bounceIn: {
      initial: { opacity: 0, scale: 0.3 },
      animate: { opacity: 1, scale: 1 },
      transition: {
        type: "spring", // пружинящая анимация
        stiffness: spring.bouncy.stiffness, // жесткость пружины
        damping: spring.bouncy.damping, // затухание пружины
      },
    },
  },

  // Конфигурации последовательных анимаций
  stagger: {
    fast: 0.05,
    normal: 0.1,
    slow: 0.15,
    slower: 0.2,
  },

  // Пресеты переходов между страницами
  pageTransitions: {
    fade: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      transition: { duration: duration.normal, ease: easing.easeInOut },
    },

    slideUp: {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -20 },
      transition: { duration: duration.normal, ease: easing.easeInOut },
    },

    slideDown: {
      initial: { opacity: 0, y: -20 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: 20 },
      transition: { duration: duration.normal, ease: easing.easeInOut },
    },
  },
} as const;

export type AnimationDuration = keyof typeof animationTokens.duration;
export type AnimationEasing = keyof typeof animationTokens.easing;
export type SpringPreset = keyof typeof animationTokens.spring;
export type AnimationPreset = keyof typeof animationTokens.presets;
export type StaggerPreset = keyof typeof animationTokens.stagger;
export type PageTransitionPreset = keyof typeof animationTokens.pageTransitions;
