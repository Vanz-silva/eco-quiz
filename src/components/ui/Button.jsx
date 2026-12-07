'use client';

import { forwardRef } from 'react';
import { motion } from 'framer-motion';
import styles from './Button.module.css';

/**
 * Botão base do EcoQuiz.
 * variant: 'primary' | 'secondary' | 'ghost'
 * size: 'md' | 'lg'
 */
const Button = forwardRef(function Button(
  { variant = 'primary', size = 'md', icon: Icon, iconPosition = 'end', children, className = '', ...props },
  ref,
) {
  const classes = [styles.button, styles[variant], styles[size], className].filter(Boolean).join(' ');

  return (
    <motion.button
      ref={ref}
      type="button"
      className={classes}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97, y: 0 }}
      transition={{ type: 'spring', stiffness: 420, damping: 28 }}
      {...props}
    >
      {Icon && iconPosition === 'start' && <Icon className={styles.icon} size={18} aria-hidden="true" />}
      <span>{children}</span>
      {Icon && iconPosition === 'end' && (
        <Icon className={`${styles.icon} ${styles.iconEnd}`} size={18} aria-hidden="true" />
      )}
    </motion.button>
  );
});

export default Button;
