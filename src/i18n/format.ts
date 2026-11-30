/** Fill {name} placeholders. A missing value is a bug, so it throws. */
export function fmt(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => {
    const v = values[key];
    if (v === undefined) throw new Error(`fmt: no value for {${key}} in "${template}"`);
    return String(v);
  });
}
