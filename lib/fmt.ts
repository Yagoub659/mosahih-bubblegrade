/** Replace {name} placeholders. Kept separate from i18n.ts so client components can import it. */
export function fmt(s: string, vars: Record<string, string | number>) {
  return s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ''));
}
