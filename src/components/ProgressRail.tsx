import type { Step } from '../survey/types';

const SECTIONS: { label: string; kinds: Step['kind'][] }[] = [
  { label: 'Contexto', kinds: ['contact', 'context'] },
  { label: 'Dolores', kinds: ['ranking'] },
  { label: 'Detalle', kinds: ['deep', 'ficha'] },
  { label: 'Cierre', kinds: ['closing'] },
];

export function ProgressRail({ steps, index }: { steps: Step[]; index: number }) {
  const current = SECTIONS.findIndex((s) => s.kinds.includes(steps[index].kind));

  return (
    <header className="rail">
      <ol aria-label="Secciones">
        {SECTIONS.map((section, i) => {
          const own = steps.flatMap((s, n) => (section.kinds.includes(s.kind) ? [n] : []));
          // Fracción de la sección ya alcanzada; una sección sin pasos (sin dolores) cuenta al pasarla.
          const fill = own.length ? own.filter((n) => n <= index).length / own.length : Number(i < current);
          return (
            <li key={section.label} aria-current={i === current ? 'step' : undefined}>
              <span className="rail__track">
                <span style={{ transform: `scaleX(${fill})` }} />
              </span>
              {section.label}
            </li>
          );
        })}
      </ol>
      <p className="rail__count">Paso {index + 1} de {steps.length}</p>
    </header>
  );
}
