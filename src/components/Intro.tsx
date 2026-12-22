interface Props {
  canResume: boolean;
  onStart: () => void;
  onResume: () => void;
}

export function Intro({ canResume, onStart, onResume }: Props) {
  return (
    <main className="screen enter">
      <h1>¿Qué está frenando tu negocio hoy?</h1>
      <p className="lead">
        Un diagnóstico para emprendedores de startups y empresas tradicionales: cuentas tu contexto,
        ordenas hasta tres dolores y dices qué has hecho para resolverlos.
      </p>
      <ul className="facts">
        <li>Toma unos 5 minutos.</li>
        <li>Los datos de contacto son opcionales y se piden al final.</li>
        <li>Tu avance se guarda en este dispositivo hasta que envíes.</li>
      </ul>
      <div className="screen__actions">
        {canResume ? (
          <>
            <button type="button" className="button" onClick={onResume}>Continuar donde quedé</button>
            <button type="button" className="button button--ghost" onClick={onStart}>Empezar de nuevo</button>
          </>
        ) : (
          <button type="button" className="button" onClick={onStart}>Empezar</button>
        )}
      </div>
    </main>
  );
}
