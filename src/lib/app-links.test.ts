import { describe, expect, it } from 'vitest';
import { appUrlOf, switcherLinks, type AppLinkDef } from './app-links';

const APPS: AppLinkDef[] = [
  { id: 'suite', label: 'Suite', url: 'https://suite.beispiel.example' },
  {
    id: 'lernen',
    label: 'Lernen',
    description: 'Schulungen',
    url: 'https://lernen.beispiel.example/',
  },
  { id: 'berichte', label: 'Berichte', url: '' },
];

describe('appUrlOf', () => {
  it('nimmt https und lokales http, sonst nichts', () => {
    expect(appUrlOf(' https://a.example ')).toBe('https://a.example/');
    expect(appUrlOf('http://localhost:3000')).toBe('http://localhost:3000/');
    expect(appUrlOf('http://a.example')).toBeNull();
    expect(appUrlOf('javascript:alert(1)')).toBeNull();
    expect(appUrlOf('kein link')).toBeNull();
    expect(appUrlOf('')).toBeNull();
    expect(appUrlOf(undefined)).toBeNull();
  });
});

describe('switcherLinks', () => {
  it('eigene App markiert ohne Adresse, andere mit Adresse, leere fehlen', () => {
    expect(switcherLinks(APPS, 'suite')).toEqual([
      { id: 'suite', label: 'Suite', description: undefined, href: null, current: true },
      {
        id: 'lernen',
        label: 'Lernen',
        description: 'Schulungen',
        href: 'https://lernen.beispiel.example/',
        current: false,
      },
    ]);
  });

  it('nicht erlaubte Apps fehlen', () => {
    const apps = APPS.map((a) => (a.id === 'lernen' ? { ...a, allowed: false } : a));
    expect(switcherLinks(apps, 'berichte').map((l) => l.id)).toEqual(['suite', 'berichte']);
  });

  it('ohne andere App leer (kein Umschalter)', () => {
    const none = APPS.map((a) => ({ ...a, url: '' }));
    expect(switcherLinks(none, 'suite')).toEqual([]);
    expect(switcherLinks([], 'suite')).toEqual([]);
  });

  it('eigene App steht drin, auch wenn sie nicht in der Konfiguration erlaubt ist', () => {
    const apps = APPS.map((a) => (a.id === 'suite' ? { ...a, allowed: false } : a));
    expect(switcherLinks(apps, 'suite')[0]).toMatchObject({ id: 'suite', current: true });
  });
});
