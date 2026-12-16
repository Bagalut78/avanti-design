import { ArrowUpRight, Check, LayoutGrid } from 'lucide-react';
import { Popover as PopoverPrimitive } from 'radix-ui';
import type { AppLink } from '@/lib/app-links';
import { cn } from '@/lib/cn';

export type { AppLink, AppLinkDef } from '@/lib/app-links';

export interface AppSwitcherProps {
  /** Einträge aus `switcherLinks()`; leer = kein Umschalter. */
  links: readonly AppLink[];
  /** Name des Knopfs für Vorleser und Hinweis (Standard: „Apps wechseln“). */
  label?: string;
  /** Zusatz bei der eigenen App (Standard: „geöffnet“). */
  currentLabel?: string;
  /** Hinweis für Vorleser an jedem Link (Standard: „öffnet in neuem Tab“). */
  newTabLabel?: string;
  className?: string;
}

/**
 * App-Umschalter der Designsprache 2: ein Knopf mit Raster-Symbol neben dem Logo in der
 * Seitenleiste. Er öffnet ein kleines Menü mit den Produkten; die eigene App ist markiert, die
 * anderen öffnen in einem neuen Tab, damit nichts verloren geht (z. B. ein laufendes Gespräch).
 * Kennt weder Rollen noch Adressen: die App gibt die Einträge aus `switcherLinks()` hinein. Ohne
 * Einträge zeigt er nichts. Esc und Klick daneben schließen, der Fokus kehrt zum Knopf zurück
 * (Radix).
 */
export function AppSwitcher({
  links,
  label = 'Apps wechseln',
  currentLabel = 'geöffnet',
  newTabLabel = 'öffnet in neuem Tab',
  className,
}: AppSwitcherProps) {
  if (links.length === 0) return null;
  return (
    <PopoverPrimitive.Root>
      <PopoverPrimitive.Trigger
        aria-label={label}
        title={label}
        className={cn(
          'ds-press inline-flex size-8 shrink-0 items-center justify-center rounded-ds-control text-sidebar-foreground outline-none transition-colors duration-150 ease-ds-out hover:bg-white/[0.06] hover:text-sidebar-accent-foreground focus-visible:ring-2 focus-visible:ring-sidebar-ring data-[state=open]:bg-white/[0.08] data-[state=open]:text-sidebar-accent-foreground',
          className,
        )}
      >
        <LayoutGrid className="size-4" strokeWidth={1.5} aria-hidden="true" />
      </PopoverPrimitive.Trigger>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          data-slot="ds-app-switcher"
          align="start"
          sideOffset={6}
          collisionPadding={8}
          className="z-50 w-64 animate-ds-enter rounded-ds-card border border-border bg-popover p-1.5 text-popover-foreground shadow-ds-3"
        >
          <nav aria-label={label}>
            <ul className="flex flex-col gap-0.5">
              {links.map((l) => (
                <li key={l.id}>
                  {l.current || l.href === null ? (
                    <div
                      aria-current="true"
                      className="flex items-start gap-2.5 rounded-ds-control bg-accent px-2.5 py-2"
                    >
                      <Entry link={l} />
                      <Check
                        className="mt-0.5 size-4 shrink-0 text-foreground"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <span className="sr-only">{currentLabel}</span>
                    </div>
                  ) : (
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/app flex items-start gap-2.5 rounded-ds-control px-2.5 py-2 outline-none transition-colors duration-150 ease-ds-out hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <Entry link={l} />
                      <ArrowUpRight
                        className="mt-0.5 size-4 shrink-0 text-muted-foreground group-hover/app:text-foreground"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <span className="sr-only">({newTabLabel})</span>
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  );
}

function Entry({ link }: { link: AppLink }) {
  return (
    <span className="flex min-w-0 flex-1 flex-col">
      <span className="truncate text-[13px] font-medium text-foreground">{link.label}</span>
      {link.description && (
        <span className="truncate text-xs text-muted-foreground">{link.description}</span>
      )}
    </span>
  );
}
