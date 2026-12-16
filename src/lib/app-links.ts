/**
 * Einträge des App-Umschalters, ohne React. Die App gibt ihre Liste der Produkte; Adressen kommen
 * aus der Konfiguration der App (Umgebungsvariablen), nie fest aus dem Code.
 *
 * Regeln:
 * - Die eigene App steht immer in der Liste (markiert, ohne Adresse).
 * - Eine andere App erscheint nur mit gültiger Adresse (`https:`, für die Entwicklung auch
 *   `http://localhost`) und wenn die App sie der Person erlaubt (`allowed`, Standard: ja).
 * - Bleibt keine andere App übrig, ist die Liste leer: dann zeigt die App keinen Umschalter.
 *   So bleibt er unsichtbar, solange keine Adresse eingetragen ist.
 */

export interface AppLinkDef {
  /** Fester Schlüssel, z. B. `facet`. */
  id: string;
  /** Name im Menü. */
  label: string;
  /** Eine kurze Zeile, wofür die App ist. */
  description?: string | undefined;
  /** Adresse aus der Konfiguration; leer oder ungültig = Eintrag fehlt. */
  url?: string | null | undefined;
  /** Darf die Person diese App sehen? Entscheidet die App (Rolle). Standard: ja. */
  allowed?: boolean | undefined;
}

export interface AppLink {
  id: string;
  label: string;
  description: string | undefined;
  /** Normalisierte Adresse; `null` bei der eigenen App. */
  href: string | null;
  current: boolean;
}

/** Gültige Adresse oder `null`: nur `https:`, für die Entwicklung `http://localhost`. */
export function appUrlOf(value: string | null | undefined): string | null {
  const raw = value?.trim();
  if (!raw) return null;
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return null;
  }
  const local = url.hostname === 'localhost' || url.hostname === '127.0.0.1';
  if (url.protocol !== 'https:' && !(url.protocol === 'http:' && local)) return null;
  return url.href;
}

/** Sichtbare Einträge in der Reihenfolge der Liste; leer, wenn keine andere App übrig bleibt. */
export function switcherLinks(apps: readonly AppLinkDef[], currentId: string): AppLink[] {
  const links: AppLink[] = [];
  for (const app of apps) {
    const current = app.id === currentId;
    const href = current ? null : appUrlOf(app.url);
    if (!current && (href === null || app.allowed === false)) continue;
    links.push({ id: app.id, label: app.label, description: app.description, href, current });
  }
  return links.some((l) => !l.current) ? links : [];
}
