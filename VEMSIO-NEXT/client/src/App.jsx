import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import IntroLoader from './components/IntroLoader.jsx';
import Seo from './components/Seo.jsx';
import AppRoutes from './routes/AppRoutes.jsx';
import TextMotion from './components/TextMotion.jsx';
import CookieConsent from './components/CookieConsent.jsx';
import FloatingSupport from './components/FloatingSupport.jsx';
import './styles/app.css';
import './styles/pages.css';

function ScrollTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

export default function App() {
  const { pathname } = useLocation();
  const isAdminPage = pathname.startsWith('/admin/');
  return (
    <>
      <IntroLoader />
      <CookieConsent />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <ScrollTop />
      {isAdminPage ? null : <Header />}
      <Seo />
      <TextMotion />
      <main id="main">
        <AppRoutes />
      </main>
      {!isAdminPage && <Footer />}
      {!isAdminPage && <FloatingSupport />}
    </>
  );
}



