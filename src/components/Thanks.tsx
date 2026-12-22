import { useEffect, useRef } from 'react';

export function Thanks() {
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => title.current?.focus(), []);

  return (
    <main className="screen enter">
      <h1 ref={title} tabIndex={-1}>Gracias. Tu diagnóstico quedó enviado.</h1>
      <p className="lead">Ya puedes cerrar esta página.</p>
    </main>
  );
}
