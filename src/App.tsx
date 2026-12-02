import '@/styles/globals.css';

import { ThemeProvider } from '@/providers/ThemeProvider';
import { router } from '@/router';
import { TrackingProvider } from '@/utils/tracking';
import { RouterProvider } from '@tanstack/react-router';
import { HelmetProvider } from 'react-helmet-async';

const App = () => (
  <HelmetProvider>
    <ThemeProvider defaultTheme="dark">
      <RouterProvider router={router} />
      <TrackingProvider />
    </ThemeProvider>
  </HelmetProvider>
);

export default App;
