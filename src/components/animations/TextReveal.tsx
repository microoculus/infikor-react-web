'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { transitionDefaults } from './motion-variants';

interface TextRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div';
}

export function TextReveal({
  children,
  delay = 0,
  className,
  as: Component = 'div',
}: TextRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <Component className={className}>{children}</Component>;
  }

  const MotionComponent = motion.create(Component);

  return (
    <MotionComponent
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ ...transitionDefaults, delay }}
      className={className}
    >
      {children}
    </MotionComponent>
  );
}
