'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { transitionDefaults } from './motion-variants';

interface ImageRevealProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  hasHoverScale?: boolean;
}

export function ImageReveal({
  children,
  delay = 0,
  className,
  hasHoverScale = true,
  ...props
}: ImageRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div className={className} {...props}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ ...transitionDefaults, delay }}
      whileHover={hasHoverScale ? { scale: 1.015 } : undefined}
      className={className}
      {...(props as any)}
    >
      {children}
    </motion.div>
  );
}
