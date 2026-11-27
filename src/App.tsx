import { useEffect, useState } from 'react';
import { Navbar, PageId } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { HomePage, SearchFilters } from './pages/HomePage';
import { ListingsPage } from './pages/ListingsPage';
import { PropertyDetailPage } from './pages/PropertyDetailPage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ContactPage } from './pages/ContactPage';
import { PROPERTIES } from './data/properties';

const DEFAULT_FILTERS: SearchFilters = {
  purpose: 'all',
  neighborhood: 'all',
  category: 'all',
  priceRange: 'all',
  bedrooms: 'all',
};

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [selectedPropertyId, setSelectedPropertyId] = useState<string>(
    PROPERTIES[0].id
  );
  const [listingFilters, setListingFilters] =
    useState<SearchFilters>(DEFAULT_FILTERS);
  const [contactInterest, setContactInterest] = useState<string | undefined>(
    undefined
  );

  // Sync scroll to top when switching views
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activePage, selectedPropertyId]);

  const handleNavigate = (
    page: PageId,
    options?: { contactInterest?: string }
  ) => {
    if (options?.contactInterest) {
      setContactInterest(options.contactInterest);
    }
    setActivePage(page);
  };

  const handleSearchFromHome = (filters: SearchFilters) => {
    setListingFilters(filters);
    setActivePage('listings');
  };

  const handleSelectProperty = (propertyId: string) => {
    setSelectedPropertyId(propertyId);
    setActivePage('detail');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8FA] text-[#0B1D33]">
      <Navbar activePage={activePage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onSearchListings={handleSearchFromHome}
            onSelectProperty={handleSelectProperty}
          />
        )}

        {activePage === 'listings' && (
          <ListingsPage
            filters={listingFilters}
            onUpdateFilters={setListingFilters}
            onSelectProperty={handleSelectProperty}
          />
        )}

        {activePage === 'detail' && (
          <PropertyDetailPage
            propertyId={selectedPropertyId}
            onBackToListings={() => handleNavigate('listings')}
          />
        )}

        {activePage === 'about' && <AboutPage onNavigate={handleNavigate} />}

        {activePage === 'services' && (
          <ServicesPage onNavigate={handleNavigate} />
        )}

        {activePage === 'contact' && (
          <ContactPage initialInterest={contactInterest} />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
      <WhatsAppFloat />
    </div>
  );
}
