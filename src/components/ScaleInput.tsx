import type { Question } from '../survey/types';
import { Field, errorId } from './Field';

interface Props {
  question: Question;
  name: string;
  value?: number;
  error?: string;
  onChange: (value: number) => void;
}

export function ScaleInput({ question, name, value, error, onChange }: Props) {
  const min = question.min ?? 1;
  const points = Array.from({ length: (question.max ?? 10) - min + 1 }, (_, i) => i + min);

  return (
    <Field legend={question.text} name={name} error={error}>
      <div className="scale">
        {points.map((n) => (
          <label key={n}>
            <input
              type="radio"
              name={name}
              checked={value === n}
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? errorId(name) : undefined}
              onChange={() => onChange(n)}
            />
            <span>{n}</span>
          </label>
        ))}
      </div>
      <p className="scale__ends">
        <span>1 = impacto mínimo</span>
        <span>10 = impide cumplir objetivos críticos</span>
      </p>
    </Field>
  );
}
