import { useEffect, useState } from 'react';
import { activeRanking, buildSteps } from '../survey/flow';
import { validateStep } from '../survey/logic';
import type { Answers, PainAnswers, PainCode } from '../survey/types';
import { clearDraft, loadDraft, saveDraft } from './storage';
import { sendSurvey } from './submitBridge';

export type Phase = 'intro' | 'form' | 'sending' | 'done';

export function useSurvey() {
  const [saved] = useState(loadDraft);
  const [phase, setPhase] = useState<Phase>('intro');
  const [answers, setAnswers] = useState<Answers>({});
  const [stepId, setStepId] = useState('contact');
  const [startedAt, setStartedAt] = useState(0);
  const [direction, setDirection] = useState<'forward' | 'back'>('forward');
  const [attempt, setAttempt] = useState(0);
  const [sendError, setSendError] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const { steps } = buildSteps(answers);
  const index = Math.max(0, steps.findIndex((s) => s.id === stepId));
  const step = steps[index];
  const errors = attempt ? validateStep(step, answers) : {};
  const complete = Object.keys(validateStep(step, answers)).length === 0;

  useEffect(() => {
    if (phase === 'form') saveDraft({ answers, stepId: step.id, startedAt });
  }, [phase, answers, step.id, startedAt]);

  const update = (patch: Partial<Answers>) =>
    setAnswers((prev) => {
      const next = { ...prev, ...patch };
      // Al cambiar de etapa se descartan del ranking los dolores que ya no aplican.
      return patch.b4 ? { ...next, ranking: activeRanking(next) } : next;
    });

  const updatePain = (code: PainCode, patch: PainAnswers) =>
    setAnswers((prev) => ({
      ...prev,
      pains: { ...prev.pains, [code]: { ...prev.pains?.[code], ...patch } },
    }));

  const go = (to: number, dir: 'forward' | 'back') => {
    setDirection(dir);
    setAttempt(0);
    setSendError('');
    setStepId(steps[to].id);
  };

  const submit = async () => {
    // Un borrador antiguo puede traer huecos en pasos anteriores.
    const pending = steps.findIndex((s) => Object.keys(validateStep(s, answers)).length > 0);
    if (pending >= 0) {
      go(pending, 'back');
      setAttempt(1);
      return;
    }
    setSendError('');
    if (!navigator.onLine) return;
    setPhase('sending');
    try {
      await sendSurvey(answers, { startedAt, hp: honeypot, isTest: new URLSearchParams(window.location.search).has('prueba') });
      clearDraft();
      setPhase('done');
    } catch (error) {
      setPhase('form');
      setSendError(error instanceof Error ? error.message : 'No pudimos enviar tus respuestas.');
    }
  };

  return {
    phase, answers, steps, index, step, errors, complete, direction, attempt, sendError, honeypot,
    setHoneypot, update, updatePain,
    canResume: saved !== null,
    start() {
      clearDraft();
      setAnswers({});
      setStepId('contact');
      setStartedAt(Date.now());
      setPhase('form');
    },
    resume() {
      if (!saved) return;
      setAnswers(saved.answers);
      setStepId(saved.stepId);
      setStartedAt(saved.startedAt);
      setPhase('form');
    },
    back: () => go(index - 1, 'back'),
    next() {
      if (Object.keys(validateStep(step, answers)).length > 0) setAttempt((n) => n + 1);
      else if (step.kind === 'closing') void submit();
      else go(index + 1, 'forward');
    },
  };
}
