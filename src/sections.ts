// Splits a rendered Markdown page into its "## " sections, so templates can lay
// each one out on its own (a card, a grid, two columns) while the words stay in
// the Markdown file. A section a template doesn't know gets the plain layout.

export interface Section {
  slug: string;   // the heading's id, e.g. "how-it-works"
  title: string;  // heading text as HTML
  body: string;   // everything up to the next "## " heading, as HTML
}

export function splitSections(html = ''): { intro: string; sections: Section[] } {
  const parts = html.split(/(?=<h2 id=")/);
  const intro = parts[0].startsWith('<h2 id="') ? '' : parts.shift()!;
  const sections = parts.map((part) => {
    const m = part.match(/^<h2 id="([^"]*)">([\s\S]*?)<\/h2>\s*/)!;
    return { slug: m[1], title: m[2], body: part.slice(m[0].length) };
  });
  return { intro, sections };
}

// "### " groups inside one section (the Support FAQ uses these).
export function splitGroups(html = ''): { intro: string; groups: Section[] } {
  const parts = html.split(/(?=<h3 id=")/);
  const intro = parts[0].startsWith('<h3 id="') ? '' : parts.shift()!;
  const groups = parts.map((part) => {
    const m = part.match(/^<h3 id="([^"]*)">([\s\S]*?)<\/h3>\s*/)!;
    return { slug: m[1], title: m[2], body: part.slice(m[0].length) };
  });
  return { intro, groups };
}

// FAQ entries written as a bold question, then the answer, in one paragraph.
export function splitQuestions(html = ''): { q: string; a: string }[] {
  const out: { q: string; a: string }[] = [];
  for (const m of html.matchAll(/<p><strong>([\s\S]*?)<\/strong>\s*([\s\S]*?)<\/p>/g)) {
    out.push({ q: m[1], a: m[2].trim() ? `<p>${m[2].trim()}</p>` : '' });
  }
  return out;
}

// List items that start with a bold label ("**Voice logging:** did Siri…").
export function splitItems(html = ''): { label: string; text: string }[] {
  return [...html.matchAll(/<li>([\s\S]*?)<\/li>/g)].map((m) => {
    const b = m[1].match(/^<strong>([\s\S]*?)<\/strong>\s*([\s\S]*)$/);
    return b ? { label: b[1].replace(/[:.]\s*$/, ''), text: b[2] } : { label: '', text: m[1] };
  });
}
