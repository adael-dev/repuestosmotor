import { useState, useEffect } from 'react';
import { Search, ShoppingCart, Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Inicio', href: '#hero' },
  { label: 'Cat\u00e1logo', href: '#productos' },
  { label: 'Marcas', href: '#marcas' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Contacto', href: '#footer' },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartCount] = useState(3);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'backdrop-blur-xl bg-near-black/90' : 'bg-near-black/80 backdrop-blur-md'
      }`}
      style={{ borderBottom: '1px solid rgba(250,250,250,0.06)' }}
    >
      <div className="max-w-[1280px] mx-auto flex items-center justify-between h-[72px] page-padding">
        {/* Logo */}
        <a href="#hero" onClick={(e) => handleNavClick(e, '#hero')} className="flex items-center gap-2 group">
          <span className="w-2 h-2 bg-racing-red inline-block" />
          <span className="font-display font-bold text-lg tracking-[0.05em] text-near-white uppercase group-hover:opacity-80 transition-opacity">
            Repuestos Motor
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="relative font-body font-medium text-sm text-ash hover:text-near-white transition-colors duration-300 group"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-full h-px bg-near-white scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </a>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          <button className="text-ash hover:text-near-white transition-colors duration-300">
            <Search size={20} />
          </button>

          <button className="relative text-ash hover:text-near-white transition-colors duration-300 hover:scale-110">
            <ShoppingCart size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-[18px] h-[18px] bg-racing-red rounded-full flex items-center justify-center text-[0.625rem] font-mono font-bold text-near-white">
                {cartCount}
              </span>
            )}
          </button>

          <button className="hidden lg:block font-body font-medium text-sm text-near-white border border-gunmetal rounded-lg px-5 py-2 hover:bg-gunmetal transition-colors duration-200">
            Mi Cuenta
          </button>

          {/* Mobile Hamburger */}
          <button
            className="lg:hidden text-near-white"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 top-[72px] bg-near-black/98 z-40">
          <div className="flex flex-col items-center justify-center h-full gap-8">
            {navLinks.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="font-display text-2xl text-near-white hover:text-racing-red transition-colors"
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
