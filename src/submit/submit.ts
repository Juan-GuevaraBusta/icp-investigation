import { generateClient } from 'aws-amplify/data';
import { ZodError } from 'zod';
import type { Schema } from '../../amplify/data/resource';
import { submissionSchema, toSubmission } from '../survey/logic';
import type { Answers } from '../survey/types';
import { NetworkError, ServerError, ValidationError } from './errors';

export type SubmitSurveyMeta = {
  startedAt: number;
  /** Honeypot anti-bot: si viene relleno, no se envía nada. */
  hp?: string;
  isTest?: boolean;
};

const MAX_ATTEMPTS = 3;
const BASE_BACKOFF_MS = 400;

const client = () => generateClient<Schema>({ authMode: 'identityPool' });

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export function isNetworkFailure(err: unknown): boolean {
  if (err instanceof TypeError) return true;
  if (err instanceof Error) {
    const m = err.message.toLowerCase();
    return m.includes('network') || m.includes('fetch') || m.includes('failed to fetch');
  }
  return false;
}

function validationMessage(err: unknown): string {
  if (err instanceof ZodError) {
    return 'Los datos de la encuesta no son válidos. Revisa las respuestas e inténtalo de nuevo.';
  }
  if (err instanceof Error && err.message) return err.message;
  return 'Los datos de la encuesta no son válidos.';
}

function ensureOnline(): void {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    throw new NetworkError('No hay conexión a internet. Comprueba tu red e inténtalo de nuevo.');
  }
}

/** Persiste la encuesta en DynamoDB vía Amplify Data (solo create como invitado). */
export async function submitSurvey(
  answers: Answers,
  meta: SubmitSurveyMeta,
): Promise<{ id: string }> {
  if (meta.hp?.trim()) {
    return { id: `silenced-${Date.now()}` };
  }

  ensureOnline();

  let payload;
  try {
    const durationSec = Math.max(0, Math.round((Date.now() - meta.startedAt) / 1000));
    const envMeta = {
      durationSec,
      isTest: meta.isTest ?? false,
      userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : undefined,
      locale: typeof navigator !== 'undefined' ? navigator.language : undefined,
    };
    payload = toSubmission(answers, envMeta);
    payload = submissionSchema.parse(payload);
  } catch (err) {
    throw new ValidationError(validationMessage(err));
  }

  let lastNetwork: unknown;
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    ensureOnline();
    try {
      const { data, errors } = await client().models.SurveyResponse.create(payload);
      if (errors?.length) {
        throw new ServerError(
          errors.map((e) => e.message).filter(Boolean).join(' ') ||
            'El servidor no pudo guardar tu respuesta. Inténtalo más tarde.',
        );
      }
      if (!data?.id) {
        throw new ServerError('El servidor no devolvió un identificador de respuesta.');
      }
      return { id: data.id };
    } catch (err) {
      if (err instanceof ValidationError || err instanceof ServerError) throw err;
      if (isNetworkFailure(err)) {
        lastNetwork = err;
        if (attempt < MAX_ATTEMPTS) {
          await sleep(BASE_BACKOFF_MS * 2 ** (attempt - 1));
          continue;
        }
        throw new NetworkError(
          'No se pudo enviar por un problema de red. Comprueba tu conexión e inténtalo de nuevo.',
        );
      }
      throw new ServerError(
        err instanceof Error ? err.message : 'Error inesperado al enviar la encuesta.',
      );
    }
  }

  throw new NetworkError(
    lastNetwork instanceof Error
      ? lastNetwork.message
      : 'No se pudo enviar por un problema de red. Comprueba tu conexión e inténtalo de nuevo.',
  );
}