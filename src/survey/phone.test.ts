import { describe, expect, it } from 'vitest';
import {
  DEFAULT_PHONE_ISO,
  allPhoneCountries,
  formatPhone,
  parsePhone,
} from './phone';

describe('phone', () => {
  it('Colombia por defecto al parsear vacío o sin prefijo', () => {
    expect(parsePhone(undefined)).toEqual({ iso: DEFAULT_PHONE_ISO, local: '' });
    expect(parsePhone('')).toEqual({ iso: DEFAULT_PHONE_ISO, local: '' });
    expect(parsePhone('3001234567')).toEqual({ iso: DEFAULT_PHONE_ISO, local: '3001234567' });
  });

  it('formatea con espacio entre prefijo y dígitos locales', () => {
    expect(formatPhone('CO', '300 123-4567')).toBe('+57 3001234567');
    expect(formatPhone('MX', '')).toBe('');
  });

  it('parse y format son ida y vuelta para prefijos conocidos', () => {
    const samples = [
      { iso: 'CO', local: '3001234567' },
      { iso: 'MX', local: '5512345678' },
      { iso: 'ES', local: '612345678' },
    ];
    for (const { iso, local } of samples) {
      const formatted = formatPhone(iso, local);
      expect(parsePhone(formatted)).toEqual({ iso, local });
    }
  });

  it('todos los dial empiezan por + y no hay ISO duplicados', () => {
    const countries = allPhoneCountries();
    const isos = new Set<string>();
    for (const c of countries) {
      expect(c.dial.startsWith('+')).toBe(true);
      expect(isos.has(c.iso)).toBe(false);
      isos.add(c.iso);
    }
  });
});