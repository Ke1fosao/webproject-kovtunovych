import React, { useId } from 'react';

export function Field({ label, name, value, error, onChange, as: Control = 'input', children, ...props }) {
  const id = useId();
  return <div className={`field${error ? ' field--invalid' : ''}`}>
    <label className="field__label" htmlFor={id}>{label}</label>
    <Control {...props} id={id} className="field__input" name={name} value={value}
      onChange={event => onChange(event.target.value)} aria-invalid={error ? true : undefined}
      aria-describedby={error ? id + '-error' : undefined}>{children}</Control>
    {error && <span className="field__error" id={id + '-error'}>{error}</span>}
  </div>;
}
