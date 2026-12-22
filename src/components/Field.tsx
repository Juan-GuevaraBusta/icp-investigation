import type { ReactNode } from 'react';

export const errorId = (name: string) => `error-${name}`;

interface Props {
  legend: string;
  name: string;
  help?: string;
  error?: string;
  children: ReactNode;
}

export function Field({ legend, name, help, error, children }: Props) {
  return (
    <fieldset className="field">
      <legend>{legend}</legend>
      {help && <p className="help">{help}</p>}
      {children}
      {error && <p className="error" id={errorId(name)}>{error}</p>}
    </fieldset>
  );
}
