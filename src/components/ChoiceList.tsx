import type { Question } from '../survey/types';
import { Field, errorId } from './Field';

interface Props {
  question: Question;
  name?: string;
  selected: string[];
  onToggle: (id: string) => void;
  otherValue?: string;
  onOther: (text: string) => void;
  error?: string;
  otherError?: string;
  layout?: 'list' | 'columns' | 'chips';
  /** Ids que no admiten selección (límite alcanzado). */
  disabledIds?: string[];
}

/** «Nombre: descripción» se muestra en dos niveles sin alterar el texto. */
function Label({ text }: { text: string }) {
  const cut = text.indexOf(': ');
  if (cut < 0) return <span>{text}</span>;
  return (
    <span>
      <strong>{text.slice(0, cut + 1)}</strong> <small>{text.slice(cut + 2)}</small>
    </span>
  );
}

export function ChoiceList(props: Props) {
  const { question, selected, onToggle, error, otherError, layout = 'list' } = props;
  const name = props.name ?? question.id;
  const multi = question.type === 'multi';
  const otherPicked = question.options?.some((o) => o.isOther && selected.includes(o.id));

  return (
    <Field legend={question.text} help={question.help} error={error} name={name}>
      <div className={`choices choices--${layout}`}>
        {question.options?.map((o) => (
          <label key={o.id} className="choice">
            <input
              type={multi ? 'checkbox' : 'radio'}
              name={name}
              value={o.id}
              checked={selected.includes(o.id)}
              disabled={props.disabledIds?.includes(o.id)}
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? errorId(name) : undefined}
              onChange={() => onToggle(o.id)}
            />
            <Label text={o.label} />
          </label>
        ))}
      </div>
      {otherPicked && (
        <div className="other">
          <input
            type="text"
            className="input"
            aria-label={`Especifica: ${question.text}`}
            placeholder="Especifica tu respuesta"
            maxLength={200}
            value={props.otherValue ?? ''}
            aria-invalid={otherError ? true : undefined}
            aria-describedby={otherError ? errorId(`${name}Other`) : undefined}
            onChange={(e) => props.onOther(e.target.value)}
          />
          {otherError && <p className="error" id={errorId(`${name}Other`)}>{otherError}</p>}
        </div>
      )}
    </Field>
  );
}
