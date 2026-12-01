import {
  RiGithubFill,
  RiLinkedinFill,
  RiInstagramLine,
  RiArrowRightLine,
} from "react-icons/ri";
import { Link } from "react-router-dom";

const Footer = () => {
  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about/" },
    { name: "Projects", path: "/projects/" },
    { name: "Services", path: "/services/" },
    { name: "Blog", path: "/blog/" },
    { name: "Contact", path: "/contact/" },
  ];

  return (
    <footer
      role="contentinfo"
      aria-label="Aafaque Nazir — Footer and navigation"
      className="relative z-40 w-full overflow-hidden mt-20 sm:mt-24 glass-footer border-t border-white/10"
    >
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-14 pb-10 relative z-10">
        {/* Pre-Footer Liquid Glass Callout */}
        <div className="relative glass-panel rounded-2xl p-6 sm:p-8 mb-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 overflow-hidden">
          <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-accent/50 to-transparent pointer-events-none" />
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-accent font-semibold block mb-1.5">
              Start a Conversation
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Have a project in mind?
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 mt-2 font-light max-w-xl leading-relaxed">
              Whether you need a custom business website, modern e-commerce storefront, or full-stack web application — let&apos;s build something clean, fast, and reliable.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0 w-full md:w-auto">
            <Link
              to="/contact/"
              className="group/cta w-full md:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-zinc-200 text-zinc-950 font-semibold text-xs uppercase tracking-wider transition-all duration-200 shadow-sm active:scale-95 select-none"
            >
              <span>Get in Touch</span>
              <RiArrowRightLine className="text-sm group-hover/cta:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          {/* Column 1: Brand & Business Details */}
          <div className="md:col-span-5 flex flex-col items-start gap-3">
            <div>
              <span className="text-xl md:text-2xl font-black text-white tracking-wider uppercase block">
                Aafaque Nazir
              </span>
              <p className="text-zinc-400 text-xs tracking-wider mt-1 uppercase font-mono">
                Web Developer in Navi Mumbai &amp; Mumbai, India
              </p>
            </div>

            <div className="text-zinc-400 text-xs font-mono max-w-sm mt-1 leading-relaxed space-y-1.5">
              <p>
                <strong className="text-zinc-200">Business Name:</strong> Aafaque Nazir<br />
                <strong className="text-zinc-200">Location:</strong> Navi Mumbai, Maharashtra, India<br />
                <strong className="text-zinc-200">Main Activity:</strong> Freelance Web Development, UI/UX Design &amp; Web Applications.
              </p>
              <p>
                <strong className="text-zinc-200">Services Provided:</strong> Custom Websites, E-Commerce Stores, and Web Applications.
              </p>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-3 flex flex-col gap-2.5">
            <p className="text-xs font-semibold font-mono uppercase tracking-[0.15em] text-zinc-500">
              Quick Links
            </p>
            <ul className="flex flex-col gap-1">
              {navItems.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="group inline-flex items-center gap-1.5 py-1 text-xs text-zinc-400 hover:text-white transition-colors font-mono"
                  >
                    <RiArrowRightLine className="text-[10px] opacity-0 -ml-2.5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-200 text-accent" />
                    <span>{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Connect */}
          <div className="md:col-span-4 flex flex-col gap-2.5">
            <p className="text-xs font-semibold font-mono uppercase tracking-[0.15em] text-zinc-500">
              Connect
            </p>
            <p className="text-zinc-400 text-xs font-mono">
              Have an idea? Let&apos;s discuss.
            </p>
            <div className="flex gap-2.5 mt-1">
              {[
                { icon: RiGithubFill, href: "https://github.com/Aafaque-Nazir", label: "Visit Aafaque Nazir's GitHub" },
                { icon: RiLinkedinFill, href: "https://www.linkedin.com/in/aafaque-nazir/", label: "Visit Aafaque Nazir's LinkedIn" },
                { icon: RiInstagramLine, href: "https://www.instagram.com/aafaque.75/", label: "Visit Aafaque Nazir's Instagram" }
              ].map((item, idx) => (
                <a
                  key={idx}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="w-10 h-10 rounded-xl glass-pill hover:border-accent/45 flex items-center justify-center text-zinc-400 hover:text-accent transition-all duration-200 active:scale-95"
                >
                  <item.icon className="text-lg" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Sign-Off */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-zinc-500 text-[10px] sm:text-xs font-mono tracking-wider flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1">
            <span>&copy; {new Date().getFullYear()} AAFAQUE NAZIR</span>
            <span className="text-zinc-600">&bull;</span>
            <span>ALL RIGHTS RESERVED</span>
          </div>
          <span className="text-[11px] font-mono text-zinc-500">
            Navi Mumbai · Built with React &amp; WebGL
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
