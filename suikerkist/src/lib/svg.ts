/**
 * Maakt een Illustrator-SVG geschikt om inline te gebruiken:
 * - verwijdert XML-declaratie, commentaar en id's
 * - geeft classnamen en clipPath-id's een unieke prefix (Illustrator gebruikt
 *   overal .st0, .st1, … en die zouden anders tussen SVG's botsen)
 * - optioneel: kleuren vervangen (bv. zwart ratje → crème op donkere achtergrond)
 */
let counter = 0;

export function inlineSvg(
  raw: string,
  opts: { prefix?: string; recolor?: Record<string, string>; className?: string; label?: string } = {},
): string {
  const prefix = `${opts.prefix ?? 'svg'}${++counter}`;
  let svg = raw
    .replace(/<\?xml[^>]*>/, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/\s+id="[^"]*"/g, (m) => (m.includes('clippath') ? m : ''))
    .replace(/\.st(\d+)/g, `.${prefix}-$1`)
    .replace(/class="st(\d+)"/g, `class="${prefix}-$1"`)
    .replace(/clippath/g, `${prefix}-clip`);

  if (opts.recolor) {
    for (const [from, to] of Object.entries(opts.recolor)) {
      svg = svg.replace(new RegExp(from, 'gi'), to);
    }
  }

  const attrs = [
    opts.className ? `class="${opts.className}"` : '',
    opts.label ? `role="img" aria-label="${opts.label}"` : 'aria-hidden="true" focusable="false"',
  ]
    .filter(Boolean)
    .join(' ');

  return svg.replace('<svg ', `<svg ${attrs} `).trim();
}
