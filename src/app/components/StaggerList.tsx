"use client";

import { motion } from "framer-motion";
import React, { ReactNode } from "react";
import {
  createStaggerContainer,
  createStaggerItem,
  StaggerPreset,
  AnimationPreset,
  SpringPreset,
} from "../../utils/animations";

type StaggerListProps = {
  items: ReactNode[];
  className?: string;
  itemClassName?: string;
  staggerPreset?: StaggerPreset;
  itemPreset?: AnimationPreset;
  springPreset?: SpringPreset;
  delay?: number;
};

export default function StaggerList({
  items,
  className,
  itemClassName,
  staggerPreset = "normal",
  itemPreset = "slideUp",
  springPreset,
  delay = 0,
}: StaggerListProps) {
  const container = createStaggerContainer(staggerPreset, delay);
  const item = createStaggerItem(itemPreset, springPreset);

  return (
    <motion.ul
      variants={container}
      initial="hidden"
      animate="show"
      className={className}
    >
      {items.map((content, index) => (
        <motion.li key={index} variants={item} className={itemClassName}>
          {content}
        </motion.li>
      ))}
    </motion.ul>
  );
}
