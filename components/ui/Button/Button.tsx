'use client';

import React from 'react';

import { cn } from '@/utils/cn';
import LoadingDots from '@/components/ui/LoadingDots';

import styles from './Button.module.css';

interface Props extends React.ComponentProps<'button'> {
  variant?: 'slim' | 'flat';
  active?: boolean;
  width?: number;
  loading?: boolean;
}

// In React 19 `ref` is a regular prop, so it reaches the <button> through `...rest`.
export default function Button({
  className,
  variant = 'flat',
  children,
  active,
  width,
  loading = false,
  disabled = false,
  style = {},
  ...rest
}: Props) {
  const rootClassName = cn(
    styles.root,
    {
      [styles.slim]: variant === 'slim',
      [styles.loading]: loading,
      [styles.disabled]: disabled
    },
    className
  );
  return (
    <button
      aria-pressed={active}
      data-variant={variant}
      className={rootClassName}
      disabled={disabled}
      style={{
        width,
        ...style
      }}
      {...rest}
    >
      {children}
      {loading && (
        <i className="m-0 flex pl-2">
          <LoadingDots />
        </i>
      )}
    </button>
  );
}
