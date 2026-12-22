import { useEffect, useMemo, useState } from 'react';
import { B0 } from '../survey/schema';
import {
  countryByIso,
  formatPhone,
  parsePhone,
  PHONE_COUNTRIES,
  PHONE_COUNTRIES_REST,
  sameDial,
} from '../survey/phone';
import type { Answers, ContactField, StepErrors } from '../survey/types';
import { errorId } from './Field';

interface Props {
  answers: Answers;
  errors: StepErrors;
  update: (patch: Partial<Answers>) => void;
}

const INPUT: Record<Exclude<ContactField, 'phone'>, { type: string; autoComplete: string }> = {
  contactName: { type: 'text', autoComplete: 'name' },
  businessName: { type: 'text', autoComplete: 'organization' },
  cityCountry: { type: 'text', autoComplete: 'address-level2' },
  email: { type: 'email', autoComplete: 'email' },
};

function PhoneField({
  answers,
  errors,
  update,
}: {
  answers: Answers;
  errors: StepErrors;
  update: (patch: Partial<Answers>) => void;
}) {
  const parsed = useMemo(() => parsePhone(answers.phone), [answers.phone]);
  const [iso, setIso] = useState(parsed.iso);
  const [local, setLocal] = useState(parsed.local);

  useEffect(() => {
    // Con prefijo compartido (+1, +7…) se respeta el país que eligió la persona.
    setIso((current) => (sameDial(current, parsed.iso) ? current : parsed.iso));
    setLocal(parsed.local);
  }, [parsed.iso, parsed.local]);

  const patch = (nextIso: string, nextLocal: string) => {
    setIso(nextIso);
    setLocal(nextLocal);
    update({ phone: formatPhone(nextIso, nextLocal) });
  };

  const country = countryByIso(iso) ?? PHONE_COUNTRIES[0];
  const prefixAria = `Prefijo del país: ${country.name} ${country.dial}`;

  return (
    <div className="contact">
      <span id="phone-field-label">Teléfono o WhatsApp</span>
      <div className="phone-row">
        <label className="phone-prefix">
          <span className="sr-only">Prefijo del país</span>
          <span className="phone-prefix__face" aria-hidden="true">
            <span className="phone-prefix__dial">{country.dial}</span>
            <svg className="phone-prefix__chevron" width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M4 6l4 4 4-4"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <select
            className="phone-prefix__select"
            value={iso}
            title={prefixAria}
            aria-label={prefixAria}
            aria-invalid={errors.phone ? true : undefined}
            onChange={(e) => patch(e.target.value, local)}
          >
            {PHONE_COUNTRIES.map((c) => (
              <option key={c.iso} value={c.iso}>
                {c.name} {c.dial}
              </option>
            ))}
            <option disabled value="">
              ————————————
            </option>
            {PHONE_COUNTRIES_REST.map((c) => (
              <option key={c.iso} value={c.iso}>
                {c.name} {c.dial}
              </option>
            ))}
          </select>
        </label>
        <input
          className="input phone-row__number"
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          maxLength={14}
          value={local}
          aria-labelledby="phone-field-label"
          aria-describedby={errors.phone ? errorId('phone') : undefined}
          aria-invalid={errors.phone ? true : undefined}
          onChange={(e) => patch(iso, e.target.value)}
        />
      </div>
      {errors.phone && (
        <span className="error" id={errorId('phone')}>
          {errors.phone}
        </span>
      )}
    </div>
  );
}

export function ContactStep({ answers, errors, update }: Props) {
  return (
    <fieldset className="field">
      <legend className="sr-only">Tus datos</legend>
      <p className="help">Opcionales. Nos sirven para hacerte seguimiento.</p>
      {B0.fields.map(({ id, label }) =>
        id === 'phone' ? (
          <PhoneField key={id} answers={answers} errors={errors} update={update} />
        ) : (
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
            {errors[id] && (
              <span className="error" id={errorId(id)}>
                {errors[id]}
              </span>
            )}
          </label>
        ),
      )}
    </fieldset>
  );
}