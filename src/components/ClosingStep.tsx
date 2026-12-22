import { C1 } from '../survey/schema';
import type { Answers, StepErrors } from '../survey/types';
import { ChoiceList } from './ChoiceList';

interface Props {
  answers: Answers;
  errors: StepErrors;
  update: (patch: Partial<Answers>) => void;
  honeypot: string;
  onHoneypot: (v: string) => void;
}

export function ClosingStep({ answers, errors, update, honeypot, onHoneypot }: Props) {
  return (
    <>
      <ChoiceList
        question={C1}
        selected={answers.c1 ? [answers.c1] : []}
        onToggle={(c1) => update({ c1 })}
        otherValue={answers.c1Other}
        onOther={(c1Other) => update({ c1Other })}
        error={errors.c1}
        otherError={errors.c1Other}
      />
      {answers.c1 && (
        <button type="button" className="link" onClick={() => update({ c1: undefined })}>
          Quitar selección
        </button>
      )}
      <input
        className="hp"
        type="text"
        name="website"
        tabIndex={-1}
        aria-hidden="true"
        autoComplete="off"
        value={honeypot}
        onChange={(e) => onHoneypot(e.target.value)}
      />
    </>
  );
}