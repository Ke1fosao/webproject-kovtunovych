import React from 'react';

export function Alert({ variant = 'warning', children }) {
  return <p className={`alert alert--${variant}`} role={variant === 'error' ? 'alert' : 'status'}>{children}</p>;
}
