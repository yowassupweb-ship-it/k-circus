import type { ReactNode } from 'react';
import { Breadcrumbs, type Crumb } from './Breadcrumbs';

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  crumbs?: Crumb[];
  children?: ReactNode;
}

export function PageHero({ eyebrow, title, lead, crumbs, children }: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="container">
        {crumbs && <Breadcrumbs items={crumbs} />}
        <div className="page-hero__body">
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="h1 page-hero__title">{title}</h1>
          {lead && <p className="lead page-hero__lead">{lead}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}
