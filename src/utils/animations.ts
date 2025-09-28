import { Variant, Variants } from "framer-motion";
import {
  animationTokens,
  AnimationDuration,
  AnimationEasing,
  SpringPreset,
  AnimationPreset,
  StaggerPreset,
  PageTransitionPreset,
} from "../design-tokens/animations";

export type {
  AnimationDuration,
  AnimationEasing,
  SpringPreset,
  AnimationPreset,
  StaggerPreset,
  PageTransitionPreset,
};

export function createTransition(
  duration: AnimationDuration = "normal",
  easing: AnimationEasing = "easeOut"
) {
  return {
    duration: animationTokens.duration[duration],
    ease: animationTokens.easing[easing],
  };
}

export function createSpringTransition(preset: SpringPreset = "gentle") {
  return {
    type: "spring" as const,
    ...animationTokens.spring[preset],
  };
}

export function createVariantsFromPreset(preset: AnimationPreset) {
  return animationTokens.presets[preset];
}

export function createStaggerContainer(
  staggerPreset: StaggerPreset = "normal",
  delay: number = 0
): Variants {
  return {
    hidden: {},
    show: {
      transition: {
        staggerChildren: animationTokens.stagger[staggerPreset],
        delayChildren: delay,
      },
    },
  };
}

export function createStaggerItem(
  preset: AnimationPreset = "slideUp",
  springPreset?: SpringPreset
): Variants {
  const basePreset = animationTokens.presets[preset];

  if (springPreset) {
    return {
      hidden: basePreset.initial,
      show: {
        ...basePreset.animate,
        transition: createSpringTransition(springPreset),
      },
    };
  }

  return {
    hidden: basePreset.initial,
    show: basePreset as Variant,
  };
}

export function createPageTransition(
  preset: PageTransitionPreset = "fade"
): Variants {
  return animationTokens.pageTransitions[preset];
}

export function createCustomVariants(
  initial: Record<string, unknown>,
  animate: Record<string, unknown>,
  exit?: Record<string, unknown>,
  duration: AnimationDuration = "normal",
  easing: AnimationEasing = "easeOut"
) {
  const transition = createTransition(duration, easing);

  return {
    initial,
    animate: {
      ...animate,
      transition,
    },
    ...(exit && {
      exit: {
        ...exit,
        transition,
      },
    }),
  };
}
