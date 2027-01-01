"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";

type Tab = { id: string; label: string; panel: ReactNode };

export default function ConsoleTabs({ tabs, labelledBy }: { tabs: Tab[]; labelledBy: string }) {
  const [active, setActive] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  function moveFocus(event: KeyboardEvent) {
    const next = {
      ArrowRight: (active + 1) % tabs.length,
      ArrowLeft: (active - 1 + tabs.length) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    buttons.current[next]?.focus();
  }

  return (
    <div className="lp-console-frame">
      <div className="lp-console-bar">
        <p aria-hidden="true"><i /><i /><i />Chronicle <span>Console</span></p>
        <p className="lp-console-tag">Preview</p>
      </div>
      <div className="lp-console-tabs" role="tablist" aria-labelledby={labelledBy} onKeyDown={moveFocus}>
        {tabs.map(({ id, label }, i) => (
          <button key={id} type="button" role="tab" id={`console-tab-${id}`}
            ref={element => { buttons.current[i] = element; }}
            aria-selected={active === i} aria-controls={`console-${id}`}
            tabIndex={active === i ? 0 : -1} onClick={() => setActive(i)}>
            {label}
          </button>
        ))}
      </div>
      <div className="lp-console-panels">
        {tabs.map(({ id, panel }, i) => (
          <div key={id} className="lp-console-panel" role="tabpanel" id={`console-${id}`}
            aria-labelledby={`console-tab-${id}`} data-active={active === i}>
            <div className="lp-console-sheet lp-ivory">{panel}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
