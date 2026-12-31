import { useEffect, useRef } from 'react';

/** A debugging aid: shows how many times the component around it has rendered. */
export function RenderCount() {
  const count = useRef(0);
  const output = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    count.current++;
    output.current!.textContent = String(count.current);
  });

  return (
    <p style={{ marginBottom: 8, fontSize: 14 }}>
      Table rendered: <span ref={output} />
    </p>
  );
}
