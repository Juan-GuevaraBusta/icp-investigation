import { useEffect, useRef, type FormEvent, type KeyboardEvent } from 'react';
import { PAIN_BY_CODE, RANKING } from '../survey/schema';
import type { Step } from '../survey/types';
import { ClosingStep } from './ClosingStep';
import { ContactStep } from './ContactStep';
import { ContextStep } from './ContextStep';
import { DeepStep } from './DeepStep';
import { FichaStep } from './FichaStep';
import { ProgressRail } from './ProgressRail';
import { RankingStep } from './RankingStep';
import { useOnline } from './useOnline';
import type { useSurvey } from './useSurvey';

const CONTEXT_TITLES: Record<string, string> = {
  'context-1': 'Tu negocio',
  'context-2': 'Etapa y recursos',
  'context-3': 'Tu experiencia y tu rol',
};

function title(step: Step, pains: number): { eyebrow?: string; heading: string; subtitle?: string } {
  switch (step.kind) {
    case 'contact': return { heading: 'Tus datos' };
    case 'context': return { heading: CONTEXT_TITLES[step.id] };
    case 'ranking': return { heading: RANKING.text };
    case 'closing':
      return {
        heading: 'Cierre',
        subtitle: 'Opcional. Puedes enviar sin responder.',
      };
    default: return {
      eyebrow: `Dolor ${step.rank} de ${pains} · ${PAIN_BY_CODE[step.code].label}`,
      heading: step.kind === 'deep' ? 'Qué está pasando' : 'Qué has hecho y cuánto te frena',
    };
  }
}

export function StepScreen({ survey }: { survey: ReturnType<typeof useSurvey> }) {
  const { step, steps, index, answers, errors, complete, attempt, update, updatePain, sendError } = survey;
  const online = useOnline();
  const sending = survey.phase === 'sending';
  const last = step.kind === 'closing';
  const form = useRef<HTMLFormElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const { eyebrow, heading: text, subtitle } = title(step, steps.filter((s) => s.kind === 'deep').length);

  useEffect(() => {
    window.scrollTo(0, 0);
    heading.current?.focus({ preventScroll: true });
  }, [step.id]);

  // Tras un intento fallido, lleva al primer campo con error.
  useEffect(() => {
    if (!attempt) return;
    const invalid = form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')
      ?? form.current?.querySelector<HTMLElement>('.pain');
    invalid?.focus();
    invalid?.closest('fieldset, .field')?.scrollIntoView?.({ block: 'nearest' });
  }, [attempt]);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!sending) survey.next();
  };

  // Los controles nativos ya envían con Enter; el título enfocado no.
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Enter' && e.target === heading.current) onSubmit(e);
  };

  return (
    <>
      <ProgressRail steps={steps} index={index} />
      <form ref={form} noValidate onSubmit={onSubmit} onKeyDown={onKeyDown}>
        <main className={`step enter enter--${survey.direction}`} key={step.id}>
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1 ref={heading} tabIndex={-1}>{text}</h1>
          {subtitle && <p className="help">{subtitle}</p>}
          {step.kind === 'contact' && (
            <ContactStep answers={answers} errors={errors} update={update} />
          )}
          {step.kind === 'context' && (
            <ContextStep questionIds={step.questionIds} answers={answers} errors={errors} update={update} />
          )}
          {step.kind === 'ranking' && <RankingStep answers={answers} errors={errors} update={update} />}
          {step.kind === 'deep' && (
            <DeepStep code={step.code} value={answers.pains?.[step.code] ?? {}} errors={errors}
              update={(patch) => updatePain(step.code, patch)} />
          )}
          {step.kind === 'ficha' && (
            <FichaStep code={step.code} value={answers.pains?.[step.code] ?? {}} errors={errors}
              update={(patch) => updatePain(step.code, patch)} />
          )}
          {last && (
            <ClosingStep answers={answers} errors={errors} update={update}
              honeypot={survey.honeypot} onHoneypot={survey.setHoneypot} />
          )}
        </main>

        <footer className="actions">
          {Object.keys(errors).length > 0 && (
            <p className="error" role="alert">Revisa las respuestas marcadas.</p>
          )}
          {last && !online && (
            <p className="notice" role="status">
              Sin conexión. Tus respuestas están guardadas; podrás enviarlas cuando vuelva la red.
            </p>
          )}
          {last && online && sendError && <p className="error" role="alert">{sendError}</p>}
          <div className="actions__row">
            {index > 0 && (
              <button type="button" className="button button--ghost" onClick={survey.back} disabled={sending}>
                Atrás
              </button>
            )}
            <button
              type="submit"
              className={`button${complete ? '' : ' button--pending'}`}
              aria-disabled={complete ? undefined : true}
              disabled={sending || (last && !online)}
            >
              {sending ? 'Enviando…' : !last ? 'Siguiente' : sendError ? 'Reintentar' : 'Enviar respuestas'}
            </button>
          </div>
        </footer>
      </form>
    </>
  );
}
