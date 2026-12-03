/** Section title in the site's editorial style: a hairline, a small index number and a large heading. */
export function SectionHead({ num, id, title, intro }: { num?: string; id?: string; title: string; intro?: string }) {
  return (
    <header className="sec-head reveal">
      {num && (
        <span className="sec-num" aria-hidden="true">
          {num}
        </span>
      )}
      <h2 id={id}>{title}</h2>
      {intro && <p className="sec-intro">{intro}</p>}
    </header>
  );
}
