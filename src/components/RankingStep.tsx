import { NONE, toggleRank, visiblePains } from '../survey/flow';
import { PAIN_BY_CODE, RANKING } from '../survey/schema';
import type { Answers, PainCode, StepErrors } from '../survey/types';
import { errorId } from './Field';

interface Props {
  answers: Answers;
  errors: StepErrors;
  update: (patch: Partial<Answers>) => void;
}

export function RankingStep({ answers, errors, update }: Props) {
  const ranking = answers.ranking ?? [];
  const full = ranking.length >= (RANKING.maxSelections ?? 3);
  const toggle = (code: PainCode) => update({ ranking: toggleRank(ranking, code) });
  const chosen = ranking.filter((c) => c !== NONE).length;

  return (
    <div className="field">
      <p className="help">{RANKING.help}</p>
      <p className="tally" aria-live="polite">
        {ranking.includes(NONE)
          ? 'Sin dolores actualmente.'
          : full
            ? 'Ya elegiste 3. Toca uno para quitarlo y cambiar el orden.'
            : `${chosen} de 3 elegidos.`}
      </p>
      <ul className="pains" aria-describedby={errors.ranking ? errorId('ranking') : undefined}>
        {visiblePains(answers.b4).map((pain) => {
          const position = ranking.indexOf(pain.code);
          const picked = position >= 0;
          const blocked = full && !picked && pain.code !== NONE;
          return (
            <li key={pain.code} className={pain.code === NONE ? 'pains__none' : undefined}>
              <button
                type="button"
                className="pain"
                aria-pressed={picked}
                aria-disabled={blocked || undefined}
                onClick={() => toggle(pain.code)}
              >
                <span className="pain__rank" key={position}>
                  {picked && (pain.code === NONE ? '✓' : position + 1)}
                  {picked && pain.code !== NONE && <span className="sr-only"> en tu orden.</span>}
                </span>
                <span>
                  {PAIN_BY_CODE[pain.code].label}
                  {pain.stageNote && <small>{pain.stageNote}</small>}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      {errors.ranking && <p className="error" id={errorId('ranking')} role="alert">{errors.ranking}</p>}
    </div>
  );
}
