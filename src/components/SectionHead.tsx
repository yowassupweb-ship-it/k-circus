import type { ReactNode } from 'react';

interface SectionHeadProps {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  action?: ReactNode;
  id?: string;
}

export function SectionHead({ eyebrow, title, lead, action, id }: SectionHeadProps) {
  return (
    <div className="section-head">
      <div className="section-head__text">
        <span className="eyebrow">{eyebrow}</span>
        <h2 className="h2" id={id}>
          {title}
        </h2>
        {lead && <p className="lead">{lead}</p>}
      </div>
      {action && <div className="section-head__link">{action}</div>}
    </div>
  );
}
