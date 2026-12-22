import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { Answers } from '../survey/types';
import { NetworkError, ValidationError } from './errors';
import { submitSurvey } from './submit';

const createMock = vi.fn();

vi.mock('aws-amplify/data', () => ({
  generateClient: () => ({
    models: { SurveyResponse: { create: createMock } },
  }),
}));

const complete: Answers = {
  b1: 'Vendo café a oficinas',
  b2: 'b2_tradicional',
  b3: 'b3_comercio',
  b4: 'b4_primeras_ventas',
  b5: 'b5_menos_500',
  b6: 'b6_1_3_meses',
  b7: 'b7_1',
  b8: 'b8_1_3',
  b9: 'b9_cofundador',
  b10: ['b10_ventas'],
  ranking: ['D01'],
  pains: {
    D01: {
      q1: 'd01_q1_1',
      q2: 'd01_q2_1',
      t1: ['t1_equipo'],
      t2: 't2_si',
      t3Range: 't3_menos_100',
      t3Destino: 't3d_publicidad',
      t4: 8,
    },
  },
};

describe('submitSurvey', () => {
  beforeEach(() => {
    createMock.mockReset();
    vi.stubGlobal('navigator', { onLine: true, userAgent: 'vitest', language: 'es-CO' });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it('envía y devuelve el id', async () => {
    createMock.mockResolvedValue({ data: { id: 'resp-1' }, errors: undefined });
    const meta = { startedAt: Date.now() - 5000, isTest: true };
    await expect(submitSurvey(complete, meta)).resolves.toEqual({ id: 'resp-1' });
    expect(createMock).toHaveBeenCalledTimes(1);
    const input = createMock.mock.calls[0]![0];
    expect(input.isTest).toBe(true);
    expect(input.durationSec).toBeGreaterThanOrEqual(4);
    expect(input.userAgent).toBe('vitest');
    expect(input.locale).toBe('es-CO');
  });

  it('falla con ValidationError si faltan datos', async () => {
    await expect(submitSurvey({ ranking: [] }, { startedAt: Date.now() })).rejects.toBeInstanceOf(
      ValidationError,
    );
    expect(createMock).not.toHaveBeenCalled();
  });

  it('reintenta en error de red y acaba con éxito', async () => {
    vi.useFakeTimers();
    createMock
      .mockRejectedValueOnce(new TypeError('Failed to fetch'))
      .mockRejectedValueOnce(new TypeError('Failed to fetch'))
      .mockResolvedValue({ data: { id: 'resp-2' }, errors: undefined });

    const p = submitSurvey(complete, { startedAt: Date.now() });
    await vi.runAllTimersAsync();
    await expect(p).resolves.toEqual({ id: 'resp-2' });
    expect(createMock).toHaveBeenCalledTimes(3);
  });

  it('lanza NetworkError sin conexión', async () => {
    vi.stubGlobal('navigator', { onLine: false, userAgent: 'vitest', language: 'es' });
    await expect(submitSurvey(complete, { startedAt: Date.now() })).rejects.toBeInstanceOf(NetworkError);
    expect(createMock).not.toHaveBeenCalled();
  });

  it('honeypot relleno no llama a la API', async () => {
    await expect(submitSurvey(complete, { startedAt: Date.now(), hp: 'bot' })).resolves.toMatchObject({
      id: expect.stringMatching(/^silenced-/),
    });
    expect(createMock).not.toHaveBeenCalled();
  });
});