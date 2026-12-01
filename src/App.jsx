import { Suspense, lazy, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { Toaster } from "sonner";
import SEO from "./components/SEO";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import CommandMenu from "./components/CommandMenu";
import SmoothScroll from "./components/SmoothScroll";
import CursorLens from "./components/ui/CursorLens";
import IntroLoader from "./components/ui/IntroLoader";
import { LazyMotion, domAnimation, m, AnimatePresence } from "framer-motion";

import Home from "./pages/Home";
const About = lazy(() => import("./pages/About"));
const Project = lazy(() => import("./pages/Project"));
const ProjectDetails = lazy(() => import("./pages/ProjectDetails"));
const Services = lazy(() => import("./pages/Services"));
const Contact = lazy(() => import("./pages/Contact"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const NotFound = lazy(() => import("./pages/NotFound"));

const PageWrapper = ({ children, sectionName }) => {
  return (
    <m.div
      initial={{ opacity: 1, y: 0 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="w-full"
    >
      {sectionName && <SEO section={sectionName} />}
      {children}
    </m.div>
  );
};

function App() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <LazyMotion features={domAnimation}>
      <div className="relative min-h-screen overflow-x-hidden bg-[#050608] font-sans text-zinc-100 selection:bg-accent/25 selection:text-white">
        {/* Atmospheric obsidian backdrop for subpages + global fine film grain */}
        <div
          aria-hidden="true"
          className="ambient-backdrop fixed inset-0 z-0 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="film-grain fixed inset-0 z-[5] pointer-events-none"
        />
        <SmoothScroll />
        <IntroLoader />
        <CursorLens />
        <Navbar />
        <CommandMenu />
        <Toaster position="bottom-right" richColors theme="dark" closeButton />

        <main className="relative z-10">
          <Suspense fallback={
            <div className="w-full min-h-screen flex items-center justify-center py-20 text-zinc-500 text-xs uppercase font-mono tracking-widest">
              <span className="animate-pulse">Loading...</span>
            </div>
          }>
            <AnimatePresence mode="wait" initial={false}>
              <Routes location={location} key={location.pathname}>
                <Route path="/" element={<PageWrapper sectionName="home"><Home /></PageWrapper>} />
                <Route path="/about" element={<PageWrapper sectionName="about"><About /></PageWrapper>} />
                <Route path="/projects" element={
                  <PageWrapper sectionName="projects">
                    <Project />
                  </PageWrapper>
                } />
                <Route path="/projects/:id" element={
                  <PageWrapper>
                    <ProjectDetails />
                  </PageWrapper>
                } />
                <Route path="/services" element={<PageWrapper sectionName="services"><Services /></PageWrapper>} />
                <Route path="/blog" element={<PageWrapper sectionName="blog"><Blog /></PageWrapper>} />
                <Route path="/blog/:slug" element={<PageWrapper><BlogPost /></PageWrapper>} />
                <Route path="/contact" element={<PageWrapper sectionName="contact"><Contact /></PageWrapper>} />
                <Route path="*" element={<PageWrapper><NotFound /></PageWrapper>} />
              </Routes>
            </AnimatePresence>
          </Suspense>
        </main>

        <Footer />
      </div>
    </LazyMotion>
  );
}

export default App;
