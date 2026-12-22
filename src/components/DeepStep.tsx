import { PAIN_BY_CODE } from '../survey/schema';
import type { PainAnswers, PainCode, StepErrors } from '../survey/types';
import { ChoiceList } from './ChoiceList';
import { Field, errorId } from './Field';

interface Props {
  code: PainCode;
  value: PainAnswers;
  errors: StepErrors;
  update: (patch: PainAnswers) => void;
}

export function DeepStep({ code, value, errors, update }: Props) {
  const pain = PAIN_BY_CODE[code];

  return (['q1', 'q2'] as const).map((key) => {
    const q = pain[key];
    if (!q) return null;
    const name = `${code}-${key}`;
    if (q.type === 'text') {
      return (
        <Field key={name} legend={q.text} help={q.help} name={name} error={errors[key]}>
          <textarea
            className="input"
            rows={2}
            maxLength={q.maxLength ?? 300}
            aria-label={q.text}
            aria-invalid={errors[key] ? true : undefined}
            aria-describedby={errors[key] ? errorId(name) : undefined}
            value={value[key] ?? ''}
            onChange={(e) => update({ [key]: e.target.value })}
          />
        </Field>
      );
    }
    return (
      <ChoiceList
        key={name}
        name={name}
        question={q}
        selected={value[key] ? [value[key]] : []}
        onToggle={(id) => update({ [key]: id })}
        otherValue={value[`${key}Other`]}
        onOther={(text) => update({ [`${key}Other`]: text })}
        error={errors[key]}
        otherError={errors[`${key}Other`]}
      />
    );
  });
}
