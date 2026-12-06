'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { fadeInUpVariants, fadeInVariants } from './motion-variants';

interface MotionSectionProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: 'fadeUp' | 'fade' | 'none';
  delay?: number;
  className?: string;
  viewportMargin?: string;
}

export function MotionSection({
  children,
  variant = 'fadeUp',
  delay = 0,
  className,
  viewportMargin = '-40px',
  ...props
}: MotionSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  if (variant === 'none' || shouldReduceMotion) {
    return (
      <div className={className} {...props}>
        {children}
      </div>
    );
  }

  const baseVariants = variant === 'fade' ? fadeInVariants : fadeInUpVariants;

  const adjustedVariants = {
    ...baseVariants,
    visible: {
      ...baseVariants.visible,
      transition: {
        ...(typeof baseVariants.visible === 'object' && 'transition' in baseVariants.visible
          ? baseVariants.visible.transition
          : {}),
        delay,
      },
    },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: viewportMargin as any }}
      variants={adjustedVariants}
      className={className}
      {...(props as any)}
    >
      {children}
    </motion.div>
  );
}
