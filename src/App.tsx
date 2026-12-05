import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { LandingPage } from './pages/LandingPage';
import { UiPreferencesProvider } from './context/UiPreferencesContext';
import './components/landing/academy.css';

const LibraryPage = lazy(() => import('./pages/LibraryPage').then((m) => ({ default: m.LibraryPage })));
const SpecialtyPage = lazy(() => import('./pages/SpecialtyPage').then((m) => ({ default: m.SpecialtyPage })));
const BriefingPage = lazy(() => import('./pages/BriefingPage').then((m) => ({ default: m.BriefingPage })));
const SimulationPreviewPage = lazy(() =>
  import('./pages/SimulationPreviewPage').then((m) => ({ default: m.SimulationPreviewPage }))
);
const PrototypeStatusPage = lazy(() =>
  import('./pages/PrototypeStatusPage').then((m) => ({ default: m.PrototypeStatusPage }))
);

function RouteFallback() {
  return (
    <div
      style={{
        minHeight: '70vh',
        display: 'grid',
        placeItems: 'center',
        color: '#94a3b8',
        fontFamily: "'JetBrains Mono', ui-monospace, monospace",
        fontSize: '12px',
        letterSpacing: '0.16em',
        textTransform: 'uppercase',
      }}
      role="status"
      aria-live="polite"
    >
      Loading UI preview…
    </div>
  );
}

function AppShell() {
  const location = useLocation();

  useEffect(() => {
    const section = document.getElementById(location.hash.slice(1));
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [location.pathname, location.hash]);

  return (
    <>
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route
            element={
              <>
                <Navbar />
                <main>
                  <Outlet />
                </main>
              </>
            }
          >
            <Route path="/library" element={<LibraryPage />} />
            <Route path="/library/:specialtyId" element={<SpecialtyPage />} />
            <Route path="/briefing/:moduleId" element={<BriefingPage />} />
            <Route path="/preview/:moduleId" element={<SimulationPreviewPage />} />
            <Route path="/roadmap" element={<PrototypeStatusPage />} />
            <Route path="/dashboard" element={<PrototypeStatusPage />} />
            <Route path="/diagnostics" element={<PrototypeStatusPage />} />
            <Route path="/auth" element={<PrototypeStatusPage />} />
          </Route>
          <Route
            path="*"
            element={
              <main>
                <LandingPage />
              </main>
            }
          />
        </Routes>
      </Suspense>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <UiPreferencesProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </UiPreferencesProvider>
  );
}
