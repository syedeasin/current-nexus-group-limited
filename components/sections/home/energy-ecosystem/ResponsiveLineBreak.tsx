/**
 * A heading line break that only applies from 768px; below that it is a plain
 * space, so phones wrap the heading naturally.
 *
 * It has no React children on purpose: TextReveal passes childless elements
 * through untouched (it would drop a bare " " text node while splitting words),
 * so the space survives the word split.
 */
export default function ResponsiveLineBreak() {
  return (
    <>
      <span className="md:hidden" dangerouslySetInnerHTML={{ __html: " " }} />
      <br className="hidden md:block" />
    </>
  );
}
