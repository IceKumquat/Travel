import { useState } from 'react';
import { Header } from './components/Header';
import { Home } from './pages/Home';
import { Routes } from './pages/Routes';
import { Guides } from './pages/Guides';
import { Contact } from './pages/Contact';
import { RouteDetail } from './pages/RouteDetail';

type Page = 'home' | 'routes' | 'guides' | 'contact' | 'route-detail';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedRouteId, setSelectedRouteId] = useState<string | null>(null);

  const navigateTo = (page: Page, routeId?: string) => {
    setCurrentPage(page);
    if (routeId) {
      setSelectedRouteId(routeId);
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={navigateTo} />;
      case 'routes':
        return <Routes onNavigate={navigateTo} />;
      case 'guides':
        return <Guides />;
      case 'contact':
        return <Contact />;
      case 'route-detail':
        return <RouteDetail routeId={selectedRouteId} onNavigate={navigateTo} />;
      default:
        return <Home onNavigate={navigateTo} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header currentPage={currentPage} onNavigate={navigateTo} />
      {renderPage()}
    </div>
  );
}
