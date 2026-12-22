import { B0 } from '../survey/schema';
import type { Answers, ContactField, StepErrors } from '../survey/types';
import { errorId } from './Field';

interface Props {
  answers: Answers;
  errors: StepErrors;
  update: (patch: Partial<Answers>) => void;
}

const INPUT: Record<ContactField, { type: string; autoComplete: string }> = {
  contactName: { type: 'text', autoComplete: 'name' },
  businessName: { type: 'text', autoComplete: 'organization' },
  cityCountry: { type: 'text', autoComplete: 'address-level2' },
  email: { type: 'email', autoComplete: 'email' },
  phone: { type: 'tel', autoComplete: 'tel' },
};

export function ContactStep({ answers, errors, update }: Props) {
  return (
    <fieldset className="field">
      <legend className="sr-only">Tus datos</legend>
      <p className="help">Opcionales. Nos sirven para hacerte seguimiento.</p>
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
    </fieldset>
  );
}