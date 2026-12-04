import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Link } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Preloader from './components/Preloader';
import Cursor from './components/Cursor';
import BackToTop from './components/BackToTop';
import Home from './pages/Home';
import HireTalent from './pages/HireTalent';
import Services from './pages/Services';
import About from './pages/About';
import Careers from './pages/Careers';
import Contact from './pages/Contact';
import { easeInOut } from './lib/motion';

/** Route wrapper: a teal + navy panel sweep covers the old page and reveals the new one. */
const Page = ({ children }) => (
    <>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.45, duration: 0.5 } }} exit={{ opacity: 0, transition: { duration: 0.25 } }}>
            {children}
        </motion.div>
        {['bg-teal', 'bg-navy-900'].map((c, i) => (
            <React.Fragment key={c}>
                <motion.div aria-hidden className={`pointer-events-none fixed inset-0 z-[90] origin-left ${c}`} initial={{ scaleX: 0 }} animate={{ scaleX: 0 }} exit={{ scaleX: 1 }} transition={{ duration: 0.5, ease: easeInOut, delay: i * 0.08 }} />
                <motion.div aria-hidden className={`pointer-events-none fixed inset-0 z-[90] origin-right ${c}`} initial={{ scaleX: 1 }} animate={{ scaleX: 0 }} exit={{ scaleX: 0 }} transition={{ duration: 0.5, ease: easeInOut, delay: (1 - i) * 0.08 }} />
            </React.Fragment>
        ))}
    </>
);

const NotFound = () => (
    <section className="wrap flex min-h-[60vh] flex-col items-center justify-center text-center">
        <p className="font-mono text-sm text-teal-700">404</p>
        <h1 className="mt-3 text-6xl font-extrabold">Page not found</h1>
        <Link to="/" className="mt-8 font-semibold text-teal-700 underline underline-offset-4">Back to home</Link>
    </section>
);

const ScrollManager = () => {
    const { pathname, hash } = useLocation();
    useEffect(() => {
        const t = setTimeout(() => {
            if (hash) {
                const el = document.getElementById(hash.slice(1));
                if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
            }
            window.scrollTo({ top: 0, behavior: 'instant' });
        }, hash ? 750 : 480);
        return () => clearTimeout(t);
    }, [pathname, hash]);
    return null;
};

const Progress = () => {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26 });
    return <motion.div style={{ scaleX }} className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-teal to-gold" />;
};

const AppRoutes = () => {
    const location = useLocation();
    return (
        <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
                <Route path="/" element={<Page><Home /></Page>} />
                <Route path="/hire-talent" element={<Page><HireTalent /></Page>} />
                <Route path="/services" element={<Page><Services /></Page>} />
                <Route path="/about" element={<Page><About /></Page>} />
                <Route path="/careers" element={<Page><Careers /></Page>} />
                <Route path="/contact" element={<Page><Contact /></Page>} />
                <Route path="*" element={<Page><NotFound /></Page>} />
            </Routes>
        </AnimatePresence>
    );
};

export default function App() {
    return (
        <BrowserRouter>
            <Preloader />
            <Cursor />
            <Progress />
            <ScrollManager />
            <Navbar />
            <main className="min-h-screen overflow-x-clip">
                <AppRoutes />
            </main>
            <Footer />
            <BackToTop />
        </BrowserRouter>
    );
}
