import { B0, C1 } from '../survey/schema';
import type { Answers, ContactField, StepErrors } from '../survey/types';
import { ChoiceList } from './ChoiceList';
import { Field, errorId } from './Field';

interface Props {
  answers: Answers;
  errors: StepErrors;
  update: (patch: Partial<Answers>) => void;
  honeypot: string;
  onHoneypot: (v: string) => void;
}

const INPUT: Record<ContactField, { type: string; autoComplete: string }> = {
  contactName: { type: 'text', autoComplete: 'name' },
  businessName: { type: 'text', autoComplete: 'organization' },
  cityCountry: { type: 'text', autoComplete: 'address-level2' },
  email: { type: 'email', autoComplete: 'email' },
  phone: { type: 'tel', autoComplete: 'tel' },
};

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
      <Field legend={B0.text} help={B0.help} name="b0">
        {B0.fields.map(({ id, label }) => (
          <label key={id} className="contact">
            <span>{label}</span>
            <input
              className="input"
              {...INPUT[id]}
              maxLength={120}
              value={answers[id] ?? ''}
              aria-invalid={errors[id] ? true : undefined}
              aria-describedby={errors[id] ? errorId(id) : undefined}
              onChange={(e) => update({ [id]: e.target.value })}
            />
            {errors[id] && <span className="error" id={errorId(id)}>{errors[id]}</span>}
          </label>
        ))}
      </Field>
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
