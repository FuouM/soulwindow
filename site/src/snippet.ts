/**
 * Code shown under each example is the example's own source, cut from the page file (imported
 * with ?raw) between `// #region name` and `// #endregion`, so what you read is what runs.
 */
export function regions(source: string): (name: string) => string {
  const found = new Map<string, string>();
  const re = /^[ \t]*\/\/ #region ([\w-]+)[^\n]*\n([\s\S]*?)^[ \t]*\/\/ #endregion/gm;
  for (const m of source.matchAll(re)) found.set(m[1]!, dedent(m[2]!));
  return (name) => {
    const code = found.get(name);
    if (code === undefined) throw new Error(`No #region ${name} in the page source`);
    return code;
  };
}

export function dedent(text: string): string {
  const lines = text.replace(/\s+$/, "").split("\n");
  const indents = lines.filter((l) => l.trim()).map((l) => /^[ \t]*/.exec(l)![0].length);
  const cut = indents.length ? Math.min(...indents) : 0;
  return lines.map((l) => l.slice(cut)).join("\n");
}
