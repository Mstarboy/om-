import { AnimatePresence } from 'motion/react';
import { CampusProvider, useCampus } from './services/campusStore';
import { AppShell } from './components/AppShell';
import { ToastViewport } from './components/ToastViewport';
import { DashboardView } from './views/DashboardView';
import { ExploreView } from './views/ExploreView';
import { ServiceDetailView } from './views/ServiceDetailView';
import { EventsView } from './views/EventsView';
import { SubmitServiceView } from './views/SubmitServiceView';
import { AdminView } from './views/AdminView';

function CampusRouter() {
  const { route, selectedListingId } = useCampus();

  return (
    <AnimatePresence mode="wait">
      {route === 'dashboard' && <DashboardView key="dashboard" />}
      {route === 'explore' && <ExploreView key="explore" />}
      {route === 'saved' && <ExploreView key="saved" savedOnly />}
      {route === 'listing-detail' && (
        <ServiceDetailView key={`detail-${selectedListingId || 'none'}`} />
      )}
      {route === 'events' && <EventsView key="events" />}
      {route === 'submit' && <SubmitServiceView key="submit" />}
      {route === 'admin' && <AdminView key="admin" />}
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <CampusProvider>
      <AppShell>
        <CampusRouter />
      </AppShell>
      <ToastViewport />
    </CampusProvider>
  );
}
