import React, { useLayoutEffect, useRef } from 'react';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
const DURATION = 1400;

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function frameFor(text, revealCount) {
  let next = '';
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (ch === ' ' || ch === '\n') {
      next += ch;
    } else if (i < revealCount) {
      next += ch;
    } else {
      next += GLYPHS[(Math.random() * GLYPHS.length) | 0];
    }
  }
  return next;
}

export default function ScrambleText({ text, playId }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    if (prefersReducedMotion()) {
      node.textContent = text;
      node.classList.remove('is-scrambling');
      return undefined;
    }

    let raf = 0;
    let cancelled = false;
    const start = performance.now();
    node.classList.add('is-scrambling');
    node.textContent = frameFor(text, 0);

    const tick = (now) => {
      if (cancelled) return;
      const t = Math.min(1, (now - start) / DURATION);
      if (t === 1) {
        node.textContent = text;
        node.classList.remove('is-scrambling');
        return;
      }
      node.textContent = frameFor(text, Math.floor(t * text.length));
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      node.classList.remove('is-scrambling');
    };
  }, [text, playId]);

  return (
    <span ref={ref} className="scramble" aria-hidden="true">
      {text}
    </span>
  );
}
