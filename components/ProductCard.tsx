import { FC } from 'react';
import Link from 'next/link';
import { FiArrowRight, FiAward } from 'react-icons/fi';
import { getAssetUrl } from '@/lib/api';
import { useAppStore } from '@/store';

interface ProductCardProps {
  id: number | string;
  name: string;
  category: string;
  description: string;
  image: string | null;
  isFeatured?: boolean;
}

const ProductCard: FC<ProductCardProps> = ({
  id,
  name,
  category,
  description,
  image,
  isFeatured = false,
}) => {
  const { language } = useAppStore();
  const viewDetailsLabel = language === 'en' ? 'View Specifications' : 'عرض المواصفات';

  return (
    <Link href={`/products/${id}`} className="h-full block">
      <div className="glass-card rounded-3xl overflow-hidden flex flex-col h-full group hover:-translate-y-2">
        <div className="relative h-64 product-stage p-3 flex items-center justify-center">
          {image ? (
            <img
              src={getAssetUrl(image)}
              alt={name}
              loading="lazy"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = '/images/category/all.jpeg';
              }}
              className="w-full h-full object-contain product-stage-img transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <FiAward className="h-16 w-16 text-outline-variant/50 group-hover:text-secondary transition-colors duration-300" />
            </div>
          )}
          {isFeatured && (
            <span className="absolute top-3.5 left-3.5 glass-pill text-primary px-3 py-1.5 rounded-full text-[11px] uppercase font-bold tracking-wider">
              {language === 'en' ? 'Current Harvest' : 'حصاد حالي'}
            </span>
          )}
          <span className="absolute top-3.5 right-3.5 bg-primary/90 text-on-primary backdrop-blur-md px-3 py-1.5 rounded-full text-[11px] uppercase font-bold tracking-wider shadow-sm">
            MOQ: 500 KG
          </span>
        </div>
        <div className="p-6 md:p-7 flex flex-col flex-grow relative">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-secondary uppercase tracking-widest bg-secondary/10 border border-secondary/20 px-3 py-1 rounded-full">
              {category}
            </span>
          </div>
          <h3 className="font-serif text-xl md:text-2xl font-bold text-on-surface mb-2.5 transition-colors group-hover:text-secondary leading-tight">
            {name}
          </h3>
          <p className="font-body-md text-sm md:text-base text-on-surface-variant line-clamp-3 mb-7 flex-grow leading-relaxed">
            {description}
          </p>

          <div className="mt-auto pt-5 border-t border-outline-variant/30 flex items-center gap-3">
            <div className="flex-1 py-3 px-4 rounded-full bg-surface-container-high/80 text-on-surface font-bold text-sm text-center group-hover:bg-secondary group-hover:text-on-secondary transition-all duration-300 flex items-center justify-center gap-2 shadow-sm">
              {viewDetailsLabel}
              <FiArrowRight className={`text-lg transition-transform ${language === 'ar' ? 'rotate-180 group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;