import { toggleB10 } from '../survey/flow';
import { B10, CONTEXT_QUESTIONS } from '../survey/schema';
import type { Answers, Question, Stage, StepErrors } from '../survey/types';
import { ChoiceList } from './ChoiceList';
import { Field, errorId } from './Field';

interface Props {
  questionIds: string[];
  answers: Answers;
  errors: StepErrors;
  update: (patch: Partial<Answers>) => void;
}

const LAYOUT: Record<string, 'columns' | 'chips'> = {
  b3: 'columns',
  b7: 'chips',
  b8: 'chips',
};

function TextQuestion({ q, value, error, onChange }: {
  q: Question;
  value: string;
  error?: string;
  onChange: (v: string) => void;
}) {
  return (
    <Field legend={q.text} help={q.help} name={q.id} error={error}>
      <input
        type="text"
        className="input"
        aria-label={q.text}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId(q.id) : undefined}
        maxLength={q.maxLength}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <p className="count">{value.length}/{q.maxLength}</p>
    </Field>
  );
}

export function ContextStep({ questionIds, answers, errors, update }: Props) {
  const values = answers as unknown as Record<string, string | string[] | undefined>;

  return questionIds.map((id) => {
    const q = CONTEXT_QUESTIONS.find((x) => x.id === id);
    if (!q) return null;
    if (q.type === 'text') {
      return (
        <TextQuestion key={id} q={q} value={answers.b1 ?? ''} error={errors.b1} onChange={(b1) => update({ b1 })} />
      );
    }
    const raw = values[id];
    const selected = Array.isArray(raw) ? raw : raw ? [raw] : [];
    const full = id === 'b10' && selected.length >= (B10.maxSelections ?? 2);
    return (
      <ChoiceList
        key={id}
        question={q}
        layout={LAYOUT[id]}
        selected={selected}
        disabledIds={full ? q.options?.filter((o) => !selected.includes(o.id)).map((o) => o.id) : undefined}
        error={errors[id]}
        otherError={errors[`${id}Other`]}
        otherValue={values[`${id}Other`] as string | undefined}
        onOther={(text) => update({ [`${id}Other`]: text })}
        onToggle={(option) => {
          if (id === 'b10') update({ b10: toggleB10(selected, option) });
          else if (id === 'b4') update({ b4: option as Stage });
          else update({ [id]: option });
        }}
      />
    );
  });
}
