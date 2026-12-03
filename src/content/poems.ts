/**
 * POETRY SAMPLES shown on the Services page, in every language version.
 *
 * TODO: replace these placeholders with your own poems.
 * - `lang` is the language the poem is written in. It sets the text direction
 *   and tells screen readers how to pronounce it, so a Hebrew poem shows
 *   correctly on the English and Spanish pages too.
 * - Put a blank line between stanzas. Line breaks are kept as written.
 * - Remove `placeholder: true` once the text is real (it hides the
 *   "sample text" badge).
 */
export interface Poem {
  title: string;
  lang: 'he' | 'en' | 'es';
  body: string;
  /** Optional: where it was published or performed. */
  note?: string;
  placeholder?: boolean;
}

export const poems: Poem[] = [
  {
    title: 'כותרת השיר הראשון',
    lang: 'he',
    placeholder: true,
    body: `כאן יופיע שיר אמיתי.
השורות נשמרות בדיוק כמו שנכתבו,

ושורה ריקה מפרידה בין בתים.
את הטקסט עורכים בקובץ src/content/poems.ts`,
  },
  {
    title: 'כותרת השיר השני',
    lang: 'he',
    placeholder: true,
    body: `מקום לשיר נוסף:
שיר קצר, קטע מ-Spoken Word,
או מילים לשיר.`,
  },
  {
    title: 'Title of an English poem',
    lang: 'en',
    placeholder: true,
    body: `A real poem goes here.
Line breaks are kept as written,

and an empty line separates stanzas.`,
  },
];
