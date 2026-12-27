import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { AppUIProvider } from './context/AppUIContext';
import { Layout } from './components/Layout';
import { DURATION, EASE_CINEMATIC, EASE_EXIT } from './lib/motion';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProductsPage } from './pages/ProductsPage';
import { InvestPage } from './pages/InvestPage';
import { DealerPage } from './pages/DealerPage';
import { VideosPage } from './pages/VideosPage';
import { FaqPage } from './pages/FaqPage';
import { BlogPage } from './pages/BlogPage';
import { CareersPage } from './pages/CareersPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';

function RouteTransition({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{
        opacity: 1,
        y: 0,
        transition: { duration: DURATION.route, ease: EASE_CINEMATIC },
      }}
      exit={{
        opacity: 0,
        y: -8,
        transition: { duration: 0.18, ease: EASE_EXIT },
      }}
    >
      {children}
    </motion.div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <RouteTransition>
              <HomePage />
            </RouteTransition>
          }
        />
        <Route
          path="/about"
          element={
            <RouteTransition>
              <AboutPage />
            </RouteTransition>
          }
        />
        <Route
          path="/products"
          element={
            <RouteTransition>
              <ProductsPage />
            </RouteTransition>
          }
        />
        <Route
          path="/invest"
          element={
            <RouteTransition>
              <InvestPage />
            </RouteTransition>
          }
        />
        <Route
          path="/dealer"
          element={
            <RouteTransition>
              <DealerPage />
            </RouteTransition>
          }
        />
        <Route
          path="/videos"
          element={
            <RouteTransition>
              <VideosPage />
            </RouteTransition>
          }
        />
        <Route
          path="/faq"
          element={
            <RouteTransition>
              <FaqPage />
            </RouteTransition>
          }
        />
        <Route
          path="/blog"
          element={
            <RouteTransition>
              <BlogPage />
            </RouteTransition>
          }
        />
        <Route
          path="/careers"
          element={
            <RouteTransition>
              <CareersPage />
            </RouteTransition>
          }
        />
        <Route
          path="/contact"
          element={
            <RouteTransition>
              <ContactPage />
            </RouteTransition>
          }
        />
        <Route
          path="/terms"
          element={
            <RouteTransition>
              <LegalPage type="terms" />
            </RouteTransition>
          }
        />
        <Route
          path="/privacy"
          element={
            <RouteTransition>
              <LegalPage type="privacy" />
            </RouteTransition>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppUIProvider>
        <BrowserRouter>
          <Layout>
            <AnimatedRoutes />
          </Layout>
        </BrowserRouter>
      </AppUIProvider>
    </MotionConfig>
  );
}

export default App;
