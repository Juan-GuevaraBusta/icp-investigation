// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from '../App';
import { sendSurvey } from './submitBridge';

vi.mock('./submitBridge', () => ({ sendSurvey: vi.fn() }));
const send = vi.mocked(sendSurvey);

beforeEach(() => {
  localStorage.clear();
  send.mockReset().mockResolvedValue();
  window.scrollTo = () => {};
});
afterEach(cleanup);

const click = (name: RegExp | string, role = 'button') => fireEvent.click(screen.getByRole(role, { name }));
const next = () => click('Siguiente');
const heading = () => screen.getByRole('heading', { level: 1 }).textContent;
const radio = (name: RegExp) => click(name, 'radio');
const pick = (value: string) =>
  fireEvent.click(document.querySelector<HTMLInputElement>(`input[value="${value}"]`)!);

function skipContact() {
  expect(heading()).toBe('Tus datos');
  next();
}

function context(stage: string) {
  click('Empezar');
  skipContact();
  fireEvent.change(screen.getByRole('textbox', { name: /qué hace tu negocio/ }), { target: { value: 'Vendo pan' } });
  pick('b2_tradicional');
  pick('b3_comercio');
  next();
  pick(stage);
  if (stage !== 'b4_validacion') pick('b5_500_2000');
  pick('b6_1_3_meses');
  pick('b7_1');
  next();
  pick('b8_1_3');
  pick('b9_cofundador');
  pick('b10_ventas');
  next();
}

function pain(code: string, spent = false) {
  const low = code.toLowerCase();
  pick(`${low}_q1_1`);
  pick(`${low}_q2_1`);
  next();
  pick('t1_equipo');
  pick(spent ? 't2_si' : 't2_no');
  if (spent) {
    pick('t3_100_500');
    pick('t3d_herramientas');
  }
  radio(/^7$/);
  next();
}

describe('flujo completo', () => {
  it('Validación con un dolor: sin B5, envía y borra el borrador', async () => {
    render(<App />);
    context('b4_validacion');
    expect(screen.queryByText(/Mi canal de adquisición/)).toBeNull();
    click(/No tengo evidencia suficiente/);
    expect(screen.getByText('Paso 5 de 8')).toBeTruthy();
    next();
    expect(screen.getByText(/Dolor 1 de 1/)).toBeTruthy();
    pain('D01');
    click('Enviar respuestas');
    await screen.findByText(/quedó enviado/);
    expect(send.mock.calls[0][0].ranking).toEqual(['D01']);
    expect(localStorage.length).toBe(0);
  });

  it('Expansión con tres dolores: respeta el orden y recalcula el total', () => {
    render(<App />);
    context('b4_expansion');
    expect(screen.getByText('Paso 5 de 6')).toBeTruthy();
    click(/Mi negocio no tiene capacidad/);
    click(/Todo pasa por mí/);
    click(/Mis procesos internos/);
    expect(screen.getByText('Paso 5 de 12')).toBeTruthy();
    next();
    expect(screen.getByText(/Dolor 1 de 3 · Mi negocio no tiene capacidad/)).toBeTruthy();
    pain('D10', true);
    expect(screen.getByText(/Dolor 2 de 3 · Todo pasa por mí/)).toBeTruthy();
    pain('D08');
    pain('D09');
    expect(heading()).toBe('Cierre');
  });

  it('envía el cierre sin responder C1 con c1 undefined', async () => {
    render(<App />);
    context('b4_validacion');
    click(/Ninguno actualmente/);
    next();
    expect(heading()).toBe('Cierre');
    expect(screen.getByText(/Opcional\. Puedes enviar sin responder\./)).toBeTruthy();
    click('Enviar respuestas');
    await screen.findByText(/quedó enviado/);
    expect(send.mock.calls[0][0].c1).toBeUndefined();
  });

  it('D12 excluye el resto y salta al cierre; el error permite reintentar', async () => {
    send.mockRejectedValueOnce(new Error('Fallo de red.'));
    render(<App />);
    context('b4_primeras_ventas');
    click(/Todo pasa por mí/);
    click(/Ninguno actualmente/);
    expect(screen.getByRole('button', { name: /Todo pasa por mí/ }).getAttribute('aria-pressed')).toBe('false');
    next();
    expect(heading()).toBe('Cierre');
    click('Enviar respuestas');
    await screen.findByText('Fallo de red.');
    click('Reintentar');
    await screen.findByText(/quedó enviado/);
  });

  it('en contacto el prefijo cerrado muestra solo el dial (+52 México)', () => {
    render(<App />);
    click('Empezar');
    fireEvent.change(screen.getByRole('combobox', { name: /Prefijo del país/ }), { target: { value: 'MX' } });
    expect(document.querySelector('.phone-prefix__dial')?.textContent).toBe('+52');
  });

  it('prefijo México en contacto se envía con +52', async () => {
    render(<App />);
    click('Empezar');
    fireEvent.change(screen.getByRole('combobox', { name: /Prefijo del país/ }), { target: { value: 'MX' } });
    fireEvent.change(screen.getByRole('textbox', { name: /Teléfono o WhatsApp/ }), {
      target: { value: '5512345678' },
    });
    next();
    fireEvent.change(screen.getByRole('textbox', { name: /qué hace tu negocio/ }), { target: { value: 'Vendo pan' } });
    pick('b2_tradicional');
    pick('b3_comercio');
    next();
    pick('b4_validacion');
    pick('b6_1_3_meses');
    pick('b7_1');
    next();
    pick('b8_1_3');
    pick('b9_cofundador');
    pick('b10_ventas');
    next();
    click(/Ninguno actualmente/);
    next();
    click('Enviar respuestas');
    await screen.findByText(/quedó enviado/);
    expect(send.mock.calls[0][0].phone).toBe('+52 5512345678');
  });

  it('con prefijo compartido (+1) respeta el país elegido al escribir', () => {
    render(<App />);
    click('Empezar');
    const prefix = screen.getByRole<HTMLSelectElement>('combobox', { name: /Prefijo del país/ });
    fireEvent.change(prefix, { target: { value: 'PR' } });
    fireEvent.change(screen.getByRole('textbox', { name: /Teléfono o WhatsApp/ }), {
      target: { value: '7875551234' },
    });
    expect(prefix.value).toBe('PR');
  });

  it('tras Empezar el primer paso es contacto y admite avanzar vacío', () => {
    render(<App />);
    click('Empezar');
    expect(heading()).toBe('Tus datos');
    expect(screen.getByText(/Opcionales\. Nos sirven/)).toBeTruthy();
    next();
    expect(heading()).toBe('Tu negocio');
  });

  it('no avanza con huecos y permite reanudar el borrador', () => {
    render(<App />);
    click('Empezar');
    skipContact();
    next();
    expect(screen.getByText('Escribe una respuesta.')).toBeTruthy();
    fireEvent.change(screen.getByRole('textbox', { name: /qué hace tu negocio/ }), { target: { value: 'Pan' } });
    cleanup();
    render(<App />);
    click('Continuar donde quedé');
    expect(screen.getByDisplayValue('Pan')).toBeTruthy();
  });

  it('en "Tu negocio" vacío Siguiente está aria-disabled hasta B1, B2 y B3', () => {
    render(<App />);
    click('Empezar');
    skipContact();
    const siguiente = screen.getByRole('button', { name: 'Siguiente' });
    expect(siguiente.getAttribute('aria-disabled')).toBe('true');
    fireEvent.change(screen.getByRole('textbox', { name: /qué hace tu negocio/ }), { target: { value: 'Vendo pan' } });
    pick('b2_tradicional');
    pick('b3_comercio');
    expect(siguiente.getAttribute('aria-disabled')).toBeNull();
  });

  it('en "Tus datos" Siguiente está activo desde el inicio', () => {
    render(<App />);
    click('Empezar');
    expect(heading()).toBe('Tus datos');
    expect(screen.getByRole('button', { name: 'Siguiente' }).getAttribute('aria-disabled')).toBeNull();
  });

  it('en cierre Enviar respuestas está activo sin responder C1', () => {
    render(<App />);
    context('b4_validacion');
    click(/Ninguno actualmente/);
    next();
    expect(heading()).toBe('Cierre');
    expect(screen.getByRole('button', { name: 'Enviar respuestas' }).getAttribute('aria-disabled')).toBeNull();
  });

  it('sin conexión bloquea el envío y lo libera al volver la red', () => {
    const online = vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(false);
    render(<App />);
    context('b4_validacion');
    click(/Ninguno actualmente/);
    next();
    const button = screen.getByRole<HTMLButtonElement>('button', { name: 'Enviar respuestas' });
    expect(button.disabled).toBe(true);
    expect(screen.getByRole('status').textContent).toMatch(/Sin conexión/);
    online.mockReturnValue(true);
    act(() => void window.dispatchEvent(new Event('online')));
    expect(button.disabled).toBe(false);
    online.mockRestore();
  });
});
