import { Phone, Mail, MapPin } from 'lucide-react';

const productLinks = ['Filtros', 'Frenos', 'Suspensión', 'Motor', 'Transmisión', 'Eléctrico'];
const serviceLinks = ['Asesoría técnica', 'Instalación', 'Garantía', 'Envíos', 'Devoluciones'];

function InstagramIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1Z" />
      <path d="M14 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1Z" />
      <path d="M9.5 15.5a5 5 0 0 0 5 0" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer id="footer" className="bg-near-black" style={{ borderTop: '1px solid rgba(250,250,250,0.06)' }}>
      <div className="max-w-[1280px] mx-auto page-padding pt-16 pb-8">
        {/* Row 1: 4 Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2 h-2 bg-racing-red inline-block" />
              <span className="font-display font-bold text-lg tracking-[0.05em] text-near-white uppercase">
                Repuestos Motor
              </span>
            </div>
            <p className="text-ash text-sm leading-relaxed">
              Piezas originales y de calidad para autos y motos desde 1998.
            </p>
            <div className="flex items-center gap-4 mt-6">
              <a href="#" className="text-ash hover:text-near-white transition-colors"><InstagramIcon /></a>
              <a href="#" className="text-ash hover:text-near-white transition-colors"><FacebookIcon /></a>
              <a href="#" className="text-ash hover:text-near-white transition-colors"><WhatsAppIcon /></a>
            </div>
          </div>

          {/* Productos */}
          <div>
            <h4 className="font-body font-semibold text-near-white mb-4">Productos</h4>
            <ul className="space-y-3">
              {productLinks.map((link) => (
                <li key={link}>
                  <a href="#" className="text-ash text-sm hover:text-near-white transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Servicios */}
          <div>
            <h4 className="font-body font-semibold text-near-white mb-4">Servicios</h4>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link}>
                  <a href="#" className="text-ash text-sm hover:text-near-white transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h4 className="font-body font-semibold text-near-white mb-4">Contacto</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-ash text-sm">
                <Phone size={16} className="text-racing-red shrink-0" />
                +52 55 1234 5678
              </li>
              <li className="flex items-center gap-3 text-ash text-sm">
                <Mail size={16} className="text-racing-red shrink-0" />
                ventas@repuestosmotor.com
              </li>
              <li className="flex items-start gap-3 text-ash text-sm">
                <MapPin size={16} className="text-racing-red shrink-0 mt-0.5" />
                Av. Insurgentes Sur 1234, CDMX
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="my-12" style={{ borderTop: '1px solid rgba(250,250,250,0.06)' }} />

        {/* Row 3 */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-ash text-xs">
            &copy; 2024 Repuestos Motor. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-ash text-xs hover:text-near-white transition-colors">Política de Privacidad</a>
            <a href="#" className="text-ash text-xs hover:text-near-white transition-colors">Términos y Condiciones</a>
            <a href="#" className="text-ash text-xs hover:text-near-white transition-colors">Aviso Legal</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
