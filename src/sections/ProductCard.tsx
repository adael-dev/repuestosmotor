import { ShoppingCart } from 'lucide-react';

interface ProductCardProps {
  image: string;
  category: string;
  name: string;
  code: string;
  price: string;
  salePrice?: string;
  badge?: 'Oferta' | 'En Stock' | 'Pocos';
}

export default function ProductCard({ image, category, name, code, price, salePrice, badge }: ProductCardProps) {
  const badgeColor =
    badge === 'Oferta' ? 'bg-racing-red' :
    badge === 'En Stock' ? 'bg-olive-drab' :
    badge === 'Pocos' ? 'bg-amber-accent' :
    '';

  return (
    <div className="bg-charcoal border border-white/[0.06] rounded-xl overflow-hidden group/card hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,0,0,0.4)] transition-all duration-300">
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-300"
        />
        {badge && (
          <span className={`absolute top-3 left-3 ${badgeColor} text-near-white font-mono font-bold text-[0.625rem] uppercase px-2.5 py-1 rounded`}>
            {badge}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <span className="font-body text-xs text-ash uppercase tracking-[0.05em]">
          {category}
        </span>
        <h3 className="font-display font-medium text-lg text-near-white mt-2 line-clamp-2 leading-tight">
          {name}
        </h3>
        <p className="font-mono text-xs text-ash mt-1">
          SKU: {code}
        </p>

        {/* Price Row */}
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-2">
            <span className="font-mono font-bold text-xl text-near-white">
              {salePrice || price}
            </span>
            {salePrice && (
              <span className="font-mono text-sm text-ash line-through">
                {price}
              </span>
            )}
          </div>
          <button className="flex items-center gap-2 bg-racing-red text-near-white font-body font-semibold text-sm px-5 py-2 rounded-lg hover:bg-[#C92A2A] transition-colors duration-200 active:scale-[0.97]">
            <ShoppingCart size={16} />
            Añadir
          </button>
        </div>
      </div>
    </div>
  );
}
