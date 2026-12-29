import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Home from "./Home";
import Projects from "./Projects";
import Resume from "./Resume";

/*
 * One set of routes for every screen size.
 *
 * This previously picked between desktop and mobile components with
 * `window.matchMedia(...).matches`, which is read once when the component
 * renders: rotating a phone or resizing a window never switched layouts.
 * Each page is now responsive in CSS instead, so there is nothing to branch on.
 */
function AnimatedRoutes() {
  const location = useLocation();

  useEffect(() => {
    // "instant" overrides the smooth scroll-behavior set on <html>,
    // so a route change jumps to the top instead of gliding there.
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [location.pathname]);

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/resume" element={<Resume />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

export default AnimatedRoutes;
