"use client";

import { motion } from "framer-motion";
import { createVariantsFromPreset } from "../../utils/animations";

export default function Bounce() {
  const variants = createVariantsFromPreset("bounceIn");

  return (
    <motion.div
      variants={variants}
      initial="initial"
      animate="animate"
      className="inline-block rounded px-3 py-1 bg-blue-600 text-white"
    >
      Hello, motion!
    </motion.div>
  );
}
