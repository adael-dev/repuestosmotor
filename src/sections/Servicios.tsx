import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Truck, ShieldCheck, Wrench, RefreshCw, Headphones, CreditCard } from 'lucide-react';
import SectionHeader from './SectionHeader';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: Truck,
    title: 'Envío Express 24-48h',
    description: 'Entregamos a cualquier parte de México. Envío gratis en compras mayores a $2,000. Rastrea tu pedido en tiempo real.',
  },
  {
    icon: ShieldCheck,
    title: 'Garantía de 12 Meses',
    description: 'Todas nuestras piezas cuentan con garantía. Si no es compatible o tiene defecto, te la cambiamos sin preguntas.',
  },
  {
    icon: Wrench,
    title: 'Asesoría Técnica Gratis',
    description: 'Nuestros mecánicos certificados te ayudan a elegir la pieza correcta. Chat, teléfono o WhatsApp, siempre disponibles.',
  },
  {
    icon: RefreshCw,
    title: 'Devoluciones Fáciles',
    description: '¿No es la pieza correcta? Devuélvela en 30 días. Nosotros cubrimos el envío de devolución.',
  },
  {
    icon: Headphones,
    title: 'Soporte Post-Venta',
    description: 'Te ayudamos con la instalación, dudas técnicas o garantías incluso después de tu compra. Estamos para servirte.',
  },
  {
    icon: CreditCard,
    title: 'Pagos Seguros',
    description: 'Aceptamos tarjeta, transferencia, Oxxo y Pay. Tus datos están protegidos con encriptación SSL de 256 bits.',
  },
];

export default function Servicios() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!gridRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(gridRef.current!.children, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: gridRef.current!,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section id="servicios" className="bg-near-black section-padding page-padding">
      <SectionHeader
        eyebrow="SERVICIOS"
        headline="Más que un proveedor de piezas"
        subheadline="Te acompañamos en todo el proceso para que encuentres exactamente lo que necesitas."
      />

      <div
        ref={gridRef}
        className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mt-16"
      >
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <div key={feature.title}>
              <div className="w-12 h-12 rounded-full bg-racing-red/10 flex items-center justify-center">
                <Icon size={24} className="text-racing-red" strokeWidth={2} />
              </div>
              <h3 className="font-display font-medium text-xl text-near-white mt-5">{feature.title}</h3>
              <p className="font-body text-base text-ash mt-3 leading-relaxed">{feature.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
