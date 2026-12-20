import { AuthProvider } from './context/AuthContext.tsx';
import { RouterProvider, useRouter } from './context/RouterContext.tsx';
import { GalleryProvider } from './context/GalleryContext.tsx';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';
import { Navbar } from './components/Navbar.tsx';
import { Footer } from './components/Footer.tsx';
import { Lightbox } from './components/Lightbox.tsx';
import { HomePage } from './pages/HomePage.tsx';
import { AboutPage } from './pages/AboutPage.tsx';
import { CollectionPage } from './pages/CollectionPage.tsx';
import { GalleryPage } from './pages/GalleryPage.tsx';
import { BookAppointmentPage } from './pages/BookAppointmentPage.tsx';
import { ContactPage } from './pages/ContactPage.tsx';
import { AdminDashboardPage } from './pages/AdminDashboardPage.tsx';
import { RentBuyPage } from './pages/RentBuyPage.tsx';

function ActivePage() {
  const { route } = useRouter();

  switch (route) {
    case '/about':
      return <AboutPage />;
    case '/bridal-collection':
      return <CollectionPage mode="all" />;
    case '/lehengas':
      return <CollectionPage mode="Lehenga" />;
    case '/gowns':
      return <CollectionPage mode="Gown" />;
    case '/jewellery':
      return <CollectionPage mode="Jewellery" />;
    case '/gallery':
      return <GalleryPage />;
    case '/rent':
      return <RentBuyPage mode="rent" />;
    case '/buy':
      return <RentBuyPage mode="buy" />;
    case '/book-appointment':
      return <BookAppointmentPage />;
    case '/contact':
      return <ContactPage />;
    case '/admin':
      return <AdminDashboardPage />;
    case '/':
    default:
      return <HomePage />;
  }
}

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <RouterProvider>
          <GalleryProvider>
            <div className="min-h-screen flex flex-col bg-[#26070D] text-[#FAF4E8]">
              <Navbar />
              <main className="flex-1">
                <ActivePage />
              </main>
              <Footer />
              <Lightbox />
            </div>
          </GalleryProvider>
        </RouterProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}
