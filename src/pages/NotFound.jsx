import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  RiHomeLine,
  RiCompassLine,
  RiArticleLine,
  RiArrowRightLine
} from "react-icons/ri";
import SEO from "../components/SEO";

export default function NotFound() {
  return (
    <>
      <SEO section="notFound" noindex={true} />

      <div className="relative min-h-[85vh] flex items-center justify-center bg-transparent text-white px-4 sm:px-6 lg:px-8 py-28 overflow-hidden">
        <div className="relative max-w-xl w-full text-center z-10 glass-elevated rounded-3xl p-8 sm:p-10 overflow-hidden">
          <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-accent/55 to-transparent pointer-events-none" />

          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill border-accent/35 text-zinc-200 text-xs font-mono uppercase tracking-widest mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-ping" />
            <span>ERR_PAGE_NOT_FOUND</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="text-7xl sm:text-9xl font-black font-mono tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-zinc-300 to-zinc-600 leading-none mb-4 select-none"
          >
            404
            <span className="sr-only"> — Page Not Found</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="text-lg sm:text-xl font-semibold text-white mb-3"
          >
            This page has drifted off the radar.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="text-xs sm:text-sm text-zinc-400 font-light leading-relaxed max-w-md mx-auto mb-8"
          >
            The link you followed may be broken, out of date, or moved to a new route. Use the links below to navigate back to safe ground.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.25 }}
            className="flex flex-wrap items-center justify-center gap-3 mb-10"
          >
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-black font-semibold text-xs uppercase tracking-wider hover:bg-zinc-200 transition-colors shadow-sm"
            >
              <RiHomeLine size={15} />
              <span>Back to Home</span>
            </Link>

            <Link
              to="/projects/"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl glass-pill text-zinc-200 hover:text-white hover:bg-white/[0.1] hover:border-white/25 font-medium text-xs uppercase tracking-wider transition-all"
            >
              <RiCompassLine size={15} />
              <span>Projects</span>
            </Link>

            <Link
              to="/blog/"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl glass-pill text-zinc-200 hover:text-white hover:bg-white/[0.1] hover:border-white/25 font-medium text-xs uppercase tracking-wider transition-all"
            >
              <RiArticleLine size={15} />
              <span>Blog</span>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="text-xs text-zinc-500 font-mono"
          >
            Looking for something specific?{" "}
            <Link
              to="/contact/"
              className="text-zinc-300 hover:text-white underline underline-offset-4 inline-flex items-center gap-1"
            >
              Contact Aafaque <RiArrowRightLine size={11} />
            </Link>
          </motion.div>
        </div>
      </div>
    </>
  );
}
