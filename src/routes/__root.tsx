import {
  Curtain,
  Header,
  Preloader,
  ToTop,
} from '@/components/vespra/chrome';
import { initGlobal } from '@/lib/vespra';
import { Outlet, createRootRoute } from '@tanstack/react-router';
import { Suspense, useEffect } from 'react';

const Shell = () => {
  useEffect(() => initGlobal(), []);
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Preloader />
      <Curtain />
      <div className="grain" aria-hidden="true" />
      <Header />
      <div id="page">
        <Suspense fallback={null}>
          <Outlet />
        </Suspense>
      </div>
      <ToTop />
    </>
  );
};

export const Route = createRootRoute({ component: Shell });
