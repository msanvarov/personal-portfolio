import { DocumentHead } from '@/components/DocumentHead.component';
import { Footer } from '@/components/vespra/chrome';
import { initPage } from '@/lib/vespra';
import { useLocation } from '@tanstack/react-router';
import { useEffect, type ReactNode } from 'react';

type LayoutProps = {
  title?: string;
  className?: string;
  children: ReactNode;
  head?: ReactNode;
  /** Contact page: footer without the big call to action. */
  slimFooter?: boolean;
};

export const Layout = ({ title, className, head, children, slimFooter }: LayoutProps) => {
  const { pathname } = useLocation();
  // Re-run reveal, text fill, stacking cards… for each rendered page.
  useEffect(() => initPage(document), [pathname]);

  return (
    <>
      <DocumentHead title={title}>{head}</DocumentHead>
      <main id="main" tabIndex={-1} className={className}>
        {children}
      </main>
      <Footer slim={slimFooter} />
    </>
  );
};
