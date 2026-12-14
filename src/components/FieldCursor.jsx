import { useEffect, useRef } from 'react';

export default function FieldCursor() {
  const marker = useRef(null);

  useEffect(() => {
    const cursor = marker.current;
    const enabled = window.matchMedia('(pointer: fine) and (hover: hover) and (prefers-reduced-motion: no-preference)');
    const controller = new AbortController();
    const options = { signal: controller.signal };
    let frame = 0;

    function hide() {
      cancelAnimationFrame(frame);
      frame = 0;
      cursor.removeAttribute('data-visible');
      document.documentElement.removeAttribute('data-crop-cursor');
    }

    function move(event) {
      const target = event.target;
      if (!enabled.matches || event.pointerType !== 'mouse' || !(target instanceof Element) ||
          target.closest('input, textarea, select, label, [contenteditable], iframe, video')) {
        hide();
        return;
      }

      const { clientX, clientY } = event;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        cursor.style.transform = `translate3d(${clientX - 14}px, ${clientY - 14}px, 0)`;
        document.documentElement.setAttribute('data-crop-cursor', '');
        cursor.setAttribute('data-visible', '');
      });
    }

    window.addEventListener('pointermove', move, { ...options, passive: true });
    window.addEventListener('pointerout', (event) => { if (!event.relatedTarget) hide(); }, options);
    window.addEventListener('pointercancel', hide, options);
    window.addEventListener('blur', hide, options);
    document.addEventListener('focusin', hide, options);
    enabled.addEventListener('change', hide, options);
    return () => {
      controller.abort();
      hide();
    };
  }, []);

  return <span ref={marker} className="field-cursor" aria-hidden="true">&#x1F33E;</span>;
}
