import { useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';

interface SelectProps<T extends string> {
  id: string;
  label: string;
  value: T;
  options: { value: T; label: string; detail?: string }[];
  onChange: (value: T) => void;
}

export function Select<T extends string>({ id, label, value, options, onChange }: SelectProps<T>) {
  const button = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const search = useRef({ text: '', time: 0 });
  const [active, setActive] = useState<number | null>(null);
  const open = active !== null;
  const selected = options.findIndex(item => item.value === value);
  const listId = id + '-list';

  function close() {
    setActive(null);
    search.current.text = '';
  }

  function choose(index: number) {
    close();
    button.current?.focus({ preventScroll: true });
    onChange(options[index].value);
  }

  useLayoutEffect(() => {
    const trigger = button.current;
    const menu = list.current;
    if (!open || !trigger || !menu) return;

    const position = () => {
      const rect = trigger.getBoundingClientRect();
      const header = document.querySelector('.site-header')?.getBoundingClientRect().bottom ?? 0;
      const below = window.innerHeight - rect.bottom - 18;
      const above = rect.top - header - 18;
      const up = below < menu.scrollHeight + 2 && above > below;
      menu.toggleAttribute('data-above', up);
      menu.style.maxHeight = Math.max(90, up ? above : below) + 'px';
    };

    const dismiss = (event: PointerEvent) => {
      if (!trigger.parentElement?.contains(event.target as Node)) close();
    };

    position();
    window.addEventListener('resize', position);
    document.addEventListener('pointerdown', dismiss);
    return () => {
      window.removeEventListener('resize', position);
      document.removeEventListener('pointerdown', dismiss);
    };
  }, [open, options.length]);

  useLayoutEffect(() => {
    if (active !== null) {
      list.current?.children[active]?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    }
  }, [active]);

  function handleKey(event: KeyboardEvent<HTMLButtonElement>) {
    const last = options.length - 1;
    const key = event.key;
    if (key === 'Escape' || key === 'Tab') {
      if (open && key === 'Escape') event.preventDefault();
      close();
      return;
    }
    if (event.metaKey || event.ctrlKey || event.altKey) return;

    const current = active ?? selected;
    switch (key) {
      case 'Enter':
      case ' ':
        if (!open) setActive(selected);
        else choose(active);
        break;
      case 'ArrowDown': setActive(Math.min(last, current + 1)); break;
      case 'ArrowUp': setActive(Math.max(0, current - 1)); break;
      case 'Home': setActive(0); break;
      case 'End': setActive(last); break;
      default: {
        if (key.length !== 1) return;
        const now = event.timeStamp;
        const prefix = now - search.current.time < 650 ? search.current.text : '';
        const text = prefix + key.toLowerCase();
        search.current = { text, time: now };
        const match = options.findIndex(item => item.label.toLowerCase().startsWith(text));
        if (match >= 0) setActive(match);
      }
    }
    event.preventDefault();
  }

  const current = options[selected];
  return (
    <div className="select">
      <label id={id + '-label'} htmlFor={id} className="sr-only">{label}</label>
      <button
        ref={button}
        type="button"
        role="combobox"
        id={id}
        className="field__control select__trigger"
        aria-labelledby={id + '-label'}
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open ? listId + '-' + active : undefined}
        onClick={() => open ? close() : setActive(selected)}
        onKeyDown={handleKey}
        onBlur={close}
        disabled={!current}
      >
        <span>{current?.label}{current?.detail && <small>{current.detail}</small>}</span>
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
        </svg>
      </button>
      <ul
        ref={list}
        id={listId}
        role="listbox"
        tabIndex={-1}
        aria-labelledby={id + '-label'}
        className="select__list"
        hidden={!open}
        onMouseDown={event => event.preventDefault()}
      >
        {options.map((item, index) => (
          <li
            key={item.value}
            id={listId + '-' + index}
            role="option"
            aria-selected={value === item.value}
            className="select__option"
            data-active={index === active || undefined}
            onPointerMove={event => {
              if (event.pointerType === 'mouse') setActive(index);
            }}
            onClick={() => choose(index)}
          >
            <span>{item.label}{item.detail && <small>{item.detail}</small>}</span>
            {value === item.value && (
              <svg width="19" height="18" viewBox="0 0 19 18" aria-hidden="true">
                <path d="M2.5 9.5 7 14Q10.4 8.3 16.5 3.8" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.4" />
              </svg>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
