import { useState } from 'react';
import { Plus } from 'lucide-react';

export interface AccordionItem {
  id: string;
  q: string;
  aHtml: string;
}

interface AccordionProps {
  items: AccordionItem[];
  defaultOpen?: string | null;
}

export function Accordion({ items, defaultOpen = null }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpen);

  return (
    <div className="accordion">
      {items.map((item) => {
        const open = openId === item.id;
        const btnId = `acc-btn-${item.id}`;
        const panelId = `acc-panel-${item.id}`;
        return (
          <div key={item.id} className={`accordion__item${open ? ' is-open' : ''}`}>
            <h3 className="accordion__heading">
              <button
                type="button"
                id={btnId}
                className="accordion__trigger"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenId(open ? null : item.id)}
              >
                <span className="accordion__question">{item.q}</span>
                <span className="accordion__icon" aria-hidden="true">
                  <Plus size={20} />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              className="accordion__panel"
              hidden={!open}
            >
              <div className="prose" dangerouslySetInnerHTML={{ __html: item.aHtml }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
